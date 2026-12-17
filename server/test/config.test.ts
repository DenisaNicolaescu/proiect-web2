import { describe, expect, it } from 'vitest';
import { loadConfig } from '../src/config.ts';

const complete = { DATABASE_URL: 'postgres://app@127.0.0.1:5432/app', PORT: '3000' };

describe('loadConfig', () => {
  it('reads the required variables', () => {
    expect(loadConfig(complete)).toEqual({
      databaseUrl: 'postgres://app@127.0.0.1:5432/app',
      port: 3000,
    });
  });

  it.each(['DATABASE_URL', 'PORT'])('refuses a missing or empty %s and names it', (name) => {
    expect(() => loadConfig({ ...complete, [name]: undefined })).toThrow(name);
    expect(() => loadConfig({ ...complete, [name]: '' })).toThrow(name);
  });

  it.each(['abc', '0', '70000', '30.5'])('refuses PORT=%s', (port) => {
    expect(() => loadConfig({ ...complete, PORT: port })).toThrow('PORT');
  });
});
