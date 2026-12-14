// backend/scripts/seed.js
// Usage: node scripts/seed.js
// Idempotent — skips existing emails. Creates a rich sample dataset.

import bcrypt from 'bcryptjs';
import 'dotenv/config';
import { query, default as pool } from '../src/config/db.js';

// ============================================================
// SAMPLE DATA
// ============================================================

const ADMINS = [
  { name: 'Root Admin',   email: 'admin@storerating.com',  password: 'Admin@123',  address: '1 Admin Street, HQ' },
  { name: 'Sarah Admin',  email: 'sarah@storerating.com',  password: 'Sarah@1234', address: '2 Admin Ave, HQ' },
];

const OWNERS = [
  { name: 'Bob Owner',    email: 'bob@storerating.com',    password: 'Bob@12345',    address: '7 Owner Road, Springfield' },
  { name: 'Carol Owner',  email: 'carol@storerating.com',  password: 'Carol@1234',   address: '8 Owner Road, Springfield' },
  { name: 'Derek Owner',  email: 'derek@storerating.com',  password: 'Derek@1234',   address: '9 Owner Road, Springfield' },
];

const USERS = [
  { name: 'Alice User',   email: 'alice@storerating.com',  password: 'Alice@1234',   address: '42 User Lane, Springfield' },
  { name: 'Eve User',     email: 'eve@storerating.com',    password: 'Eve@12345',    address: '43 User Lane, Springfield' },
  { name: 'Frank User',   email: 'frank@storerating.com',  password: 'Frank@1234',   address: '44 User Lane, Springfield' },
  { name: 'Grace User',   email: 'grace@storerating.com',  password: 'Grace@1234',   address: '45 User Lane, Springfield' },
  { name: 'Henry User',   email: 'henry@storerating.com',  password: 'Henry@1234',   address: '46 User Lane, Springfield' },
];

// Stores reference their owner by email (resolved at seed time)
const STORES = [
  // Bob's stores (3)
  { name: 'Pizza Palace',      email: 'hello@pizzapalace.com',   address: '99 Pizza Ave, Springfield',   ownerEmail: 'bob@storerating.com' },
  { name: 'Burger Barn',       email: 'hi@burgerbarn.com',       address: '5 Burger Blvd, Springfield',  ownerEmail: 'bob@storerating.com' },
  { name: 'Donut Delight',     email: 'hi@donutdelight.com',     address: '12 Donut Rd, Springfield',    ownerEmail: 'bob@storerating.com' },
  // Carol's stores (2)
  { name: 'Sushi Spot',        email: 'hi@sushispot.com',        address: '21 Sushi St, Springfield',    ownerEmail: 'carol@storerating.com' },
  { name: 'Coffee Corner',     email: 'hello@coffeecorner.com',  address: '3 Brew Ave, Springfield',     ownerEmail: 'carol@storerating.com' },
  // Derek's stores (2)
  { name: 'Taco Town',         email: 'info@tacotown.com',       address: '14 Taco Ln, Springfield',     ownerEmail: 'derek@storerating.com' },
  { name: 'Noodle House',      email: 'hi@noodlehouse.com',      address: '7 Noodle Way, Springfield',   ownerEmail: 'derek@storerating.com' },
];

// Ratings reference user email + store email
const RATINGS = [
  // Alice
  { userEmail: 'alice@storerating.com', storeEmail: 'hello@pizzapalace.com',  rating: 5 },
  { userEmail: 'alice@storerating.com', storeEmail: 'hi@burgerbarn.com',      rating: 4 },
  { userEmail: 'alice@storerating.com', storeEmail: 'hi@donutdelight.com',    rating: 3 },
  // Eve
  { userEmail: 'eve@storerating.com',   storeEmail: 'hello@pizzapalace.com',  rating: 4 },
  { userEmail: 'eve@storerating.com',   storeEmail: 'hi@sushispot.com',       rating: 5 },
  // Frank
  { userEmail: 'frank@storerating.com', storeEmail: 'hi@burgerbarn.com',      rating: 5 },
  { userEmail: 'frank@storerating.com', storeEmail: 'hello@coffeecorner.com', rating: 4 },
  // Grace
  { userEmail: 'grace@storerating.com', storeEmail: 'hi@donutdelight.com',    rating: 2 },
  { userEmail: 'grace@storerating.com', storeEmail: 'info@tacotown.com',      rating: 4 },
  { userEmail: 'grace@storerating.com', storeEmail: 'hi@noodlehouse.com',     rating: 3 },
  // Henry
  { userEmail: 'henry@storerating.com', storeEmail: 'hello@pizzapalace.com',  rating: 5 },
  { userEmail: 'henry@storerating.com', storeEmail: 'hi@sushispot.com',       rating: 4 },
  { userEmail: 'henry@storerating.com', storeEmail: 'info@tacotown.com',      rating: 5 },
  { userEmail: 'henry@storerating.com', storeEmail: 'hi@noodlehouse.com',     rating: 4 },
  { userEmail: 'henry@storerating.com', storeEmail: 'hello@coffeecorner.com', rating: 3 },
];

