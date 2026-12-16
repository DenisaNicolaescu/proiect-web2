import Fastify, { type FastifyInstance } from 'fastify';
import type pg from 'pg';

export function buildApp(pool: pg.Pool): FastifyInstance {
  void pool; // skeleton: GET /health comes in the next commit
  return Fastify();
}
