/**
 * Authentication Controller
 * Handles user login, logout, and session management
 */

const bcrypt = require('bcryptjs');
const UserModel = require('../models/user.model');

const AuthController = {
  /**
   * POST /api/auth/login
   * Authenticate user and create session
   */
  async login(req, res) {
    try {
      const { username, password } = req.body;

      // Validate input
      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: 'Username and password are required'
        });
      }

      // Validate field lengths
      if (username.length < 3 || username.length > 50) {
        return res.status(400).json({
          success: false,
          message: 'Username must be between 3 and 50 characters'
        });
      }
      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 6 characters'
        });
      }

      // Find user by username
      const user = await UserModel.findByUsername(username);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid username or password'
        });
      }

      // Compare passwords
      const isMatch = await bcrypt.compare(password, user.Password);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: 'Invalid username or password'
        });
      }

      // Create session
      req.session.user = {
        UserID: user.UserID,
        UserName: user.UserName,
        Role: user.Role
      };

      // Save session
      req.session.save((err) => {
        if (err) {
          console.error('Session save error:', err);
          return res.status(500).json({
            success: false,
            message: 'Error creating session'
          });
        }

        return res.status(200).json({
          success: true,
          message: 'Login successful',
          user: {
            UserID: user.UserID,
            UserName: user.UserName,
            Role: user.Role
          }
        });
      });
    } catch (error) {
      console.error('Login error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  /**
   * POST /api/auth/logout
   * Destroy user session
   */
  async logout(req, res) {
    try {
      req.session.destroy((err) => {
        if (err) {
          console.error('Session destroy error:', err);
          return res.status(500).json({
            success: false,
            message: 'Error logging out'
          });
        }
        res.clearCookie('connect.sid');
        return res.status(200).json({
          success: true,
          message: 'Logout successful'
        });
      });
    } catch (error) {
      console.error('Logout error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  /**
   * GET /api/auth/session
   * Get current session user info
   */
  async getSession(req, res) {
    try {
      if (req.session && req.session.user) {
        return res.status(200).json({
          success: true,
          user: req.session.user
        });
      }
      return res.status(401).json({
        success: false,
        message: 'No active session'
      });
    } catch (error) {
      console.error('Session check error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  /**
   * POST /api/auth/setup
   * Create default admin account if no users exist yet.
   * Convenience endpoint so you don't need to run seed.js manually.
   */
  async setup(req, res) {
    try {
      // Check if any users already exist
      const { pool } = require('../config/db');
      const [rows] = await pool.query('SELECT COUNT(*) AS count FROM Users');
      if (rows[0].count > 0) {
        return res.status(200).json({
          success: true,
          message: 'Users already exist in the database. No setup needed.'
        });
      }

      // Create default admin user with hashed password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);

      await pool.query(
        'INSERT INTO Users (UserName, Password, Role) VALUES ?',
        [[
          ['admin', hashedPassword, 'admin'],
          ['staff1', hashedPassword, 'staff'],
          ['staff2', hashedPassword, 'staff']
        ]]
      );

      return res.status(201).json({
        success: true,
        message: 'Default accounts created successfully. Login with admin / admin123'
      });
    } catch (error) {
      console.error('Setup error:', error);
      return res.status(500).json({ success: false, message: 'Error setting up default accounts' });
    }
  }
};

module.exports = AuthController;
