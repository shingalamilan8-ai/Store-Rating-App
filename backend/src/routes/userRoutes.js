import { Router } from 'express';
import {
  listStores, submitOrUpdateRating,
} from '../controllers/userController.js';
import { submitRatingRules } from '../validators/ratingValidators.js';
import { handleValidation } from '../middleware/validate.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// Normal User only
router.use(authenticate, authorize('USER'));

// GET /api/user/stores?name=&address=
router.get('/stores', listStores);

// POST /api/user/ratings/:storeId   (body: rating 1–5)
router.post(
  '/ratings/:storeId',
  submitRatingRules,
  handleValidation,
  submitOrUpdateRating
);

export default router;