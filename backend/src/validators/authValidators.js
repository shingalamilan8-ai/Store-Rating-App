import { body } from 'express-validator';

// Normal User signup — PDF: Name, Email, Address, Password
export const signupRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 60 }).withMessage('Name max 60 chars'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email')
    .normalizeEmail(),
  body('address')
    .trim()
    .notEmpty().withMessage('Address is required')
    .isLength({ max: 400 }).withMessage('Address max 400 chars'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 8, max: 16 }).withMessage('Password must be 8–16 chars')
    .matches(/[A-Z]/).withMessage('Password needs one uppercase letter')
    .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage('Password needs one special character'),
];

// Login — same for every role (single login system, per PDF)
export const loginRules = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email')
    .normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

// Update password — PDF: "Can update their password after logging in"
export const updatePasswordRules = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword')
    .notEmpty().withMessage('New password is required')
    .isLength({ min: 8, max: 16 }).withMessage('New password must be 8–16 chars')
    .matches(/[A-Z]/).withMessage('Password needs one uppercase letter')
    .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage('Password needs one special character'),
];