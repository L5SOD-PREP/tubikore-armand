/**
 * Vehicle Routes
 * Handles vehicle management endpoints
 */

const express = require('express');
const router = express.Router();
const VehicleController = require('../controllers/vehicle.controller');
const { authMiddleware } = require('../middleware/auth');

// All vehicle routes require authentication
router.use(authMiddleware);

// GET /api/vehicles/all - must be before /:plateNumber
router.get('/all', VehicleController.getAllSimple);

// GET /api/vehicles
router.get('/', VehicleController.getAll);

// GET /api/vehicles/:plateNumber
router.get('/:plateNumber', VehicleController.getByPlateNumber);

// POST /api/vehicles
router.post('/', VehicleController.create);

// PUT /api/vehicles/:plateNumber
router.put('/:plateNumber', VehicleController.update);

// DELETE /api/vehicles/:plateNumber
router.delete('/:plateNumber', VehicleController.delete);

module.exports = router;
