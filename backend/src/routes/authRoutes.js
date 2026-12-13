import { Router } from 'express';
import {
  signup, login, updatePassword,
} from '../controllers/authController.js';
import {
  signupRules, loginRules, updatePasswordRules,
} from '../validators/authValidators.js';
import { handleValidation } from '../middleware/validate.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// POST /api/auth/signup — Normal User only (PDF)
router.post('/signup', signupRules, handleValidation, signup);

// POST /api/auth/login — all roles share this (PDF: single login system)
router.post('/login', loginRules, handleValidation, login);

// PUT /api/auth/password — any logged-in user
router.put('/password', authenticate, updatePasswordRules, handleValidation, updatePassword);

export default router;