/**
 * Promotion Controller
 * Handles CRUD operations and search for promotions
 */

const PromotionModel = require('../models/promotion.model');

const PromotionController = {
  /**
   * GET /api/promotions
   * Get all promotions with search and pagination
   */
  async getAll(req, res) {
    try {
      const { search = '', page = 1, limit = 10, discount_type = '', promo_status = '' } = req.query;

      const result = await PromotionModel.findAll({
        search,
        page: parseInt(page),
        limit: parseInt(limit),
        userId: req.session.user.UserID,
        discount_type,
        promo_status
      });

      return res.status(200).json({ success: true, ...result });
    } catch (error) {
      console.error('Get promotions error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching promotions' });
    }
  },

  /**
   * GET /api/promotions/all
   * Get all promotions (simple list for dropdowns)
   */
  async getAllSimple(req, res) {
    try {
      const promotions = await PromotionModel.getAllSimple();
      return res.status(200).json({ success: true, data: promotions });
    } catch (error) {
      console.error('Get promotions list error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching promotions' });
    }
  },

  /**
   * GET /api/promotions/:id
   * Get promotion by ID
   */
  async getById(req, res) {
    try {
      const promotion = await PromotionModel.findById(req.params.id);
      if (!promotion) {
        return res.status(404).json({ success: false, message: 'Promotion not found' });
      }
      return res.status(200).json({ success: true, data: promotion });
    } catch (error) {
      console.error('Get promotion error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching promotion' });
    }
  },

  /**
   * POST /api/promotions
   * Create a new promotion
   */
  async create(req, res) {
    try {
      const { title, description, discount_type, discount_value, start_date, end_date, status } = req.body;

      if (!title || !discount_type || !discount_value || !start_date || !end_date || !status) {
        return res.status(400).json({ success: false, message: 'All required fields must be provided' });
      }

      // Validate discount type
      const validDiscountTypes = ['FREE', 'PERCENTAGE', 'FLAT_RATE', 'CASHBACK', 'BUY_ONE_GET_ONE', 'BUNDLE', 'AMOUNT'];
      if (!validDiscountTypes.includes(discount_type)) {
        return res.status(400).json({ success: false, message: 'Invalid discount type' });
      }

      // Validate discount value is positive
      if (parseFloat(discount_value) <= 0) {
        return res.status(400).json({ success: false, message: 'Discount value must be greater than zero' });
      }

      // Validate dates - cannot be in the past
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const start = new Date(start_date);
      const end = new Date(end_date);

      if (start < today) {
        return res.status(400).json({ success: false, message: 'Start date cannot be in the past' });
      }
      if (end < today) {
        return res.status(400).json({ success: false, message: 'End date cannot be in the past' });
      }
      if (end < start) {
        return res.status(400).json({ success: false, message: 'End date must be after or equal to start date' });
      }

      const promotion = await PromotionModel.create({
        title, description, discount_type, discount_value, start_date, end_date, status,
        user_id: req.session.user.UserID
      });

      return res.status(201).json({ success: true, message: 'Promotion created successfully', data: promotion });
    } catch (error) {
      console.error('Create promotion error:', error);
      return res.status(500).json({ success: false, message: 'Error creating promotion' });
    }
  },

  /**
   * PUT /api/promotions/:id
   * Update promotion
   */
  async update(req, res) {
    try {
      const { title, description, discount_type, discount_value, start_date, end_date, status } = req.body;

      if (!title || !discount_type || !discount_value || !start_date || !end_date || !status) {
        return res.status(400).json({ success: false, message: 'All required fields must be provided' });
      }

      // Validate discount type
      const validDiscountTypes = ['FREE', 'PERCENTAGE', 'FLAT_RATE', 'CASHBACK', 'BUY_ONE_GET_ONE', 'BUNDLE', 'AMOUNT'];
      if (!validDiscountTypes.includes(discount_type)) {
        return res.status(400).json({ success: false, message: 'Invalid discount type' });
      }

      // Validate discount value is positive
      if (parseFloat(discount_value) <= 0) {
        return res.status(400).json({ success: false, message: 'Discount value must be greater than zero' });
      }

      // Validate dates - cannot be in the past
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const start = new Date(start_date);
      const end = new Date(end_date);

      if (start < today) {
        return res.status(400).json({ success: false, message: 'Start date cannot be in the past' });
      }
      if (end < today) {
        return res.status(400).json({ success: false, message: 'End date cannot be in the past' });
      }
      if (end < start) {
        return res.status(400).json({ success: false, message: 'End date must be after or equal to start date' });
      }

      const promotion = await PromotionModel.update(req.params.id, {
        title, description, discount_type, discount_value, start_date, end_date, status
      });

      return res.status(200).json({ success: true, message: 'Promotion updated successfully', data: promotion });
    } catch (error) {
      console.error('Update promotion error:', error);
      return res.status(500).json({ success: false, message: 'Error updating promotion' });
    }
  },

  /**
   * DELETE /api/promotions/:id
   * Delete promotion
   */
  async delete(req, res) {
    try {
      const deleted = await PromotionModel.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Promotion not found' });
      }
      return res.status(200).json({ success: true, message: 'Promotion deleted successfully' });
    } catch (error) {
      console.error('Delete promotion error:', error);
      return res.status(500).json({ success: false, message: 'Error deleting promotion' });
    }
  }
};

module.exports = PromotionController;
