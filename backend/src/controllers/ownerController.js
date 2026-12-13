import { query } from '../config/db.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// GET /api/owner/me — returns owner info + their store summary
// (PDF only requires login + password change for owner; this helper just makes UI simpler)
export const getMyStore = asyncHandler(async (req, res) => {
  const ownerId = req.user.id;

  const rows = await query(
    `SELECT s.id, s.name, s.email, s.address,
            COALESCE(AVG(r.rating), 0) AS rating
     FROM stores s
     LEFT JOIN ratings r ON r.store_id = s.id
     WHERE s.owner_id = ?
     GROUP BY s.id, s.name, s.email, s.address`,
    [ownerId]
  );

  if (rows.length === 0) {
    return res.json({ store: null });
  }
  const store = rows[0];
  store.rating = Number(store.rating);
  res.json({ store });
});