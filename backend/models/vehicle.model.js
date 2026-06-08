/**
 * Vehicle Model
 * Handles all database operations for the Vehicle table
 */

const { pool } = require('../config/db');

const VehicleModel = {
  /**
   * Get all vehicles with optional search and pagination
   * @param {Object} options
   * @returns {Promise<Object>}
   */
  async findAll({ search = '', page = 1, limit = 10, userId = null, brand = '', vehicle_type = '', status = '' } = {}) {
    const offset = (page - 1) * limit;
    let query = 'SELECT v.*, u.UserName AS RegisteredBy FROM Vehicle v LEFT JOIN Users u ON v.UserID = u.UserID WHERE 1=1';
    let countQuery = 'SELECT COUNT(*) AS total FROM Vehicle v WHERE 1=1';
    const params = [];
    const countParams = [];

    if (search) {
      query += ' AND (v.Plate_Number LIKE ? OR v.Brand LIKE ? OR v.Model LIKE ? OR v.Vehicle_Type LIKE ?)';
      countQuery += ' AND (v.Plate_Number LIKE ? OR v.Brand LIKE ? OR v.Model LIKE ? OR v.Vehicle_Type LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern, searchPattern);
      countParams.push(searchPattern, searchPattern, searchPattern, searchPattern);
    }

    if (brand) {
      query += ' AND v.Brand = ?';
      countQuery += ' AND v.Brand = ?';
      params.push(brand);
      countParams.push(brand);
    }

    if (vehicle_type) {
      query += ' AND v.Vehicle_Type = ?';
      countQuery += ' AND v.Vehicle_Type = ?';
      params.push(vehicle_type);
      countParams.push(vehicle_type);
    }

    if (status) {
      query += ' AND v.Status = ?';
      countQuery += ' AND v.Status = ?';
      params.push(status);
      countParams.push(status);
    }

    if (userId) {
      query += ' AND v.UserID = ?';
      countQuery += ' AND v.UserID = ?';
      params.push(userId);
      countParams.push(userId);
    }

    query += ' ORDER BY v.Plate_Number DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await pool.query(query, params);
    const [countResult] = await pool.query(countQuery, countParams);

    return {
      vehicles: rows,
      total: countResult[0].total,
      page,
      totalPages: Math.ceil(countResult[0].total / limit)
    };
  },

  /**
   * Find vehicle by plate number
   * @param {string} plateNumber
   * @returns {Promise<Object|null>}
   */
  async findByPlateNumber(plateNumber) {
    const [rows] = await pool.query(
      'SELECT v.*, u.UserName AS RegisteredBy FROM Vehicle v LEFT JOIN Users u ON v.UserID = u.UserID WHERE v.Plate_Number = ?',
      [plateNumber]
    );
    return rows.length > 0 ? rows[0] : null;
  },

  /**
   * Create a new vehicle
   * @param {Object} vehicleData
   * @returns {Promise<Object>}
   */
  async create(vehicleData) {
    const { plate_number, brand, model, year, vehicle_type, purchase_price, status, user_id } = vehicleData;
    await pool.query(
      'INSERT INTO Vehicle (Plate_Number, Brand, Model, Year, Vehicle_Type, Purchase_Price, Status, UserID) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [plate_number, brand, model, year, vehicle_type, purchase_price, status, user_id]
    );
    return { Plate_Number: plate_number, Brand: brand, Model: model };
  },

  /**
   * Update vehicle
   * @param {string} plateNumber
   * @param {Object} vehicleData
   * @returns {Promise<Object>}
   */
  async update(plateNumber, vehicleData) {
    const { brand, model, year, vehicle_type, purchase_price, status } = vehicleData;
    await pool.query(
      'UPDATE Vehicle SET Brand = ?, Model = ?, Year = ?, Vehicle_Type = ?, Purchase_Price = ?, Status = ? WHERE Plate_Number = ?',
      [brand, model, year, vehicle_type, purchase_price, status, plateNumber]
    );
    return { Plate_Number: plateNumber, ...vehicleData };
  },

  /**
   * Delete vehicle
   * @param {string} plateNumber
   * @returns {Promise<boolean>}
   */
  async delete(plateNumber) {
    const [result] = await pool.query('DELETE FROM Vehicle WHERE Plate_Number = ?', [plateNumber]);
    return result.affectedRows > 0;
  },

  /**
   * Get all vehicles (simple list, no pagination)
   * @returns {Promise<Array>}
   */
  async getAllSimple() {
    const [rows] = await pool.query(
      'SELECT Plate_Number, Brand, Model, Year, Vehicle_Type, Status FROM Vehicle ORDER BY Brand ASC'
    );
    return rows;
  }
};

module.exports = VehicleModel;
