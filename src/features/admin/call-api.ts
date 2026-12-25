/** The answer of an API: its fields if it worked, or what went wrong. */
export type Answer = {
  ok: boolean;
  message?: string;
  error?: string;
  /** What is wrong, by the name of the field. */
  fields?: Record<string, string>;
  code?: string;
  /** Of something that was just added. */
  id?: string;
  /** Of an uploaded picture. */
  url?: string;
  width?: number;
  height?: number;
  user?: { role: string };
};

async function call(path: string, method: string, body?: FormData | object): Promise<Response> {
  const isForm = body instanceof FormData;
  return fetch(path, {
    method,
    headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
    body: isForm ? body : body && JSON.stringify(body),
  });
}

let refreshing: Promise<boolean> | undefined;

/** Gets a new access token. Several callers at once share one request. */
export function refreshSignIn() {
  refreshing ??= call("/api/auth/refresh", "POST")
    // 409: another tab was faster, and its new tokens are here already
    .then(({ ok, status }) => ok || status === 409)
    .catch(() => false)
    .finally(() => {
      refreshing = undefined;
    });
  return refreshing;
}

/** Calls one of our APIs from the browser. Renews the sign-in if it has run out. */
export async function callApi(
  path: string,
  method: string,
  body?: FormData | object,
): Promise<Answer> {
  try {
    let response = await call(path, method, body);
    if (response.status === 401 && !path.startsWith("/api/auth/") && (await refreshSignIn()))
      response = await call(path, method, body);
    return { ...(await response.json()), ok: response.ok };
  } catch {
    return {
      ok: false,
      error: "This did not reach the server. Check your connection and try again.",
    };
  }
}
