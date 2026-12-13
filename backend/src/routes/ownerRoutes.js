import { Router } from 'express';
import { getMyStore } from '../controllers/ownerController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// Store Owner only
router.use(authenticate, authorize('OWNER'));

// GET /api/owner/me — returns the store this owner manages
router.get('/me', getMyStore);

export default router;