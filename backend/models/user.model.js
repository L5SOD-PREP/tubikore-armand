/**
 * User Model
 * Handles all database operations for the Users table
 */

const { pool } = require('../config/db');

const UserModel = {
  /**
   * Find user by username
   * @param {string} username
   * @returns {Promise<Object|null>}
   */
  async findByUsername(username) {
    const [rows] = await pool.query(
      'SELECT * FROM Users WHERE UserName = ?',
      [username]
    );
    return rows.length > 0 ? rows[0] : null;
  },

  /**
   * Find user by ID
   * @param {number} userId
   * @returns {Promise<Object|null>}
   */
  async findById(userId) {
    const [rows] = await pool.query(
      'SELECT UserID, UserName, Role FROM Users WHERE UserID = ?',
      [userId]
    );
    return rows.length > 0 ? rows[0] : null;
  },

  /**
   * Get all users
   * @returns {Promise<Array>}
   */
  async findAll() {
    const [rows] = await pool.query(
      'SELECT UserID, UserName, Role, CreatedAt FROM Users ORDER BY UserID DESC'
    );
    return rows;
  },

  /**
   * Create a new user
   * @param {Object} userData
   * @returns {Promise<Object>}
   */
  async create(userData) {
    const { username, password, role } = userData;
    const [result] = await pool.query(
      'INSERT INTO Users (UserName, Password, Role) VALUES (?, ?, ?)',
      [username, password, role]
    );
    return { UserID: result.insertId, UserName: username, Role: role };
  },

  /**
   * Update user
   * @param {number} userId
   * @param {Object} userData
   * @returns {Promise<Object>}
   */
  async update(userId, userData) {
    const { username, password, role } = userData;
    let query = 'UPDATE Users SET UserName = ?, Role = ?';
    const params = [username, role];

    if (password) {
      query += ', Password = ?';
      params.push(password);
    }

    query += ' WHERE UserID = ?';
    params.push(userId);

    await pool.query(query, params);
    return { UserID: userId, UserName: username, Role: role };
  },

  /**
   * Delete user
   * @param {number} userId
   * @returns {Promise<boolean>}
   */
  async delete(userId) {
    const [result] = await pool.query('DELETE FROM Users WHERE UserID = ?', [userId]);
    return result.affectedRows > 0;
  }
};

module.exports = UserModel;
