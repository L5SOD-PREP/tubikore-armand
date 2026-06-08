/**
 * User Controller
 * Handles CRUD operations for users
 */

const bcrypt = require('bcryptjs');
const UserModel = require('../models/user.model');

const UserController = {
  /**
   * GET /api/users
   * Get all users
   */
  async getAll(req, res) {
    try {
      const users = await UserModel.findAll();
      return res.status(200).json({ success: true, data: users });
    } catch (error) {
      console.error('Get users error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching users' });
    }
  },

  /**
   * GET /api/users/:id
   * Get user by ID
   */
  async getById(req, res) {
    try {
      const user = await UserModel.findById(req.params.id);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      return res.status(200).json({ success: true, data: user });
    } catch (error) {
      console.error('Get user error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching user' });
    }
  },

  /**
   * POST /api/users
   * Create a new user
   */
  async create(req, res) {
    try {
      const { username, password, role } = req.body;

      if (!username || !password || !role) {
        return res.status(400).json({ success: false, message: 'Username, password, and role are required' });
      }

      // Check if username already exists
      const existing = await UserModel.findByUsername(username);
      if (existing) {
        return res.status(409).json({ success: false, message: 'Username already exists' });
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const user = await UserModel.create({ username, password: hashedPassword, role });
      return res.status(201).json({ success: true, message: 'User created successfully', data: user });
    } catch (error) {
      console.error('Create user error:', error);
      return res.status(500).json({ success: false, message: 'Error creating user' });
    }
  },

  /**
   * PUT /api/users/:id
   * Update user
   */
  async update(req, res) {
    try {
      const { username, password, role } = req.body;

      if (!username || !role) {
        return res.status(400).json({ success: false, message: 'Username and role are required' });
      }

      let userData = { username, role };
      if (password) {
        const salt = await bcrypt.genSalt(10);
        userData.password = await bcrypt.hash(password, salt);
      }

      const user = await UserModel.update(req.params.id, userData);
      return res.status(200).json({ success: true, message: 'User updated successfully', data: user });
    } catch (error) {
      console.error('Update user error:', error);
      return res.status(500).json({ success: false, message: 'Error updating user' });
    }
  },

  /**
   * DELETE /api/users/:id
   * Delete user
   */
  async delete(req, res) {
    try {
      const deleted = await UserModel.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      return res.status(200).json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
      console.error('Delete user error:', error);
      return res.status(500).json({ success: false, message: 'Error deleting user' });
    }
  }
};

module.exports = UserController;
