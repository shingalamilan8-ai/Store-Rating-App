import { query } from '../config/db.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// GET /api/owner/me — returns all stores this owner manages
export const getMyStore = asyncHandler(async (req, res) => {
  const ownerId = req.user.id;

  const stores = await query(
    `SELECT s.id, s.name, s.email, s.address,
            COALESCE(AVG(r.rating), 0) AS rating
     FROM stores s
     LEFT JOIN ratings r ON r.store_id = s.id
     WHERE s.owner_id = ?
     GROUP BY s.id, s.name, s.email, s.address
     ORDER BY s.id DESC`,
    [ownerId]
  );

  stores.forEach(s => { s.rating = Number(s.rating); });
  res.json({ stores });
});