import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';
import { signToken } from '../utils/token.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// -------- Normal User signup --------
// PDF: signup fields = Name, Email, Address, Password
export const signup = asyncHandler(async (req, res) => {
  const { name, email, address, password } = req.body;

  const existing = await query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length > 0) {
    const err = new Error('Email already registered');
    err.status = 409;
    throw err;
  }

  const hash = await bcrypt.hash(password, 10);
  const result = await query(
    'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
    [name, email, hash, address, 'USER']
  );

  res.status(201).json({
    id: result.insertId,
    name,
    email,
    address,
    role: 'USER',
  });
});

// -------- Login (all roles) --------
// PDF: "A single login system should be implemented for all users."
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const rows = await query(
    'SELECT id, name, email, address, password, role FROM users WHERE email = ?',
    [email]
  );
  if (rows.length === 0) {
    const err = new Error('Invalid email or password');
    err.status = 401;
    throw err;
  }

  const user = rows[0];
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    const err = new Error('Invalid email or password');
    err.status = 401;
    throw err;
  }

  const token = signToken({ id: user.id, role: user.role });

  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address,
      role: user.role,
    },
  });
});

// -------- Update password (any logged-in user) --------
// PDF: "Can update their password after logging in." (Normal User, Store Owner, Admin)
export const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const userId = req.user.id;

  const rows = await query('SELECT password FROM users WHERE id = ?', [userId]);
  if (rows.length === 0) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }

  const ok = await bcrypt.compare(currentPassword, rows[0].password);
  if (!ok) {
    const err = new Error('Current password is incorrect');
    err.status = 401;
    throw err;
  }

  const hash = await bcrypt.hash(newPassword, 10);
  await query('UPDATE users SET password = ? WHERE id = ?', [hash, userId]);

  res.json({ message: 'Password updated successfully' });
});