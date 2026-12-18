import { healthResponseSchema, type HealthDown, type HealthUp } from '@start-auto/shared/health';
import fastifyHelmet from '@fastify/helmet';
import fastifyStatic from '@fastify/static';
import Fastify, { type FastifyInstance } from 'fastify';
import type pg from 'pg';

// pg supports a timeout per query; @types/pg does not list it.
const healthQuery: pg.QueryConfig & { query_timeout: number } = { text: 'SELECT 1', query_timeout: 2_000 };

export interface AppOptions {
  logger?: boolean;
  /** Folder of the client built by Vite, served at /. Given only in production. */
  clientDir?: string;
}

export function buildApp(pool: pg.Pool, options: AppOptions = {}): FastifyInstance {
  const app = Fastify({ logger: options.logger ?? false });

  // Security headers on every response (Lab 2, part F); helmet's defaults include a
  // CSP that allows only this origin and HSTS for one year.
  app.register(fastifyHelmet);

  if (options.clientDir) {
    app.register(fastifyStatic, { root: options.clientDir });
  }

  // An idle connection that drops emits "error"; without a listener it stops the process.
  pool.on('error', (error) => app.log.error(error, 'idle database connection lost'));

  app.get<{ Reply: { 200: HealthUp; 503: HealthDown } }>(
    '/health',
    { schema: { response: healthResponseSchema } },
    async (request, reply) => {
      try {
        await pool.query(healthQuery);
        return reply.code(200).send({ status: 'ok', db: 'ok' });
      } catch (error) {
        request.log.error(error, 'health check: the database did not answer');
        return reply.code(503).send({ status: 'error', db: 'down' });
      }
    },
  );

  return app;
}
