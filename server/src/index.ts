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
const pool = createPool(config.databaseUrl);
const app = buildApp(pool, { logger: true, clientDir });

// `docker stop` sends SIGTERM and kills after 10 s: finish the requests in progress,
// close the pool, then the process exits by itself with code 0.
for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.once(signal, async () => {
    app.log.info({ signal }, 'shutting down');
    await app.close();
    await pool.end();
  });
}

await app.listen({ host: config.host, port: config.port });
