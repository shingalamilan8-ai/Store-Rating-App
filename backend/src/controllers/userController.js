import { query } from '../config/db.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// -------- List all stores (with overall rating + user's own rating) --------
// PDF: store listings show store name, address, overall rating, user's submitted rating
export const listStores = asyncHandler(async (req, res) => {
  const { name, address } = req.query;  // PDF: search by name and address
  const userId = req.user.id;

  const where = [];
  const params = [userId];  // first ? = userId for the JOIN
  if (name)    { where.push('s.name LIKE ?');    params.push(`%${name}%`); }
  if (address) { where.push('s.address LIKE ?'); params.push(`%${address}%`); }

  const sql = `
    SELECT
      s.id,
      s.name,
      s.address,
      COALESCE(AVG(r.rating), 0) AS overallRating,
      MAX(CASE WHEN r.user_id = ? THEN r.rating END) AS userRating
    FROM stores s
    LEFT JOIN ratings r ON r.store_id = s.id
    ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
    GROUP BY s.id, s.name, s.address
    ORDER BY s.id DESC
  `;
  const rows = await query(sql, params);

  // cast numeric
  rows.forEach(r => {
    r.overallRating = Number(r.overallRating);
    r.userRating = r.userRating === null ? null : Number(r.userRating);
  });

  res.json(rows);
});

// -------- Submit OR modify a rating --------
// PDF: submit + modify. One rating per user per store (DB UNIQUE enforces it).
export const submitOrUpdateRating = asyncHandler(async (req, res) => {
  const { storeId } = req.params;
  const { rating } = req.body;
  const userId = req.user.id;

  // Store must exist
  const stores = await query('SELECT id FROM stores WHERE id = ?', [storeId]);
  if (stores.length === 0) {
    const err = new Error('Store not found');
    err.status = 404;
    throw err;
  }

  // Upsert: insert if new, update if already exists
  await query(
    `INSERT INTO ratings (store_id, user_id, rating)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE rating = VALUES(rating)`,
    [storeId, userId, rating]
  );

  const rows = await query(
    'SELECT id, store_id, user_id, rating, created_at, updated_at FROM ratings WHERE store_id = ? AND user_id = ?',
    [storeId, userId]
  );
  res.json(rows[0]);
});