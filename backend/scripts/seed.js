// backend/scripts/seed.js
// Usage: node scripts/seed.js
// Creates: 1 admin, 1 owner, 1 store (skips if already exists)

import bcrypt from 'bcryptjs';
import 'dotenv/config';
import { query } from '../src/config/db.js';
import pool from '../src/config/db.js';

const ADMIN = {
  name: 'Root Admin',
  email: 'admin@store.com',
  password: 'Admin@123',
  address: '1 Admin Street, HQ',
};

const OWNER = {
  name: 'Bob Owner',
  email: 'bob@store.com',
  password: 'Bob@12345',
  address: '7 Owner Rd',
};

const STORE = {
  name: 'Pizza Palace',
  email: 'hello@pizzapalace.com',
  address: '99 Pizza Ave',
};

async function upsertUser({ name, email, password, address, role }) {
  const existing = await query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length > 0) {
    console.log(`  → ${role} ${email} exists (id=${existing[0].id})`);
    return existing[0].id;
  }
  const hash = await bcrypt.hash(password, 10);
  const result = await query(
    'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
    [name, email, hash, address, role]
  );
  console.log(`  ✓ ${role} ${email} created (id=${result.insertId})`);
  return result.insertId;
}

async function main() {
  console.log('🌱 Seeding database...\n');

  console.log('Users:');
  const adminId = await upsertUser({ ...ADMIN, role: 'ADMIN' });
  const ownerId = await upsertUser({ ...OWNER, role: 'OWNER' });

  console.log('\nStores:');
  const storeExists = await query('SELECT id FROM stores WHERE email = ?', [STORE.email]);
  if (storeExists.length > 0) {
    console.log(`  → Store ${STORE.email} exists (id=${storeExists[0].id})`);
  } else {
    const result = await query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [STORE.name, STORE.email, STORE.address, ownerId]
    );
    console.log(`  ✓ Store ${STORE.email} created (id=${result.insertId})`);
  }

  console.log('\n✅ Seed complete.');
  console.log('\nCredentials:');
  console.log(`  Admin: ${ADMIN.email} / ${ADMIN.password}`);
  console.log(`  Owner: ${OWNER.email} / ${OWNER.password}`);
  console.log('\nRegister a Normal User from the signup page.\n');

  await pool.end();
  process.exit(0);
}

main().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});