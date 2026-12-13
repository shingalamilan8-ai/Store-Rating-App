import { Router } from 'express';
import {
  dashboard, createUser, createStore,
  listStores, listUsers, getUserDetail,
} from '../controllers/adminController.js';
import {
  adminCreateUserRules, adminCreateStoreRules,
} from '../validators/adminValidators.js';
import { handleValidation } from '../middleware/validate.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// Every route here requires a valid token AND role=ADMIN
router.use(authenticate, authorize('ADMIN'));

// GET /api/admin/dashboard
router.get('/dashboard', dashboard);

// POST /api/admin/users   (body: name, email, address, password, role)
router.post('/users', adminCreateUserRules, handleValidation, createUser);

// POST /api/admin/stores  (body: name, email, address, owner_id?)
router.post('/stores', adminCreateStoreRules, handleValidation, createStore);

// GET /api/admin/stores?name=&email=&address=
router.get('/stores', listStores);

// GET /api/admin/users?name=&email=&address=&role=
router.get('/users', listUsers);

// GET /api/admin/users/:id  (includes owner rating if role=OWNER)
router.get('/users/:id', getUserDetail);

export default router;