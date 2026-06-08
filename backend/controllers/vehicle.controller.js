/**
 * Vehicle Controller
 * Handles CRUD operations and search for vehicles
 */

const VehicleModel = require('../models/vehicle.model');

const VehicleController = {
  /**
   * GET /api/vehicles
   * Get all vehicles with search and pagination
   */
  async getAll(req, res) {
    try {
      const { search = '', page = 1, limit = 10, brand = '', vehicle_type = '', status = '' } = req.query;
      const userId = req.session.user.UserID;

      const result = await VehicleModel.findAll({ search, page: parseInt(page), limit: parseInt(limit), userId, brand, vehicle_type, status });
      return res.status(200).json({ success: true, ...result });
    } catch (error) {
      console.error('Get vehicles error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching vehicles' });
    }
  },

  /**
   * GET /api/vehicles/all
   * Get all vehicles (simple list for dropdowns)
   */
  async getAllSimple(req, res) {
    try {
      const vehicles = await VehicleModel.getAllSimple();
      return res.status(200).json({ success: true, data: vehicles });
    } catch (error) {
      console.error('Get vehicles list error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching vehicles' });
    }
  },

  /**
   * GET /api/vehicles/:plateNumber
   * Get vehicle by plate number
   */
  async getByPlateNumber(req, res) {
    try {
      const vehicle = await VehicleModel.findByPlateNumber(req.params.plateNumber);
      if (!vehicle) {
        return res.status(404).json({ success: false, message: 'Vehicle not found' });
      }
      return res.status(200).json({ success: true, data: vehicle });
    } catch (error) {
      console.error('Get vehicle error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching vehicle' });
    }
  },

  /**
   * POST /api/vehicles
   * Create a new vehicle
   */
  async create(req, res) {
    try {
      const { plate_number, brand, model, year, vehicle_type, purchase_price, status } = req.body;

      // Validation
      if (!plate_number || !brand || !model || !year || !vehicle_type || !purchase_price || !status) {
        return res.status(400).json({ success: false, message: 'All fields are required' });
      }

      // Validate plate number format (e.g., ABC-1234)
      const plateRegex = /^[A-Za-z]{2,4}[-]?\d{1,4}$/;
      if (!plateRegex.test(plate_number.trim())) {
        return res.status(400).json({ success: false, message: 'Invalid plate number format (e.g., ABC-1234)' });
      }

      // Validate year range
      const currentYear = new Date().getFullYear();
      const yearNum = parseInt(year);
      if (yearNum < 1990 || yearNum > currentYear + 1) {
        return res.status(400).json({ success: false, message: `Year must be between 1990 and ${currentYear + 1}` });
      }

      // Validate purchase price
      if (parseFloat(purchase_price) <= 0) {
        return res.status(400).json({ success: false, message: 'Purchase price must be greater than zero' });
      }

      // Validate status
      const validStatuses = ['Available', 'Rented', 'Maintenance', 'Sold'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: 'Invalid status' });
      }

      // Check if plate number already exists
      const existing = await VehicleModel.findByPlateNumber(plate_number);
      if (existing) {
        return res.status(409).json({ success: false, message: 'Vehicle with this plate number already exists' });
      }

      const vehicle = await VehicleModel.create({
        plate_number, brand, model, year, vehicle_type, purchase_price, status,
        user_id: req.session.user.UserID
      });

      return res.status(201).json({ success: true, message: 'Vehicle created successfully', data: vehicle });
    } catch (error) {
      console.error('Create vehicle error:', error);
      return res.status(500).json({ success: false, message: 'Error creating vehicle' });
    }
  },

  /**
   * PUT /api/vehicles/:plateNumber
   * Update vehicle
   */
  async update(req, res) {
    try {
      const { brand, model, year, vehicle_type, purchase_price, status } = req.body;

      if (!brand || !model || !year || !vehicle_type || !purchase_price || !status) {
        return res.status(400).json({ success: false, message: 'All fields are required' });
      }

      // Validate year range
      const currentYear = new Date().getFullYear();
      const yearNum = parseInt(year);
      if (yearNum < 1990 || yearNum > currentYear + 1) {
        return res.status(400).json({ success: false, message: `Year must be between 1990 and ${currentYear + 1}` });
      }

      // Validate purchase price
      if (parseFloat(purchase_price) <= 0) {
        return res.status(400).json({ success: false, message: 'Purchase price must be greater than zero' });
      }

      // Validate status
      const validStatuses = ['Available', 'Rented', 'Maintenance', 'Sold'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: 'Invalid status' });
      }

      const vehicle = await VehicleModel.update(req.params.plateNumber, {
        brand, model, year, vehicle_type, purchase_price, status
      });

      return res.status(200).json({ success: true, message: 'Vehicle updated successfully', data: vehicle });
    } catch (error) {
      console.error('Update vehicle error:', error);
      return res.status(500).json({ success: false, message: 'Error updating vehicle' });
    }
  },

  /**
   * DELETE /api/vehicles/:plateNumber
   * Delete vehicle
   */
  async delete(req, res) {
    try {
      const deleted = await VehicleModel.delete(req.params.plateNumber);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Vehicle not found' });
      }
      return res.status(200).json({ success: true, message: 'Vehicle deleted successfully' });
    } catch (error) {
      console.error('Delete vehicle error:', error);
      return res.status(500).json({ success: false, message: 'Error deleting vehicle' });
    }
  }
};

module.exports = VehicleController;
