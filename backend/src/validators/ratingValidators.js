import { body, param } from 'express-validator';

// Submit/modify a rating for a store.
// PDF: "Ratings should range from 1 to 5" — enforced here AND in DB.
export const submitRatingRules = [
  param('storeId').isInt({ min: 1 }).withMessage('Invalid store id'),
  body('rating')
    .notEmpty().withMessage('Rating is required')
    .isInt({ min: 1, max: 5 }).withMessage('Rating must be an integer between 1 and 5'),
];

// When updating an existing rating (PUT /api/user/ratings/:storeId)
export const updateRatingRules = submitRatingRules;