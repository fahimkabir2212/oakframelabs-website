/** Reads a setting from the environment. The settings are listed in .env.example. */
export function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set. See .env.example.`);
  return value;
}
