/**
 * Promotion Routes
 * Handles promotion management endpoints
 */

const express = require('express');
const router = express.Router();
const PromotionController = require('../controllers/promotion.controller');
const { authMiddleware } = require('../middleware/auth');

// All promotion routes require authentication
router.use(authMiddleware);

// GET /api/promotions/all - must be before /:id
router.get('/all', PromotionController.getAllSimple);

// GET /api/promotions
router.get('/', PromotionController.getAll);

// GET /api/promotions/:id
router.get('/:id', PromotionController.getById);

// POST /api/promotions
router.post('/', PromotionController.create);

// PUT /api/promotions/:id
router.put('/:id', PromotionController.update);

// DELETE /api/promotions/:id
router.delete('/:id', PromotionController.delete);

module.exports = router;
