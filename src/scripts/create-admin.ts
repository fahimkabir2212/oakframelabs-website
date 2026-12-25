/* Makes another admin: npm run admin:create. The first one can come from npm run db:seed. */
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { createAdmin } from "@/features/auth/server/create-admin";
import { getDb } from "@/shared/server/db";

let hidden = false;
const output = new Writable({
  write(chunk, _encoding, done) {
    if (!hidden) process.stdout.write(chunk);
    done();
  },
});
const input = createInterface({
  input: process.stdin,
  output,
  terminal: process.stdin.isTTY,
});
const lines = input[Symbol.asyncIterator]();

/** Asks in the terminal. A secret is not shown while it is typed. */
async function ask(question: string, secret = false) {
  process.stdout.write(question);
  hidden = secret;
  const { value } = await lines.next();
  hidden = false;
  if (secret) process.stdout.write("\n");
  return String(value ?? "");
}

async function askAndCreate() {
  const name = await ask("Name: ");
  const email = await ask("Email: ");
  const password = await ask("Password (at least 10 characters): ", true);
  if ((await ask("The same password again: ", true)) !== password)
    throw new Error("The passwords are not the same.");
  console.log(`${await createAdmin({ name, email, password })} is an admin now.`);
}

askAndCreate()
  .catch((error) => {
    console.error(error.issues?.[0]?.message ?? error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    input.close();
    await getDb().$disconnect();
  });
