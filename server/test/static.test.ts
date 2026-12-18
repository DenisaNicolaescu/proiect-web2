import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { FastifyInstance } from 'fastify';
import type pg from 'pg';
import { afterEach, beforeAll, afterAll, describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.ts';
import { createPool } from '../src/db.ts';
import { testDatabaseUrl } from './test-database.ts';

describe('the built client', () => {
  const page = '<!doctype html><title>Start Auto</title><div id="root"></div>';
  let clientDir: string;
  let app: FastifyInstance | undefined;
  let pool: pg.Pool | undefined;

  beforeAll(async () => {
    clientDir = await mkdtemp(join(tmpdir(), 'client-dist-'));
    await writeFile(join(clientDir, 'index.html'), page);
  });

  afterAll(() => rm(clientDir, { recursive: true, force: true }));

  afterEach(async () => {
    await app?.close();
    await pool?.end();
    app = pool = undefined;
  });

  function start(options: { clientDir?: string }): FastifyInstance {
    pool = createPool(testDatabaseUrl());
    app = buildApp(pool, options);
    return app;
  }

  it('serves index.html at / when a client folder is given', async () => {
    const response = await start({ clientDir }).inject('/');

    expect(response.statusCode).toBe(200);
    expect(response.headers['content-type']).toMatch(/^text\/html/);
    expect(response.body).toBe(page);
  });

  it('still answers /health with JSON when a client folder is given', async () => {
    const response = await start({ clientDir }).inject('/health');

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: 'ok', db: 'ok' });
  });

  it('serves no page without a client folder (development and tests)', async () => {
    const response = await start({}).inject('/');

    expect(response.statusCode).toBe(404);
  });
});
