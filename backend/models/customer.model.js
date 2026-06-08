/**
 * Customer Model
 * Handles all database operations for the Customer table
 */

const { pool } = require('../config/db');

const CustomerModel = {
  /**
   * Get all customers with optional search and pagination
   * @param {Object} options
   * @returns {Promise<Object>}
   */
  async findAll({ search = '', page = 1, limit = 10, userId = null, status = '' } = {}) {
    const offset = (page - 1) * limit;
    let query = 'SELECT c.*, u.UserName AS RegisteredBy FROM Customer c LEFT JOIN Users u ON c.UserID = u.UserID WHERE 1=1';
    let countQuery = 'SELECT COUNT(*) AS total FROM Customer c WHERE 1=1';
    const params = [];
    const countParams = [];

    if (search) {
      query += ' AND (c.FirstName LIKE ? OR c.LastName LIKE ? OR c.Email LIKE ? OR c.PhoneNumber LIKE ?)';
      countQuery += ' AND (c.FirstName LIKE ? OR c.LastName LIKE ? OR c.Email LIKE ? OR c.PhoneNumber LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern, searchPattern);
      countParams.push(searchPattern, searchPattern, searchPattern, searchPattern);
    }

    if (status) {
      query += ' AND c.Status = ?';
      countQuery += ' AND c.Status = ?';
      params.push(status);
      countParams.push(status);
    }

    if (userId) {
      query += ' AND c.UserID = ?';
      countQuery += ' AND c.UserID = ?';
      params.push(userId);
      countParams.push(userId);
    }

    query += ' ORDER BY c.CustomerID DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await pool.query(query, params);
    const [countResult] = await pool.query(countQuery, countParams);

    return {
      customers: rows,
      total: countResult[0].total,
      page,
      totalPages: Math.ceil(countResult[0].total / limit)
    };
  },

  /**
   * Find customer by ID
   * @param {number} customerId
   * @returns {Promise<Object|null>}
   */
  async findById(customerId) {
    const [rows] = await pool.query(
      'SELECT c.*, u.UserName AS RegisteredBy FROM Customer c LEFT JOIN Users u ON c.UserID = u.UserID WHERE c.CustomerID = ?',
      [customerId]
    );
    return rows.length > 0 ? rows[0] : null;
  },

  /**
   * Create a new customer
   * @param {Object} customerData
   * @returns {Promise<Object>}
   */
  async create(customerData) {
    const { first_name, last_name, email, phone_number, status, user_id } = customerData;
    const [result] = await pool.query(
      'INSERT INTO Customer (FirstName, LastName, Email, PhoneNumber, Status, UserID) VALUES (?, ?, ?, ?, ?, ?)',
      [first_name, last_name, email, phone_number, status, user_id]
    );
    return { CustomerID: result.insertId, FirstName: first_name, LastName: last_name };
  },

  /**
   * Update customer
   * @param {number} customerId
   * @param {Object} customerData
   * @returns {Promise<Object>}
   */
  async update(customerId, customerData) {
    const { first_name, last_name, email, phone_number, status } = customerData;
    await pool.query(
      'UPDATE Customer SET FirstName = ?, LastName = ?, Email = ?, PhoneNumber = ?, Status = ? WHERE CustomerID = ?',
      [first_name, last_name, email, phone_number, status, customerId]
    );
    return { CustomerID: customerId, ...customerData };
  },

  /**
   * Delete customer
   * @param {number} customerId
   * @returns {Promise<boolean>}
   */
  async delete(customerId) {
    const [result] = await pool.query('DELETE FROM Customer WHERE CustomerID = ?', [customerId]);
    return result.affectedRows > 0;
  },

  /**
   * Get customer count by status
   * @returns {Promise<Object>}
   */
  async getStatusCounts() {
    const [rows] = await pool.query(
      'SELECT Status, COUNT(*) AS count FROM Customer GROUP BY Status'
    );
    return rows;
  }
};

module.exports = CustomerModel;
