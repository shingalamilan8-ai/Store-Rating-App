// backend/scripts/seed.js
// Usage: node scripts/seed.js
// Idempotent — skips rows that already exist

import bcrypt from 'bcryptjs';
import 'dotenv/config';
import { query } from '../src/config/db.js';
import pool from '../src/config/db.js';

const ADMIN = {
  name: 'Root Admin',
  email: 'admin@storerating.com',
  password: 'Admin@123',
  address: '1 Admin Street, HQ',
};

const OWNER = {
  name: 'Bob Owner',
  email: 'bob@storerating.com',
  password: 'Bob@12345',
  address: '7 Owner Road, Springfield',
};

const USER = {
  name: 'Alice User',
  email: 'alice@storerating.com',
  password: 'Alice@1234',
  address: '42 User Lane, Springfield',
};

const STORES = [
  {
    name: 'Pizza Palace',
    email: 'hello@pizzapalace.com',
    address: '99 Pizza Ave, Springfield',
  },
  {
    name: 'Burger Barn',
    email: 'hi@burgerbarn.com',
    address: '5 Burger Blvd, Springfield',
  },
  {
    name: 'Donut Delight',
    email: 'hi@donutdelight.com',
    address: '12 Donut Rd, Springfield',
  },
];

async function upsertUser({ name, email, password, address, role }) {
  const existing = await query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length > 0) {
    console.log(`  → ${role.padEnd(5)} ${email} exists (id=${existing[0].id})`);
    return existing[0].id;
  }
  const hash = await bcrypt.hash(password, 10);
  const result = await query(
    'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
    [name, email, hash, address, role]
  );
  console.log(`  ✓ ${role.padEnd(5)} ${email} created (id=${result.insertId})`);
  return result.insertId;
}

async function main() {
  console.log('🌱 Seeding database...\n');

  console.log('Users:');
  const adminId = await upsertUser({ ...ADMIN, role: 'ADMIN' });
  const ownerId = await upsertUser({ ...OWNER, role: 'OWNER' });
  const userId  = await upsertUser({ ...USER,  role: 'USER'  });

  console.log('\nStores:');
  for (const s of STORES) {
    const exists = await query('SELECT id FROM stores WHERE email = ?', [s.email]);
    if (exists.length > 0) {
      console.log(`  → Store ${s.email} exists (id=${exists[0].id})`);
      continue;
    }
    const result = await query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [s.name, s.email, s.address, ownerId]
    );
    console.log(`  ✓ Store ${s.email} created (id=${result.insertId})`);
  }

  console.log('\n✅ Seed complete.\n');
  console.log('Credentials:');
  console.log(`  ADMIN : ${ADMIN.email} / ${ADMIN.password}`);
  console.log(`  OWNER : ${OWNER.email} / ${OWNER.password}`);
  console.log(`  USER  : ${USER.email} / ${USER.password}`);
  console.log('\nNote: password rules for all users = 8–16 chars, 1 uppercase, 1 special char.\n');

  await pool.end();
  process.exit(0);
}

main().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});