import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// -------- Dashboard --------
export const dashboard = asyncHandler(async (req, res) => {
  const [users] = await query('SELECT COUNT(*) AS c FROM users');
  const [stores] = await query('SELECT COUNT(*) AS c FROM stores');
  const [ratings] = await query('SELECT COUNT(*) AS c FROM ratings');

  res.json({
    totalUsers: users.c,
    totalStores: stores.c,
    totalRatings: ratings.c,
  });
});

// -------- Add new user --------
export const createUser = asyncHandler(async (req, res) => {
  const { name, email, address, password, role } = req.body;

  const existing = await query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length > 0) {
    const err = new Error('Email already registered');
    err.status = 409;
    throw err;
  }

  const hash = await bcrypt.hash(password, 10);
  const result = await query(
    'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
    [name, email, hash, address, role]
  );

  res.status(201).json({ id: result.insertId, name, email, address, role });
});

// -------- Add new store --------
export const createStore = asyncHandler(async (req, res) => {
  const { name, email, address, owner_id } = req.body;

  // Owner is required and must be an OWNER
  const ownerRows = await query('SELECT role FROM users WHERE id = ?', [owner_id]);
  if (ownerRows.length === 0 || ownerRows[0].role !== 'OWNER') {
    const err = new Error('owner_id must refer to an existing Store Owner');
    err.status = 400;
    throw err;
  }

  const result = await query(
    'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
    [name, email, address, owner_id]
  );

  res.status(201).json({ id: result.insertId, name, email, address, owner_id });
});

// -------- List stores --------
export const listStores = asyncHandler(async (req, res) => {
  const { name, email, address } = req.query;

  const where = [];
  const params = [];
  if (name)    { where.push('s.name LIKE ?');    params.push(`%${name}%`); }
  if (email)   { where.push('s.email LIKE ?');   params.push(`%${email}%`); }
  if (address) { where.push('s.address LIKE ?'); params.push(`%${address}%`); }

  const sql = `
    SELECT s.id, s.name, s.email, s.address,
           COALESCE(AVG(r.rating), 0) AS rating
    FROM stores s
    LEFT JOIN ratings r ON r.store_id = s.id
    ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
    GROUP BY s.id, s.name, s.email, s.address
    ORDER BY s.id DESC
  `;
  const rows = await query(sql, params);
  rows.forEach(r => { r.rating = Number(r.rating); });
  res.json(rows);
});

// -------- List users --------
export const listUsers = asyncHandler(async (req, res) => {
  const { name, email, address, role } = req.query;

  const where = [];
  const params = [];
  if (name)    { where.push('name LIKE ?');    params.push(`%${name}%`); }
  if (email)   { where.push('email LIKE ?');   params.push(`%${email}%`); }
  if (address) { where.push('address LIKE ?'); params.push(`%${address}%`); }
  if (role)    { where.push('role = ?');       params.push(role); }

  const sql = `
    SELECT id, name, email, address, role
    FROM users
    ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
    ORDER BY id DESC
  `;
  const rows = await query(sql, params);
  res.json(rows);
});

// -------- User detail --------
// For OWNER: returns `stores: [{ id, name, email, address, rating }, ...]`
// (all stores they own, each with its own average rating)
export const getUserDetail = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const users = await query(
    'SELECT id, name, email, address, role FROM users WHERE id = ?', [id]
  );
  if (users.length === 0) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }
  const user = users[0];

  if (user.role === 'OWNER') {
    const stores = await query(
      `SELECT s.id, s.name, s.email, s.address,
              COALESCE(AVG(r.rating), 0) AS rating
       FROM stores s
       LEFT JOIN ratings r ON r.store_id = s.id
       WHERE s.owner_id = ?
       GROUP BY s.id, s.name, s.email, s.address
       ORDER BY s.id DESC`,
      [id]
    );
    stores.forEach(s => { s.rating = Number(s.rating); });
    user.stores = stores;
  }

  res.json(user);
});