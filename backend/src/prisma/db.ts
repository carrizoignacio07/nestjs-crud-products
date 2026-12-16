import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const localEnvPath = [
  resolve(process.cwd(), '.env'),
  resolve(process.cwd(), 'backend/.env'),
].find(existsSync);

if (process.env.NODE_ENV !== 'production' && localEnvPath) {
  process.loadEnvFile?.(localEnvPath);
}

import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

const databaseUrl = process.env['DATABASE_URL'];
if (!databaseUrl) {
  throw new Error(
    'DATABASE_URL is not configured. Set it in the backend service environment.',
  );
}

export const db = postgres({
  contract,
  url: databaseUrl,
});
