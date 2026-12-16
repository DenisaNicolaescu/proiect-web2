export interface Config {
  databaseUrl: string;
  port: number;
}

/** Reads the configuration; throws when a required variable is missing or invalid. */
export function loadConfig(env: NodeJS.ProcessEnv): Config {
  const { DATABASE_URL: databaseUrl, PORT: portText } = env;
  const missing = Object.entries({ DATABASE_URL: databaseUrl, PORT: portText })
    .filter(([, value]) => !value)
    .map(([name]) => name);
  if (!databaseUrl || !portText) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}. See .env.example.`);
  }

  const port = Number(portText);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be a whole number between 1 and 65535.');
  }
  return { databaseUrl, port };
}
