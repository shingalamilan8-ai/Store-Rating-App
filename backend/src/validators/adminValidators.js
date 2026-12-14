import { body } from 'express-validator';

// Admin creates any user (ADMIN, USER, OWNER)
export const adminCreateUserRules = [
  body('name').trim().notEmpty().withMessage('Name is required')
    .isLength({ max: 60 }),
  body('email').trim().notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email').normalizeEmail(),
  body('address').trim().notEmpty().withMessage('Address is required')
    .isLength({ max: 400 }),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 8, max: 16 }).withMessage('Password must be 8–16 chars')
    .matches(/[A-Z]/).withMessage('Password needs one uppercase letter')
    .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage('Password needs one special character'),
  body('role')
    .notEmpty().withMessage('Role is required')
    .isIn(['ADMIN', 'USER', 'OWNER']).withMessage('Role must be ADMIN, USER, or OWNER'),
];

// Admin creates a store — owner_id is REQUIRED
export const adminCreateStoreRules = [
  body('name').trim().notEmpty().withMessage('Store name is required')
    .isLength({ max: 60 }),
  body('email').trim().notEmpty().withMessage('Store email is required')
    .isEmail().withMessage('Invalid email').normalizeEmail(),
  body('address').trim().notEmpty().withMessage('Store address is required')
    .isLength({ max: 400 }),
  body('owner_id')
    .notEmpty().withMessage('Owner is required')
    .isInt({ min: 1 }).withMessage('owner_id must be a positive integer'),
];