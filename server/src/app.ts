import { healthResponseSchema, type HealthDown, type HealthUp } from '@start-auto/shared/health';
import Fastify, { type FastifyInstance } from 'fastify';
import type pg from 'pg';

// pg supports a timeout per query; @types/pg does not list it.
const healthQuery: pg.QueryConfig & { query_timeout: number } = { text: 'SELECT 1', query_timeout: 2_000 };

export function buildApp(pool: pg.Pool, options: { logger: boolean } = { logger: false }): FastifyInstance {
  const app = Fastify({ logger: options.logger });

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
