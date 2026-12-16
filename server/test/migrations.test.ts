import { afterAll, expect, it } from 'vitest';
import { createPool } from '../src/db.ts';
import { testDatabaseUrl } from './test-database.ts';

const pool = createPool(testDatabaseUrl());

afterAll(() => pool.end());

it('enables btree_gist', async () => {
  const { rows } = await pool.query("SELECT extname FROM pg_extension WHERE extname = 'btree_gist'");

  expect(rows).toEqual([{ extname: 'btree_gist' }]);
});
