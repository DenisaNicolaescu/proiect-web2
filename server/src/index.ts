import { fileURLToPath } from 'node:url';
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
// In production the server also serves the client built by Vite; in development Vite serves it.
const clientDir = config.production ? fileURLToPath(new URL('../../client/dist', import.meta.url)) : undefined;
const app = buildApp(createPool(config.databaseUrl), { logger: true, clientDir });

await app.listen({ host: config.host, port: config.port });
