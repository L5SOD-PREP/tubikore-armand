/**
 * Report Controller
 * Generates reports using JOIN queries across multiple tables
 */

const { pool } = require('../config/db');

const ReportController = {
  /**
   * GET /api/reports/promotion-performance
   * Generate report showing Customer Name, Vehicle Brand, Vehicle Model,
   * Promotion Title, Discount Value, and Performance
   */
  async getPromotionPerformance(req, res) {
    try {
      const query = `
        SELECT 
          CONCAT(c.FirstName, ' ', c.LastName) AS CustomerName,
          v.Brand AS VehicleBrand,
          v.Model AS VehicleModel,
          p.Title AS PromotionTitle,
          CONCAT(p.Discount_Value, ' ', 
            CASE 
              WHEN p.Discount_Type = 'PERCENTAGE' THEN '%'
              WHEN p.Discount_Type = 'FLAT_RATE' THEN 'Flat'
              WHEN p.Discount_Type = 'CASHBACK' THEN 'Cashback'
              WHEN p.Discount_Type = 'AMOUNT' THEN 'Amount'
              ELSE p.Discount_Type
            END
          ) AS DiscountValue,
          pv.Performance
        FROM Customer c
        CROSS JOIN Vehicle v
        JOIN Promotion_Vehicle pv ON v.Plate_Number = pv.Plate_Number
        JOIN Promotion p ON pv.PromotionID = p.PromotionID
        ORDER BY pv.Performance DESC, CustomerName ASC
      `;

      const [rows] = await pool.query(query);
      return res.status(200).json({
        success: true,
        data: rows,
        total: rows.length
      });
    } catch (error) {
      console.error('Report generation error:', error);
      return res.status(500).json({ success: false, message: 'Error generating report' });
    }
  },

  /**
   * GET /api/reports/summary
   * Get summary counts for dashboard
   */
  async getSummary(req, res) {
    try {
      const [vehicleCount] = await pool.query('SELECT COUNT(*) AS count FROM Vehicle');
      const [customerCount] = await pool.query('SELECT COUNT(*) AS count FROM Customer');
      const [promotionCount] = await pool.query('SELECT COUNT(*) AS count FROM Promotion');
      const [activePromotions] = await pool.query(
        "SELECT COUNT(*) AS count FROM Promotion WHERE Status = 'Active' AND CURDATE() BETWEEN Start_Date AND End_Date"
      );

      return res.status(200).json({
        success: true,
        data: {
          totalVehicles: vehicleCount[0].count,
          totalCustomers: customerCount[0].count,
          totalPromotions: promotionCount[0].count,
          activePromotions: activePromotions[0].count
        }
      });
    } catch (error) {
      console.error('Summary error:', error);
      return res.status(500).json({ success: false, message: 'Error fetching summary' });
    }
  }
};

module.exports = ReportController;
