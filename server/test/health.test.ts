import { createServer, type AddressInfo, type Server } from 'node:net';
import type { FastifyInstance } from 'fastify';
import type pg from 'pg';
import { afterEach, describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.ts';
import { createPool } from '../src/db.ts';
import { testDatabaseUrl } from './test-database.ts';

describe('GET /health', () => {
  let app: FastifyInstance | undefined;
  let pool: pg.Pool | undefined;
  let silentServer: Server | undefined;

  function start(databaseUrl: string): FastifyInstance {
    pool = createPool(databaseUrl);
    app = buildApp(pool);
    return app;
  }

  async function listen(server: Server): Promise<number> {
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    return (server.address() as AddressInfo).port;
  }

  afterEach(async () => {
    await app?.close();
    await pool?.end();
    silentServer?.close();
    app = pool = silentServer = undefined;
  });

  it('returns 200 when the database answers', async () => {
    const response = await start(testDatabaseUrl()).inject({ method: 'GET', url: '/health' });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: 'ok', db: 'ok' });
  });

  it('returns 503 when the database refuses the connection', async () => {
    const server = createServer();
    const port = await listen(server);
    await new Promise((resolve) => server.close(resolve));

    const response = await start(`postgres://app@127.0.0.1:${port}/app`).inject('/health');

    expect(response.statusCode).toBe(503);
    expect(response.json()).toEqual({ status: 'error', db: 'down' });
  });

  it('returns 503 instead of hanging when the database accepts but never answers', async () => {
    silentServer = createServer((socket) => socket.on('error', () => {}));
    const port = await listen(silentServer);

    const response = await start(`postgres://app@127.0.0.1:${port}/app`).inject('/health');

    expect(response.statusCode).toBe(503);
    expect(response.json()).toEqual({ status: 'error', db: 'down' });
  });
});
