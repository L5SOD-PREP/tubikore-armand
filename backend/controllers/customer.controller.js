/**
 * Customer Controller
 * Handles CRUD operations and search for customers
 */

const CustomerModel = require('../models/customer.model');

const CustomerController = {
  /**
   * GET /api/customers
   * Get all customers with search and pagination
   */
  async getAll(req, res) {
    try {
      const { search = '', page = 1, limit = 10, status = '' } = req.query;

      const result = await CustomerModel.findAll({
        search,
        page: parseInt(page),
        limit: parseInt(limit),
        userId: req.session.user.UserID,
        status
      });

      return res.status(200).json({ success: true, ...result });
    } catch (error) {
      console.error('Get customers error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching customers' });
    }
  },

  /**
   * GET /api/customers/:id
   * Get customer by ID
   */
  async getById(req, res) {
    try {
      const customer = await CustomerModel.findById(req.params.id);
      if (!customer) {
        return res.status(404).json({ success: false, message: 'Customer not found' });
      }
      return res.status(200).json({ success: true, data: customer });
    } catch (error) {
      console.error('Get customer error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching customer' });
    }
  },

  /**
   * POST /api/customers
   * Create a new customer
   */
  async create(req, res) {
    try {
      const { first_name, last_name, email, phone_number, status } = req.body;

      if (!first_name || !last_name || !email || !phone_number || !status) {
        return res.status(400).json({ success: false, message: 'All fields are required' });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return res.status(400).json({ success: false, message: 'Invalid email format' });
      }

      // Validate phone number (at least 10 digits)
      const phoneDigits = phone_number.replace(/\D/g, '');
      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        return res.status(400).json({ success: false, message: 'Phone number must have 10-15 digits' });
      }

      // Validate name lengths
      if (first_name.length < 2 || first_name.length > 50) {
        return res.status(400).json({ success: false, message: 'First name must be between 2 and 50 characters' });
      }
      if (last_name.length < 2 || last_name.length > 50) {
        return res.status(400).json({ success: false, message: 'Last name must be between 2 and 50 characters' });
      }

      const validStatuses = ['Active', 'Inactive', 'Blocked'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: 'Status must be Active, Inactive, or Blocked' });
      }

      const customer = await CustomerModel.create({
        first_name, last_name, email, phone_number, status,
        user_id: req.session.user.UserID
      });

      return res.status(201).json({ success: true, message: 'Customer created successfully', data: customer });
    } catch (error) {
      console.error('Create customer error:', error);
      return res.status(500).json({ success: false, message: 'Error creating customer' });
    }
  },

  /**
   * PUT /api/customers/:id
   * Update customer
   */
  async update(req, res) {
    try {
      const { first_name, last_name, email, phone_number, status } = req.body;

      if (!first_name || !last_name || !email || !phone_number || !status) {
        return res.status(400).json({ success: false, message: 'All fields are required' });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return res.status(400).json({ success: false, message: 'Invalid email format' });
      }

      // Validate phone number (at least 10 digits)
      const phoneDigits = phone_number.replace(/\D/g, '');
      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        return res.status(400).json({ success: false, message: 'Phone number must have 10-15 digits' });
      }

      // Validate name lengths
      if (first_name.length < 2 || first_name.length > 50) {
        return res.status(400).json({ success: false, message: 'First name must be between 2 and 50 characters' });
      }
      if (last_name.length < 2 || last_name.length > 50) {
        return res.status(400).json({ success: false, message: 'Last name must be between 2 and 50 characters' });
      }

      const validStatuses = ['Active', 'Inactive', 'Blocked'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: 'Status must be Active, Inactive, or Blocked' });
      }

      const customer = await CustomerModel.update(req.params.id, {
        first_name, last_name, email, phone_number, status
      });

      return res.status(200).json({ success: true, message: 'Customer updated successfully', data: customer });
    } catch (error) {
      console.error('Update customer error:', error);
      return res.status(500).json({ success: false, message: 'Error updating customer' });
    }
  },

  /**
   * DELETE /api/customers/:id
   * Delete customer
   */
  async delete(req, res) {
    try {
      const deleted = await CustomerModel.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Customer not found' });
      }
      return res.status(200).json({ success: true, message: 'Customer deleted successfully' });
    } catch (error) {
      console.error('Delete customer error:', error);
      return res.status(500).json({ success: false, message: 'Error deleting customer' });
    }
  }
};

module.exports = CustomerController;