// ============================================================
// HELPERS
// ============================================================

async function upsertUser({ name, email, password, address, role }) {
  const existing = await query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length > 0) {
    return existing[0].id;
  }
  const hash = await bcrypt.hash(password, 10);
  const result = await query(
    'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
    [name, email, hash, address, role]
  );
  return result.insertId;
}

async function upsertStore({ name, email, address, owner_id }) {
  const existing = await query('SELECT id FROM stores WHERE email = ?', [email]);
  if (existing.length > 0) {
    return existing[0].id;
  }
  const result = await query(
    'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
    [name, email, address, owner_id]
  );
  return result.insertId;
}

async function upsertRating({ store_id, user_id, rating }) {
  // ON DUPLICATE KEY UPDATE so re-running updates rating value safely
  await query(
    `INSERT INTO ratings (store_id, user_id, rating)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE rating = VALUES(rating)`,
    [store_id, user_id, rating]
  );
}

// ============================================================
// MAIN
// ============================================================

async function main() {
  console.log('🌱 Seeding database with sample data...\n');

  // ---- USERS ----
  console.log('👤 Creating admins...');
  for (const a of ADMINS) {
    const id = await upsertUser({ ...a, role: 'ADMIN' });
    console.log(`   ✓ ${a.email} (id=${id})`);
  }

  console.log('\n🏪 Creating store owners...');
  const ownerIdByEmail = {};
  for (const o of OWNERS) {
    const id = await upsertUser({ ...o, role: 'OWNER' });
    ownerIdByEmail[o.email] = id;
    console.log(`   ✓ ${o.email} (id=${id})`);
  }

  console.log('\n👥 Creating normal users...');
  const userIdByEmail = {};
  for (const u of USERS) {
    const id = await upsertUser({ ...u, role: 'USER' });
    userIdByEmail[u.email] = id;
    console.log(`   ✓ ${u.email} (id=${id})`);
  }

  // ---- STORES ----
  console.log('\n🏬 Creating stores...');
  const storeIdByEmail = {};
  for (const s of STORES) {
    const ownerId = ownerIdByEmail[s.ownerEmail];
    const id = await upsertStore({ name: s.name, email: s.email, address: s.address, owner_id: ownerId });
    storeIdByEmail[s.email] = id;
    console.log(`   ✓ ${s.name} (id=${id}, owner=${s.ownerEmail})`);
  }

  // ---- RATINGS ----
  console.log('\n⭐ Creating ratings...');
  let ratingCount = 0;
  for (const r of RATINGS) {
    const userId = userIdByEmail[r.userEmail];
    const storeId = storeIdByEmail[r.storeEmail];
    if (!userId || !storeId) {
      console.warn(`   ⚠ Skipping rating: missing user or store (${r.userEmail} → ${r.storeEmail})`);
      continue;
    }
    await upsertRating({ store_id: storeId, user_id: userId, rating: r.rating });
    ratingCount++;
  }
  console.log(`   ✓ ${ratingCount} ratings created`);

  // ---- SUMMARY ----
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✅ Seed complete.\n');

  console.log('📋 LOGIN CREDENTIALS:');
  console.log('\n  ADMIN:');
  ADMINS.forEach(a => console.log(`    ${a.email}  /  ${a.password}`));
  console.log('\n  STORE OWNERS:');
  OWNERS.forEach(o => console.log(`    ${o.email}  /  ${o.password}`));
  console.log('\n  NORMAL USERS:');
  USERS.forEach(u => console.log(`    ${u.email}  /  ${u.password}`));

  console.log('\n🏬 STORES BY OWNER:');
  OWNERS.forEach(o => {
    const owned = STORES.filter(s => s.ownerEmail === o.email);
    console.log(`  ${o.name} (${owned.length} stores):`);
    owned.forEach(s => console.log(`    • ${s.name}`));
  });

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  await pool.end();
  process.exit(0);
}

main().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});