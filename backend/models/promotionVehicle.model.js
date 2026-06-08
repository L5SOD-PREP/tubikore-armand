/**
 * PromotionVehicle Model
 * Handles all database operations for the Promotion_Vehicle table
 * Creates Many-to-Many relationship between Promotion and Vehicle
 */

const { pool } = require('../config/db');

const PromotionVehicleModel = {
  /**
   * Get all promotion-vehicle assignments with details
   * @param {Object} options
   * @returns {Promise<Array>}
   */
  async findAll({ page = 1, limit = 10, performance = '' } = {}) {
    const offset = (page - 1) * limit;

    let whereClause = '';
    const params = [];

    if (performance) {
      whereClause = ' WHERE pv.Performance = ?';
      params.push(performance);
    }

    const countQuery = `SELECT COUNT(*) AS total FROM Promotion_Vehicle pv${whereClause}`;
    params.push(parseInt(limit), parseInt(offset));

    const query = `
      SELECT pv.PromotionVehicleID, pv.PromotionID, pv.Plate_Number,
             p.Title AS PromotionTitle, p.Discount_Type, p.Discount_Value,
             v.Brand, v.Model, v.Year,
             pv.Performance
      FROM Promotion_Vehicle pv
      JOIN Promotion p ON pv.PromotionID = p.PromotionID
      JOIN Vehicle v ON pv.Plate_Number = v.Plate_Number
      ${whereClause}
      ORDER BY pv.PromotionVehicleID DESC
      LIMIT ? OFFSET ?
    `;

    const [rows] = await pool.query(query, params);
    const [countResult] = await pool.query(countQuery, params.slice(0, -2));

    return {
      assignments: rows,
      total: countResult[0].total,
      page,
      totalPages: Math.ceil(countResult[0].total / limit)
    };
  },

  /**
   * Find assignment by ID
   * @param {number} id
   * @returns {Promise<Object|null>}
   */
  async findById(id) {
    const [rows] = await pool.query(
      `SELECT pv.*, p.Title AS PromotionTitle, v.Brand, v.Model
       FROM Promotion_Vehicle pv
       JOIN Promotion p ON pv.PromotionID = p.PromotionID
       JOIN Vehicle v ON pv.Plate_Number = v.Plate_Number
       WHERE pv.PromotionVehicleID = ?`,
      [id]
    );
    return rows.length > 0 ? rows[0] : null;
  },

  /**
   * Create assignment
   * @param {Object} data
   * @returns {Promise<Object>}
   */
  async create(data) {
    const { promotion_id, plate_number, performance } = data;
    const [result] = await pool.query(
      'INSERT INTO Promotion_Vehicle (PromotionID, Plate_Number, Performance) VALUES (?, ?, ?)',
      [promotion_id, plate_number, performance || null]
    );
    return { PromotionVehicleID: result.insertId };
  },

  /**
   * Update assignment
   * @param {number} id
   * @param {Object} data
   * @returns {Promise<Object>}
   */
  async update(id, data) {
    const { promotion_id, plate_number, performance } = data;
    await pool.query(
      'UPDATE Promotion_Vehicle SET PromotionID = ?, Plate_Number = ?, Performance = ? WHERE PromotionVehicleID = ?',
      [promotion_id, plate_number, performance, id]
    );
    return { PromotionVehicleID: id };
  },

  /**
   * Delete assignment
   * @param {number} id
   * @returns {Promise<boolean>}
   */
  async delete(id) {
    const [result] = await pool.query('DELETE FROM Promotion_Vehicle WHERE PromotionVehicleID = ?', [id]);
    return result.affectedRows > 0;
  }
};

module.exports = PromotionVehicleModel;
