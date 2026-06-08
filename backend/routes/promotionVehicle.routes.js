/**
 * Promotion Vehicle Routes
 * Handles promotion-vehicle assignment endpoints
 */

const express = require('express');
const router = express.Router();
const PromotionVehicleController = require('../controllers/promotionVehicle.controller');
const { authMiddleware } = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

// GET /api/promotion-vehicles
router.get('/', PromotionVehicleController.getAll);

// GET /api/promotion-vehicles/:id
router.get('/:id', PromotionVehicleController.getById);

// POST /api/promotion-vehicles
router.post('/', PromotionVehicleController.create);

// PUT /api/promotion-vehicles/:id
router.put('/:id', PromotionVehicleController.update);

// DELETE /api/promotion-vehicles/:id
router.delete('/:id', PromotionVehicleController.delete);

module.exports = router;
