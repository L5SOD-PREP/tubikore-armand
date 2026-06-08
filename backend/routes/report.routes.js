/**
 * Report Routes
 * Handles report generation endpoints
 */

const express = require('express');
const router = express.Router();
const ReportController = require('../controllers/report.controller');
const { authMiddleware } = require('../middleware/auth');

// All report routes require authentication
router.use(authMiddleware);

// GET /api/reports/summary
router.get('/summary', ReportController.getSummary);

// GET /api/reports/promotion-performance
router.get('/promotion-performance', ReportController.getPromotionPerformance);

module.exports = router;
