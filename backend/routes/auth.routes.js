/**
 * Auth Routes
 * Handles authentication endpoints
 */

const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/auth.controller');

// POST /api/auth/login
router.post('/login', AuthController.login);

// POST /api/auth/logout
router.post('/logout', AuthController.logout);

// GET /api/auth/session
router.get('/session', AuthController.getSession);

// POST /api/auth/setup
// Create default admin account if no users exist (convenience endpoint)
router.post('/setup', AuthController.setup);

module.exports = router;
