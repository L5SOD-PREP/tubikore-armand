/**
 * Promotion Vehicle Controller
 * Handles CRUD operations for promotion-vehicle assignments
 */

const PromotionVehicleModel = require('../models/promotionVehicle.model');

const PromotionVehicleController = {
  /**
   * GET /api/promotion-vehicles
   * Get all assignments with pagination
   */
  async getAll(req, res) {
    try {
      const { page = 1, limit = 10, performance = '' } = req.query;
      const result = await PromotionVehicleModel.findAll({ page: parseInt(page), limit: parseInt(limit), performance });
      return res.status(200).json({ success: true, ...result });
    } catch (error) {
      console.error('Get assignments error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching assignments' });
    }
  },

  /**
   * GET /api/promotion-vehicles/:id
   * Get assignment by ID
   */
  async getById(req, res) {
    try {
      const assignment = await PromotionVehicleModel.findById(req.params.id);
      if (!assignment) {
        return res.status(404).json({ success: false, message: 'Assignment not found' });
      }
      return res.status(200).json({ success: true, data: assignment });
    } catch (error) {
      console.error('Get assignment error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching assignment' });
    }
  },

  /**
   * POST /api/promotion-vehicles
   * Create assignment
   */
  async create(req, res) {
    try {
      const { promotion_id, plate_number, performance } = req.body;

      if (!promotion_id || !plate_number) {
        return res.status(400).json({ success: false, message: 'Promotion ID and Plate Number are required' });
      }

      const assignment = await PromotionVehicleModel.create({ promotion_id, plate_number, performance });
      return res.status(201).json({ success: true, message: 'Assignment created successfully', data: assignment });
    } catch (error) {
      console.error('Create assignment error:', error);
      return res.status(500).json({ success: false, message: 'Error creating assignment' });
    }
  },

  /**
   * PUT /api/promotion-vehicles/:id
   * Update assignment
   */
  async update(req, res) {
    try {
      const { promotion_id, plate_number, performance } = req.body;

      if (!promotion_id || !plate_number) {
        return res.status(400).json({ success: false, message: 'Promotion ID and Plate Number are required' });
      }

      const assignment = await PromotionVehicleModel.update(req.params.id, {
        promotion_id, plate_number, performance
      });

      return res.status(200).json({ success: true, message: 'Assignment updated successfully', data: assignment });
    } catch (error) {
      console.error('Update assignment error:', error);
      return res.status(500).json({ success: false, message: 'Error updating assignment' });
    }
  },

  /**
   * DELETE /api/promotion-vehicles/:id
   * Delete assignment
   */
  async delete(req, res) {
    try {
      const deleted = await PromotionVehicleModel.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Assignment not found' });
      }
      return res.status(200).json({ success: true, message: 'Assignment deleted successfully' });
    } catch (error) {
      console.error('Delete assignment error:', error);
      return res.status(500).json({ success: false, message: 'Error deleting assignment' });
    }
  }
};

module.exports = PromotionVehicleController;
