/**
 * User Routes
 * Handles user management endpoints
 */

const express = require('express');
const router = express.Router();
const UserController = require('../controllers/user.controller');
const { authMiddleware } = require('../middleware/auth');

// All user routes require authentication
router.use(authMiddleware);

// GET /api/users
router.get('/', UserController.getAll);

// GET /api/users/:id
router.get('/:id', UserController.getById);

// POST /api/users
router.post('/', UserController.create);

// PUT /api/users/:id
router.put('/:id', UserController.update);

// DELETE /api/users/:id
router.delete('/:id', UserController.delete);

module.exports = router;
