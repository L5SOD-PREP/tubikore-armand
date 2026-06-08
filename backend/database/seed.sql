-- NOTE: This file contains placeholder password hashes for reference only.
-- To seed data with **working** login credentials, use seed.js instead:
--   cd backend && node database/seed.js
-- The placeholder hashes below will NOT work for authentication.

-- ============================================================
-- PMS - Sample Data
-- ============================================================

USE PMS;

-- ============================================================
-- Sample Vehicles
-- ============================================================
INSERT INTO Vehicle (Plate_Number, Brand, Model, Year, Vehicle_Type, Purchase_Price, Status, UserID) VALUES
('ABC-1234', 'Toyota', 'Camry', 2023, 'Sedan', 1250000.00, 'Available', 1),
('XYZ-5678', 'Honda', 'Civic', 2024, 'Sedan', 1350000.00, 'Available', 1),
('DEF-9012', 'Ford', 'Ranger', 2023, 'Pickup', 1800000.00, 'Rented', 2),
('GHI-3456', 'Mitsubishi', 'Montero', 2024, 'SUV', 2500000.00, 'Available', 2),
('JKL-7890', 'Nissan', 'Navara', 2023, 'Pickup', 1600000.00, 'Rented', 1),
('MNO-1234', 'Toyota', 'Fortuner', 2024, 'SUV', 2800000.00, 'Available', 3),
('PQR-5678', 'Honda', 'BR-V', 2023, 'SUV', 1400000.00, 'Available', 3),
('STU-9012', 'Suzuki', 'Swift', 2024, 'Hatchback', 850000.00, 'Rented', 1),
('VWX-3456', 'Hyundai', 'Tucson', 2023, 'SUV', 1900000.00, 'Available', 2),
('YZA-7890', 'Kia', 'Stonic', 2024, 'Crossover', 1200000.00, 'Available', 3);

-- ============================================================
-- Sample Customers
-- ============================================================
INSERT INTO Customer (FirstName, LastName, Email, PhoneNumber, Status, UserID) VALUES
('Juan', 'Dela Cruz', 'juan.delacruz@email.com', '09171234567', 'Active', 1),
('Maria', 'Santos', 'maria.santos@email.com', '09182345678', 'Active', 1),
('Pedro', 'Gonzales', 'pedro.gonzales@email.com', '09193456789', 'Active', 2),
('Ana', 'Reyes', 'ana.reyes@email.com', '09204567890', 'Inactive', 2),
('Jose', 'Ramirez', 'jose.ramirez@email.com', '09215678901', 'Active', 3),
('Elena', 'Torres', 'elena.torres@email.com', '09226789012', 'Blocked', 3),
('Carlos', 'Mendoza', 'carlos.mendoza@email.com', '09237890123', 'Active', 1),
('Sofia', 'Lopez', 'sofia.lopez@email.com', '09248901234', 'Active', 2),
('Miguel', 'Fernandez', 'miguel.fernandez@email.com', '09259012345', 'Active', 3),
('Isabella', 'Cruz', 'isabella.cruz@email.com', '09260123456', 'Inactive', 1);

-- ============================================================
-- Sample Promotions
-- ============================================================
INSERT INTO Promotion (Title, Description, Discount_Type, Discount_Value, Start_Date, End_Date, Status, UserID) VALUES
('New Year Sale', 'Start the year with amazing vehicle deals!', 'PERCENTAGE', 15.00, '2024-01-01', '2024-01-31', 'Active', 1),
('Holiday Price Slash', 'Special holiday season discounts on selected vehicles', 'FLAT_RATE', 50000.00, '2024-12-01', '2024-12-31', 'Active', 2),
('Weekend Flash Sale', 'Limited time weekend offers', 'PERCENTAGE', 20.00, '2024-06-01', '2024-06-30', 'Active', 1),
('Clearance Discount Offer', 'Clearance sale on older models', 'AMOUNT', 30000.00, '2024-03-01', '2024-03-31', 'Active', 3),
('Seasonal Price Drop', 'End of season price reductions', 'PERCENTAGE', 25.00, '2024-09-01', '2024-09-30', 'Active', 2),
('Summer Special', 'Hot summer deals on SUVs and pickups', 'CASHBACK', 10000.00, '2024-04-01', '2024-08-31', 'Active', 1),
('Buy One Get One', 'Buy one vehicle, get free maintenance package', 'BUY_ONE_GET_ONE', 25000.00, '2024-07-01', '2024-07-31', 'Active', 3),
('Bundle Package Deal', 'Bundle insurance and registration with purchase', 'BUNDLE', 45000.00, '2024-02-01', '2024-02-28', 'Active', 1),
('Loyalty Discount', 'Special discount for returning customers', 'PERCENTAGE', 10.00, '2024-05-01', '2024-05-31', 'Inactive', 2),
('Referral Bonus', 'Refer a friend and both get rewards', 'FLAT_RATE', 20000.00, '2024-01-01', '2024-12-31', 'Active', 1),
('VIP Customer Offer', 'Exclusive deals for VIP customers', 'AMOUNT', 75000.00, '2024-11-01', '2024-11-30', 'Active', 3),
('Free Accessories', 'Free accessories package with every purchase', 'FREE', 15000.00, '2024-08-01', '2024-08-31', 'Active', 2),
('Year End Clearance', 'Massive year-end clearance discounts', 'PERCENTAGE', 30.00, '2024-10-01', '2024-12-31', 'Active', 1);

-- ============================================================
-- Sample Promotion-Vehicle Assignments
-- ============================================================
INSERT INTO Promotion_Vehicle (PromotionID, Plate_Number, Performance) VALUES
(1, 'ABC-1234', 'Excellent'),
(1, 'XYZ-5678', 'Good'),
(2, 'DEF-9012', 'Very Good'),
(2, 'GHI-3456', 'Excellent'),
(3, 'JKL-7890', 'Good'),
(3, 'MNO-1234', 'Very Good'),
(4, 'PQR-5678', 'Average'),
(4, 'STU-9012', 'Good'),
(5, 'VWX-3456', 'Excellent'),
(5, 'YZA-7890', 'Very Good'),
(6, 'ABC-1234', 'Excellent'),
(6, 'GHI-3456', 'Very Good'),
(7, 'MNO-1234', 'Good'),
(8, 'XYZ-5678', 'Excellent'),
(9, 'DEF-9012', 'Average'),
(10, 'JKL-7890', 'Very Good'),
(11, 'PQR-5678', 'Good'),
(12, 'STU-9012', 'Excellent'),
(13, 'VWX-3456', 'Very Good'),
(13, 'YZA-7890', 'Excellent');
