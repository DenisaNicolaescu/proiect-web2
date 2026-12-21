import { spawn, type ChildProcess } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { testDatabaseUrl } from './test-database.ts';

const serverDir = fileURLToPath(new URL('..', import.meta.url));

async function freePort(): Promise<number> {
  const probe = createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const address = probe.address();
  probe.close();
  if (address === null || typeof address === 'string') {
    throw new Error('no TCP port was assigned');
  }
  return address.port;
}

// The real entry point in a child process: `docker stop` sends SIGTERM and waits
// 10 s before SIGKILL, so the server must close and exit on its own, with code 0.
describe('the server process', () => {
  let child: ChildProcess | undefined;

  afterEach(() => {
    child?.kill('SIGKILL');
    child = undefined;
  });

  it.each(['SIGTERM', 'SIGINT'] as const)(
    'closes the app and the database pool and exits with 0 on %s',
    async (signal) => {
      const port = await freePort();
      const env = { PATH: process.env.PATH, DATABASE_URL: testDatabaseUrl(), HOST: '127.0.0.1', PORT: String(port) };
      const server = spawn(process.execPath, ['src/index.ts'], { cwd: serverDir, env, stdio: ['ignore', 'pipe', 'pipe'] });
      child = server;
      const exited = once(server, 'exit') as Promise<[number | null, NodeJS.Signals | null]>;

      let output = '';
      server.stdout?.on('data', (chunk: Buffer) => (output += chunk.toString()));
      server.stderr?.on('data', (chunk: Buffer) => (output += chunk.toString()));
      await expect.poll(() => output, { timeout: 5_000 }).toContain('Server listening');

      // A query leaves an idle connection in the pool: it must not keep the process alive.
      const health = await fetch(`http://127.0.0.1:${port}/health`);
      expect(health.status).toBe(200);

      server.kill(signal);
      const [code, killedBy] = await exited;

      expect({ code, killedBy }).toEqual({ code: 0, killedBy: null });
    },
    10_000,
  );
});
