/**
 * Promotion Model
 * Handles all database operations for the Promotion table
 */

const { pool } = require('../config/db');

const PromotionModel = {
  /**
   * Get all promotions with optional search and pagination
   * @param {Object} options
   * @returns {Promise<Object>}
   */
  async findAll({ search = '', page = 1, limit = 10, userId = null, discount_type = '', promo_status = '' } = {}) {
    const offset = (page - 1) * limit;
    let query = 'SELECT p.*, u.UserName AS CreatedBy FROM Promotion p LEFT JOIN Users u ON p.UserID = u.UserID WHERE 1=1';
    let countQuery = 'SELECT COUNT(*) AS total FROM Promotion p WHERE 1=1';
    const params = [];
    const countParams = [];

    if (search) {
      query += ' AND (p.Title LIKE ? OR p.Description LIKE ? OR p.Discount_Type LIKE ?)';
      countQuery += ' AND (p.Title LIKE ? OR p.Description LIKE ? OR p.Discount_Type LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern);
      countParams.push(searchPattern, searchPattern, searchPattern);
    }

    if (discount_type) {
      query += ' AND p.Discount_Type = ?';
      countQuery += ' AND p.Discount_Type = ?';
      params.push(discount_type);
      countParams.push(discount_type);
    }

    if (promo_status) {
      query += ' AND p.Status = ?';
      countQuery += ' AND p.Status = ?';
      params.push(promo_status);
      countParams.push(promo_status);
    }

    if (userId) {
      query += ' AND p.UserID = ?';
      countQuery += ' AND p.UserID = ?';
      params.push(userId);
      countParams.push(userId);
    }

    query += ' ORDER BY p.PromotionID DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await pool.query(query, params);
    const [countResult] = await pool.query(countQuery, countParams);

    return {
      promotions: rows,
      total: countResult[0].total,
      page,
      totalPages: Math.ceil(countResult[0].total / limit)
    };
  },

  /**
   * Find promotion by ID
   * @param {number} promotionId
   * @returns {Promise<Object|null>}
   */
  async findById(promotionId) {
    const [rows] = await pool.query(
      'SELECT p.*, u.UserName AS CreatedBy FROM Promotion p LEFT JOIN Users u ON p.UserID = u.UserID WHERE p.PromotionID = ?',
      [promotionId]
    );
    return rows.length > 0 ? rows[0] : null;
  },

  /**
   * Create a new promotion
   * @param {Object} promotionData
   * @returns {Promise<Object>}
   */
  async create(promotionData) {
    const { title, description, discount_type, discount_value, start_date, end_date, status, user_id } = promotionData;
    const [result] = await pool.query(
      'INSERT INTO Promotion (Title, Description, Discount_Type, Discount_Value, Start_Date, End_Date, Status, UserID) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, discount_type, discount_value, start_date, end_date, status, user_id]
    );
    return { PromotionID: result.insertId, Title: title };
  },

  /**
   * Update promotion
   * @param {number} promotionId
   * @param {Object} promotionData
   * @returns {Promise<Object>}
   */
  async update(promotionId, promotionData) {
    const { title, description, discount_type, discount_value, start_date, end_date, status } = promotionData;
    await pool.query(
      'UPDATE Promotion SET Title = ?, Description = ?, Discount_Type = ?, Discount_Value = ?, Start_Date = ?, End_Date = ?, Status = ? WHERE PromotionID = ?',
      [title, description, discount_type, discount_value, start_date, end_date, status, promotionId]
    );
    return { PromotionID: promotionId, ...promotionData };
  },

  /**
   * Delete promotion
   * @param {number} promotionId
   * @returns {Promise<boolean>}
   */
  async delete(promotionId) {
    const [result] = await pool.query('DELETE FROM Promotion WHERE PromotionID = ?', [promotionId]);
    return result.affectedRows > 0;
  },

  /**
   * Get active promotions count
   * @returns {Promise<number>}
   */
  async getActiveCount() {
    const [rows] = await pool.query(
      "SELECT COUNT(*) AS count FROM Promotion WHERE Status = 'Active' AND CURDATE() BETWEEN Start_Date AND End_Date"
    );
    return rows[0].count;
  },

  /**
   * Get all promotions (simple list)
   * @returns {Promise<Array>}
   */
  async getAllSimple() {
    const [rows] = await pool.query(
      'SELECT PromotionID, Title, Discount_Type, Discount_Value, Status FROM Promotion ORDER BY Title ASC'
    );
    return rows;
  }
};

module.exports = PromotionModel;
