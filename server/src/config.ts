export interface Config {
  databaseUrl: string;
  port: number;
}

export function loadConfig(env: NodeJS.ProcessEnv): Config {
  return { databaseUrl: String(env.DATABASE_URL), port: Number(env.PORT) };
}
