import { buildApp } from './app.ts';
import { loadConfig, type Config } from './config.ts';
import { createPool } from './db.ts';

function readConfigOrExit(): Config {
  try {
    return loadConfig(process.env);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

const config = readConfigOrExit();
const app = buildApp(createPool(config.databaseUrl), { logger: true });

await app.listen({ host: config.host, port: config.port });
