import { connection } from "next/server";
import { z, type ZodType } from "zod";
import { site } from "@/shared/config/site";

/** An answer that tells the caller what went wrong. The text is shown to visitors. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    /** For the program that called, such as "EMAIL_NOT_VERIFIED". */
    readonly code?: string,
    /** The name of the field it is about. */
    readonly field?: string,
  ) {
    super(message);
  }
}

type Handler<Context> = (request: Request, context: Context) => Promise<Response>;

const maxTextBytes = 100 * 1024;

/**
 * Wraps a route handler, so that all of them answer mistakes in the same way:
 * { error, code?, fields? }. What exactly broke on the server goes to the log only.
 */
export function route<Context = unknown>(handler: Handler<Context>): Handler<Context> {
  return async (request, context) => {
    // Only while someone asks, never during the build
    await connection();
    try {
      if (request.method !== "GET") checkOrigin(request);
      return await handler(request, context);
    } catch (error) {
      if (error instanceof ApiError)
        return Response.json(
          {
            error: error.message,
            code: error.code,
            fields: error.field && { [error.field]: error.message },
          },
          { status: error.status },
        );
      if (error instanceof z.ZodError) {
        const fields: Record<string, string> = {};
        for (const { path, message } of error.issues) {
          fields[String(path[0])] ??= message;
          // A field in a list, such as "links.0.href"
          fields[path.join(".")] ??= message;
        }
        return Response.json({ error: error.issues[0].message, fields }, { status: 422 });
      }
      console.error(error);
      return Response.json(
        { error: "Something went wrong on our side. Please try again later." },
        { status: 500 },
      );
    }
  };
}

/** Browsers say which site a request comes from. Only our own pages may send any. */
function checkOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!URL.canParse(origin) || new URL(origin).host !== host)
    throw new ApiError(403, "This request came from another site.");
}

/** The address this copy of the site is open on. checkOrigin has compared it by then. */
export const siteOrigin = (request: Request) => request.headers.get("origin") ?? site.url;

/** Reads the fields of a form or of JSON. */
export async function readBody(request: Request, maxBytes = maxTextBytes) {
  if (Number(request.headers.get("content-length")) > maxBytes)
    throw new ApiError(413, "This is too large to send.");
  let body: unknown = null;
  try {
    const isJson = request.headers.get("content-type")?.startsWith("application/json");
    body = isJson ? await request.json() : Object.fromEntries(await request.formData());
  } catch {
    // Answered below
  }
  if (!body || typeof body !== "object") throw new ApiError(400, "This request can’t be read.");
  return body;
}

/** Reads the fields and checks them. */
export async function readInput<T>(request: Request, schema: ZodType<T>, maxBytes?: number) {
  return schema.parse(await readBody(request, maxBytes));
}
