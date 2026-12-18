import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { FastifyInstance } from 'fastify';
import type pg from 'pg';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.ts';
import { createPool } from '../src/db.ts';
import { testDatabaseUrl } from './test-database.ts';

const ONE_YEAR_S = 31_536_000;

describe('security headers (Lab 2, part F)', () => {
  let clientDir: string;
  let app: FastifyInstance | undefined;
  let pool: pg.Pool | undefined;

  beforeAll(async () => {
    clientDir = await mkdtemp(join(tmpdir(), 'client-dist-'));
    await writeFile(join(clientDir, 'index.html'), '<!doctype html><title>Start Auto</title>');
  });

  afterAll(() => rm(clientDir, { recursive: true, force: true }));

  afterEach(async () => {
    await app?.close();
    await pool?.end();
    app = pool = undefined;
  });

  function start(): FastifyInstance {
    pool = createPool(testDatabaseUrl());
    app = buildApp(pool, { clientDir });
    return app;
  }

  function directives(header: string | string[] | number | undefined): Map<string, string> {
    expect(typeof header).toBe('string');
    return new Map(
      String(header)
        .split(';')
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part) => {
          const [name, ...values] = part.split(/\s+/);
          return [name, values.join(' ')] as [string, string];
        }),
    );
  }

  it.each(['/', '/health', '/no-such-page'])('%s has a CSP that allows only this origin', async (url) => {
    const response = await start().inject(url);

    const csp = directives(response.headers['content-security-policy']);
    expect(csp.get('default-src')).toBe("'self'");
    expect(csp.get('script-src')).toBe("'self'");
    expect(csp.get('object-src')).toBe("'none'");
    expect(csp.get('frame-ancestors')).toBe("'self'");
  });

  it.each(['/', '/health', '/no-such-page'])('%s has HSTS for at least a year', async (url) => {
    const response = await start().inject(url);

    const hsts = response.headers['strict-transport-security'];
    expect(typeof hsts).toBe('string');
    const maxAge = Number(/max-age=(\d+)/.exec(String(hsts))?.[1]);
    expect(maxAge).toBeGreaterThanOrEqual(ONE_YEAR_S);
  });

  // Regression guard: passes before the headers exist; it checks they break nothing.
  it('keeps /health answering JSON and the client page served', async () => {
    const health = await start().inject('/health');
    const page = await app!.inject('/');

    expect(health.statusCode).toBe(200);
    expect(health.json()).toEqual({ status: 'ok', db: 'ok' });
    expect(page.statusCode).toBe(200);
    expect(page.headers['content-type']).toMatch(/^text\/html/);
  });
});
