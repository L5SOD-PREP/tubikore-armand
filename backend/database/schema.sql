-- ============================================================
-- PMS - Promotion and Marketing Subsystem
-- Database Schema
-- MySQL Database
-- ============================================================

CREATE DATABASE IF NOT EXISTS PMS;
USE PMS;

-- ============================================================
-- TABLE: Users
-- Description: Stores system user accounts
-- ============================================================
CREATE TABLE Users (
    UserID INT PRIMARY KEY AUTO_INCREMENT,
    UserName VARCHAR(50) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL,
    Role VARCHAR(20) NOT NULL DEFAULT 'staff',
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- TABLE: Vehicle
-- Description: Stores vehicle inventory information
-- ============================================================
CREATE TABLE Vehicle (
    Plate_Number VARCHAR(20) PRIMARY KEY,
    Brand VARCHAR(50) NOT NULL,
    Model VARCHAR(50) NOT NULL,
    Year YEAR NOT NULL,
    Vehicle_Type VARCHAR(30) NOT NULL,
    Purchase_Price DECIMAL(12, 2) NOT NULL,
    Status VARCHAR(20) NOT NULL DEFAULT 'Available',
    UserID INT NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- ============================================================
-- TABLE: Customer
-- Description: Stores customer information
-- ============================================================
CREATE TABLE Customer (
    CustomerID INT PRIMARY KEY AUTO_INCREMENT,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    PhoneNumber VARCHAR(20) NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Status VARCHAR(20) NOT NULL DEFAULT 'Active',
    UserID INT NOT NULL,
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- ============================================================
-- TABLE: Promotion
-- Description: Stores marketing promotions and discounts
-- ============================================================
CREATE TABLE Promotion (
    PromotionID INT PRIMARY KEY AUTO_INCREMENT,
    Title VARCHAR(100) NOT NULL,
    Description TEXT,
    Discount_Type VARCHAR(30) NOT NULL,
    Discount_Value DECIMAL(10, 2) NOT NULL,
    Start_Date DATE NOT NULL,
    End_Date DATE NOT NULL,
    Status VARCHAR(20) NOT NULL DEFAULT 'Active',
    UserID INT NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- ============================================================
-- TABLE: Promotion_Vehicle
-- Description: Many-to-Many relationship between Promotion and Vehicle
-- ============================================================
CREATE TABLE Promotion_Vehicle (
    PromotionVehicleID INT PRIMARY KEY AUTO_INCREMENT,
    PromotionID INT NOT NULL,
    Plate_Number VARCHAR(20) NOT NULL,
    Performance VARCHAR(20) DEFAULT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (PromotionID) REFERENCES Promotion(PromotionID) ON DELETE CASCADE,
    FOREIGN KEY (Plate_Number) REFERENCES Vehicle(Plate_Number) ON DELETE CASCADE
);

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX idx_vehicle_user ON Vehicle(UserID);
CREATE INDEX idx_customer_user ON Customer(UserID);
CREATE INDEX idx_promotion_user ON Promotion(UserID);
CREATE INDEX idx_pv_promotion ON Promotion_Vehicle(PromotionID);
CREATE INDEX idx_pv_vehicle ON Promotion_Vehicle(Plate_Number);
CREATE INDEX idx_promotion_status ON Promotion(Status);
CREATE INDEX idx_customer_status ON Customer(Status);

-