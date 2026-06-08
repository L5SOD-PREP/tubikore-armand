/**
 * Customer Routes
 * Handles customer management endpoints
 */

const express = require('express');
const router = express.Router();
const CustomerController = require('../controllers/customer.controller');
const { authMiddleware } = require('../middleware/auth');

// All customer routes require authentication
router.use(authMiddleware);

// GET /api/customers
router.get('/', CustomerController.getAll);

// GET /api/customers/:id
router.get('/:id', CustomerController.getById);

// POST /api/customers
router.post('/', CustomerController.create);

// PUT /api/customers/:id
router.put('/:id', CustomerController.update);

// DELETE /api/customers/:id
router.delete('/:id', CustomerController.delete);

module.exports = router;
