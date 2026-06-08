<div align="center">

# 🚗 SwiftWheels Enterprises — Promotion & Marketing Subsystem (PMS)

**A full-stack promotion management platform for vehicle rental and sales operations.**

[![Node](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express)](https://expressjs.com)
[![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql)](https://mysql.com)


---

[Features](#-key-features) • [Tech Stack](#️-tech-stack) • [Quick Start](#-quick-start) • [Architecture](#️-architecture) • [API Docs](#-api-reference) • [Screenshots](#-screenshots) • [Development](#-development)

</div>

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [Tech Stack](#️-tech-stack)
- [Folder Structure](#-folder-structure)
- [Quick Start](#-quick-start)
- [Database Schema](#-database-schema)
- [Entity Relationship Diagram](#-entity-relationship-diagram)
- [Data Flow Diagram](#-data-flow-diagram)
- [API Reference](#-api-reference)
- [Frontend Routes](#-frontend-routes)
- [Authentication & Security](#-authentication--security)
- [Screenshots / Walkthrough](#-screenshots--walkthrough)
- [Default Credentials](#-default-credentials)
- [Development Guide](#-development-guide)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)

---

## 📖 Project Overview

The **Promotion and Marketing Subsystem (PMS)** is an internal enterprise application built for **SwiftWheels Enterprises** — a vehicle rental and sales company. It replaces manual spreadsheets and fragmented workflows with a unified dashboard where staff can:

- 🚙 **Manage vehicle inventory** — track status, pricing, and specs
- 👥 **Maintain a customer database** — with contact info and engagement status
- 📢 **Create & manage promotions** — percentage discounts, flat-rate offers, cashback, bundles, and more
- 🔗 **Assign promotions to vehicles** — with performance tracking
- 📊 **Generate performance reports** — downloadable PDFs and print-friendly views
- 🏠 **Landing page** — professional company-facing welcome site

The system uses **session-based authentication** with role-based access control (admin vs. staff), and everything is built with a modern, responsive UI using React + Bootstrap 5 with a premium indigo theme.

---

## ✨ Key Features

### 🔐 Authentication
| Feature | Status |
|---------|:------:|
| Session-based login/logout | ✅ |
| Password hashing (bcryptjs) | ✅ |
| Role-based access (admin, staff) | ✅ |
| Protected frontend routes | ✅ |
| Auto-setup endpoint for new databases | ✅ |

### 🚙 Vehicle Management
- **CRUD operations** — Add, edit, delete vehicles
- **Search** — by plate number, brand, model, vehicle type
- **Pagination** — server-side with configurable page size
- **Status tracking** — Available, Rented, Maintenance, Sold
- **Registered by** — tracks which user added each vehicle

### 👥 Customer Management
- **CRUD operations** — Add, edit, delete customers
- **Search** — by name, email, phone number
- **Status tracking** — Active, Inactive, Blocked
- **Unique email enforcement**

### 📢 Promotion Management
- **CRUD operations** — Add, edit, delete promotions
- **7 discount types:**
  - `PERCENTAGE` — e.g., 15% off
  - `FLAT_RATE` — e.g., ₱50,000 off
  - `CASHBACK` — e.g., ₱10,000 cashback
  - `AMOUNT` — fixed amount discount
  - `BUY_ONE_GET_ONE` — BOGO deals
  - `BUNDLE` — bundle package discounts
  - `FREE` — free accessories/items
- **Date range management** — start/end dates with automatic active check
- **Status toggle** — Active / Inactive

### 🔗 Promotion-Vehicle Assignments
- **Many-to-many relationship** — link promotions to specific vehicles
- **Performance tracking** — Excellent, Very Good, Good, Average, Poor
- **Dropdown selects** — pick from existing promotions and vehicles
- **CRUD operations** — full create, edit, delete

### 📊 Reports & Analytics
- **Dashboard summary** — real-time counts for vehicles, customers, promotions
- **Promotion Performance Report** — cross-join query showing customer → vehicle → promotion relationships
- **PDF download** — branded PDF with `jspdf` + `jspdf-autotable`
- **Print support** — browser-native print with formatted layout
- **Data refresh** — manual refresh button

### 🏠 Landing Page
- **Hero section** — animated gradient background with floating shapes
- **Features grid** — 6 feature cards with hover animations
- **Stats section** — impact statistics with gradient text
- **Call to action** — sign in / go to dashboard buttons
- **Smart nav** — scroll-aware transparent-to-solid navigation bar
- **Responsive** — mobile-friendly layout
- **Auth-aware** — shows different CTAs for authenticated vs. guest users

### 🎨 UI/UX
- **Indigo (#6366F1) gradient theme** — premium, modern aesthetic
- **Lucid icons** — crisp, consistent SVG icons throughout
- **Responsive sidebar** — collapses to hamburger on mobile
- **Toast notifications** — success/error feedback
- **Modal forms** — clean, centered modals for CRUD operations
- **Smooth animations** — hover effects, transitions, card lift
- **Custom scrollbar** — themed scrollbar styling

---

## 🛠️ Tech Stack

### Frontend (Vite + React)

| Technology | Purpose |
|-----------|---------|
| **React 18** | UI component library |
| **Vite 5** | Fast build tool & dev server with HMR |
| **React Router 6** | Client-side routing with protected routes |
| **Axios** | HTTP client with session cookie support |
| **Bootstrap 5** | CSS framework (grid, components, utilities) |
| **Lucid React** | SVG icon library (uniform, scalable icons) |
| **jsPDF** | Client-side PDF generation |
| **jsPDF-AutoTable** | Table plugin for jsPDF |
| **ES Modules** | Modern `import`/`export` syntax |

### Backend (Node.js + Express)

| Technology | Purpose |
|-----------|---------|
| **Node.js 18+** | JavaScript runtime |
| **Express 4** | Web framework & REST API |
| **MySQL2** | MySQL database driver (promise-based) |
| **express-session** | Session-based authentication |
| **bcryptjs** | Password hashing & comparison |
| **cors** | Cross-Origin Resource Sharing |
| **dotenv** | Environment variable management |
| **nodemon** | Dev auto-restart utility |

### Database

| Technology | Purpose |
|-----------|---------|
| **MySQL 8+** | Relational database |
| **Connection Pool** | Efficient connection management (10 connections) |

---

## 📁 Folder Structure

```
pms/
│
├── backend/                          # Node.js + Express API server
│   ├── config/
│   │   └── db.js                     # MySQL connection pool setup
│   ├── controllers/
│   │   ├── auth.controller.js        # Login, logout, session, setup
│   │   ├── user.controller.js        # User CRUD
│   │   ├── vehicle.controller.js     # Vehicle CRUD + search/pagination
│   │   ├── customer.controller.js    # Customer CRUD + search/pagination
│   │   ├── promotion.controller.js   # Promotion CRUD + search/pagination
│   │   ├── promotionVehicle.controller.js  # Assignment CRUD + pagination
│   │   └── report.controller.js      # Summary + performance report queries
│   ├── database/
│   │   ├── schema.sql                # Full database DDL (5 tables + indexes)
│   │   ├── seed.sql                  # SQL-only seed (deprecated — use seed.js)
│   │   └── seed.js                   # JS seed with bcrypt hashing (RECOMMENDED)
│   ├── middleware/
│   │   └── auth.js                   # Session auth + role-based access middleware
│   ├── models/
│   │   ├── user.model.js             # User DB queries
│   │   ├── vehicle.model.js          # Vehicle DB queries + pagination
│   │   ├── customer.model.js         # Customer DB queries + pagination
│   │   ├── promotion.model.js        # Promotion DB queries + pagination
│   │   └── promotionVehicle.model.js # Assignment DB queries + pagination
│   ├── routes/
│   │   ├── auth.routes.js            # /api/auth/*
│   │   ├── user.routes.js            # /api/users/* (admin only)
│   │   ├── vehicle.routes.js         # /api/vehicles/*
│   │   ├── customer.routes.js        # /api/customers/*
│   │   ├── promotion.routes.js       # /api/promotions/*
│   │   ├── promotionVehicle.routes.js # /api/promotion-vehicles/*
│   │   └── report.routes.js          # /api/reports/* (auth required)
│   ├── .env                          # Environment variables (DB creds, secrets)
│   ├── package.json
│   └── server.js                     # Entry point — Express app bootstrap
│
├── frontend/                         # Vite + React SPA
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js              # Axios instance with base URL + credentials
│   │   ├── components/
│   │   │   ├── Sidebar.jsx           # Navigation sidebar with active states
│   │   │   ├── Navbar.jsx            # Top bar with user dropdown + logout
│   │   │   └── ProtectedRoute.jsx    # Auth guard wrapper component
│   │   ├── context/
│   │   │   └── AuthContext.jsx       # Auth state provider (login, logout, session)
│   │   ├── pages/
│   │   │   ├── Landing.jsx           # Public landing page with hero + features
│   │   │   ├── Login.jsx             # Login form with validation
│   │   │   ├── Dashboard.jsx         # Summary cards + quick actions
│   │   │   ├── Vehicles.jsx          # Vehicle CRUD with search + pagination
│   │   │   ├── Customers.jsx         # Customer CRUD with search + pagination
│   │   │   ├── Promotions.jsx        # Promotion CRUD with search + pagination
│   │   │   ├── PromotionVehicles.jsx  # Assignment CRUD with pagination
│   │   │   └── Reports.jsx           # Performance report + PDF download + print
│   │   ├── App.jsx                   # Root component with routing + layout
│   │   ├── App.css                   # Complete theme (indigo, animations, landing)
│   │   └── main.jsx                  # React entry point
│   ├── index.html                    # HTML shell with meta tags
│   ├── vite.config.js                # Vite config with API proxy
│   └── package.json
│
├── .gitignore                        # Root gitignore (node_modules, .env, OS files)
├── README.md                         # You are here!
```

---

## 🚀 Quick Start

### Prerequisites

| Tool | Version | Check |
|------|---------|-------|
| [Node.js](https://nodejs.org) | ≥ 18 | `node --version` |
| [MySQL](https://mysql.com) | ≥ 8 | `mysql --version` |
| npm | ≥ 9 | `npm --version` |

### Step 1: Clone & Install

```bash
git clone <repository-url>
cd pms

# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ../frontend
npm install
cd ..
```

### Step 2: Create the Database

```bash
# Option A — via MySQL CLI
mysql -u root -p < backend/database/schema.sql

# Option B — via MySQL Workbench or phpMyAdmin
# Open backend/database/schema.sql and execute
```

> **Note:** The schema creates a database named `PMS` and all tables in one file.

### Step 3: Configure Backend Environment

Create `backend/.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=pms

# Session Secret (change this in production!)
SESSION_SECRET=your_random_secret_key_here
```

### Step 4: Seed the Database

```bash
cd backend
node database/seed.js
```

This generates proper bcrypt password hashes and inserts:
- 3 users (`admin`, `staff1`, `staff2` — all with password `admin123`)
- 10 vehicles (Toyota, Honda, Ford, etc.)
- 10 customers (with varied statuses)
- 13 promotions (all discount types)
- 20 promotion-vehicle assignments (with performance ratings)

> ⚠️ **Don't use `seed.sql` directly** — it contains only SQL DDL, not user inserts. Always use `node database/seed.js`.

### Step 5: Start the Backend

```bash
cd backend

# Production mode
npm start

# Development mode (auto-restart on changes)
npm run dev
```

The API will be available at **`http://localhost:5000/api`**.

### Step 6: Start the Frontend

Open a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will be available at **`http://localhost:5173`**.  

> 🚀 **Vite's proxy** automatically forwards `/api/*` requests to `http://localhost:5000`, so no CORS issues in development.

---

## 🗄️ Database Schema

### Entity Overview

| Table | Purpose | Primary Key | Foreign Keys |
|-------|---------|-------------|--------------|
| **Users** | System user accounts | `UserID` (INT, AI) | — |
| **Vehicle** | Vehicle inventory | `Plate_Number` (VARCHAR) | `UserID` → Users |
| **Customer** | Customer records | `CustomerID` (INT, AI) | `UserID` → Users |
| **Promotion** | Marketing promotions | `PromotionID` (INT, AI) | `UserID` → Users |
| **Promotion_Vehicle** | M:N link table | `PromotionVehicleID` (INT, AI) | `PromotionID` → Promotion, `Plate_Number` → Vehicle |

### Users

| Column | Type | Constraints |
|--------|------|-------------|
| `UserID` | `INT` | PK, AUTO_INCREMENT |
| `UserName` | `VARCHAR(50)` | NOT NULL, UNIQUE |
| `Password` | `VARCHAR(255)` | NOT NULL (bcrypt hash) |
| `Role` | `VARCHAR(20)` | NOT NULL, DEFAULT `'staff'` |
| `CreatedAt` | `TIMESTAMP` | DEFAULT CURRENT_TIMESTAMP |

### Vehicle

| Column | Type | Constraints |
|--------|------|-------------|
| `Plate_Number` | `VARCHAR(20)` | PK |
| `Brand` | `VARCHAR(50)` | NOT NULL |
| `Model` | `VARCHAR(50)` | NOT NULL |
| `Year` | `YEAR` | NOT NULL |
| `Vehicle_Type` | `VARCHAR(30)` | NOT NULL |
| `Purchase_Price` | `DECIMAL(12,2)` | NOT NULL |
| `Status` | `VARCHAR(20)` | NOT NULL, DEFAULT `'Available'` |
| `UserID` | `INT` | FK → Users(UserID), ON DELETE CASCADE |
| `CreatedAt` | `TIMESTAMP` | DEFAULT CURRENT_TIMESTAMP |

**Vehicle Statuses:** `Available`, `Rented`, `Maintenance`, `Sold`

### Customer

| Column | Type | Constraints |
|--------|------|-------------|
| `CustomerID` | `INT` | PK, AUTO_INCREMENT |
| `FirstName` | `VARCHAR(50)` | NOT NULL |
| `LastName` | `VARCHAR(50)` | NOT NULL |
| `Email` | `VARCHAR(100)` | NOT NULL, UNIQUE |
| `PhoneNumber` | `VARCHAR(20)` | NOT NULL |
| `CreatedAt` | `TIMESTAMP` | DEFAULT CURRENT_TIMESTAMP |
| `Status` | `VARCHAR(20)` | NOT NULL, DEFAULT `'Active'` |
| `UserID` | `INT` | FK → Users(UserID), ON DELETE CASCADE |

**Customer Statuses:** `Active`, `Inactive`, `Blocked`

### Promotion

| Column | Type | Constraints |
|--------|------|-------------|
| `PromotionID` | `INT` | PK, AUTO_INCREMENT |
| `Title` | `VARCHAR(100)` | NOT NULL |
| `Description` | `TEXT` | NULLABLE |
| `Discount_Type` | `VARCHAR(30)` | NOT NULL |
| `Discount_Value` | `DECIMAL(10,2)` | NOT NULL |
| `Start_Date` | `DATE` | NOT NULL |
| `End_Date` | `DATE` | NOT NULL |
| `Status` | `VARCHAR(20)` | NOT NULL, DEFAULT `'Active'` |
| `UserID` | `INT` | FK → Users(UserID), ON DELETE CASCADE |
| `CreatedAt` | `TIMESTAMP` | DEFAULT CURRENT_TIMESTAMP |

**Discount Types:** `PERCENTAGE`, `FLAT_RATE`, `CASHBACK`, `AMOUNT`, `BUY_ONE_GET_ONE`, `BUNDLE`, `FREE`

### Promotion_Vehicle

| Column | Type | Constraints |
|--------|------|-------------|
| `PromotionVehicleID` | `INT` | PK, AUTO_INCREMENT |
| `PromotionID` | `INT` | FK → Promotion(PromotionID), ON DELETE CASCADE |
| `Plate_Number` | `VARCHAR(20)` | FK → Vehicle(Plate_Number), ON DELETE CASCADE |
| `Performance` | `VARCHAR(20)` | NULLABLE |
| `CreatedAt` | `TIMESTAMP` | DEFAULT CURRENT_TIMESTAMP |

**Performance Ratings:** `Excellent`, `Very Good`, `Good`, `Average`, `Poor`

### Indexes

```sql
CREATE INDEX idx_vehicle_user ON Vehicle(UserID);
CREATE INDEX idx_customer_user ON Customer(UserID);
CREATE INDEX idx_promotion_user ON Promotion(UserID);
CREATE INDEX idx_pv_promotion ON Promotion_Vehicle(PromotionID);
CREATE INDEX idx_pv_vehicle ON Promotion_Vehicle(Plate_Number);
CREATE INDEX idx_promotion_status ON Promotion(Status);
CREATE INDEX idx_customer_status ON Customer(Status);
```

---

## 📊 Entity Relationship Diagram

```
┌─────────────────────────────┐
│           Users             │
│─────────────────────────────│
│ PK: UserID                  │
│ UserName (UNIQUE)           │
│ Password (bcrypt hash)      │
│ Role (admin / staff)        │
│ CreatedAt                   │
└─────────────────────────────┘
         │          1
         ├──────────────────────┬──────────────────────┐
         │                      │                      │
         1                      1                      1
         ▼                      ▼                      ▼
┌────────────────┐  ┌────────────────┐  ┌────────────────────┐
│    Vehicle     │  │   Customer     │  │    Promotion       │
│────────────────│  │────────────────│  │────────────────────│
│ PK: Plate_     │  │ PK: CustomerID │  │ PK: PromotionID    │
│     Number     │  │ FirstName      │  │ Title              │
│ Brand          │  │ LastName       │  │ Description        │
│ Model          │  │ Email (UNIQUE) │  │ Discount_Type      │
│ Year           │  │ PhoneNumber    │  │ Discount_Value     │
│ Vehicle_Type   │  │ Status         │  │ Start_Date         │
│ Purchase_Price │  │ CreatedAt      │  │ End_Date           │
│ Status         │  │ FK: UserID     │  │ Status             │
│ CreatedAt      │  └────────────────┘  │ CreatedAt          │
│ FK: UserID     │                      │ FK: UserID         │
└───────┬────────┘                      └────────┬───────────┘
        │ 1                                      │ 1
        │                                        │
        │    ┌──────────────────────────────┐    │
        │    │     Promotion_Vehicle        │    │
        └────│──────────────────────────────│────┘
            N │ PK: PromotionVehicleID      │ N
              │ FK: PromotionID             │
              │ FK: Plate_Number            │
              │ Performance                 │
              │ CreatedAt                   │
              └──────────────────────────────┘
```

### Cardinality Summary

| Relationship | Type |
|-------------|:----:|
| Users → Vehicle | **1:N** — one user registers many vehicles |
| Users → Customer | **1:N** — one user registers many customers |
| Users → Promotion | **1:N** — one user creates many promotions |
| Vehicle ↔ Promotion | **M:N** — many vehicles linked to many promotions |
| Vehicle → Promotion_Vehicle | **1:N** — one vehicle in many assignments |
| Promotion → Promotion_Vehicle | **1:N** — one promotion in many assignments |

---

## 🔄 Data Flow Diagram (Level 0)

```
                        ┌──────────────────────────────────────────────────────┐
                        │                                                      │
   ┌──────────┐        │    ┌──────────────────────────────────────────┐      │
   │          │────────┼───▶│     PROMOTION & MARKETING SUBSYSTEM     │      │
   │  Admin   │ Login  │    │                                          │      │
   │  Staff   │◀───────┼────│  ┌─────────┐  ┌──────────┐  ┌────────┐ │      │
   │          │ Auth   │    │  │Auth     │  │Dashboard │  │Vehicles│ │      │
   └────┬─────┘        │    │  │Controller│  │Summary   │  │ CRUD   │ │      │
        │              │    │  └─────────┘  └──────────┘  └────────┘ │      │
        │  Manage      │    │  ┌──────────┐  ┌──────────┐  ┌────────┐ │      │
        │  Vehicles /  │    │  │Customers │  │Promotions│  │Reports │ │      │
        │  Customers / │    │  │ CRUD     │  │ CRUD     │  │ Gen    │ │      │
        │  Promotions  │    │  └──────────┘  └──────────┘  └────────┘ │      │
        │              │    │                                          │      │
        │     ┌────────┼────│  ┌────────────────────────────────────┐ │      │
        │     │ PDF    │    │  │      MySQL Database (PMS)          │ │      │
        │     │ Report │    │  │  ┌──────┐ ┌──────┐ ┌──────┐       │ │      │
        └─────┴────────┘    │  │  │Users │ │Vehicle│ │Cust  │       │ │      │
                            │  │  └──────┘ └──────┘ └──────┘       │ │      │
                            │  │  ┌──────┐ ┌─────────────────────┐  │ │      │
                            │  │  │Promo │ │Promotion_Vehicle    │  │ │      │
                            │  │  └──────┘ └─────────────────────┘  │ │      │
                            │  └────────────────────────────────────┘ │      │
                            └──────────────────────────────────────────────────┘
```

---

## 📡 API Reference

### Authentication

All authentication is **session-based**. After a successful login, the server sets a `connect.sid` cookie. All subsequent requests automatically include this cookie.

#### `POST /api/auth/login`
Authenticate user and create a server-side session.

**Request:**
```json
{ "username": "admin", "password": "admin123" }
```
**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "user": { "UserID": 1, "UserName": "admin", "Role": "admin" }
}
```
**Error codes:** `400` (validation), `401` (invalid credentials), `500` (server error)

#### `POST /api/auth/logout`
Destroy the active session and clear the session cookie.

**Response (200):** `{ "success": true, "message": "Logout successful" }`

#### `GET /api/auth/session`
Get the current session user info.

**Response (200):** `{ "success": true, "user": { "UserID": 1, "UserName": "admin", "Role": "admin" } }`
**Response (401):** `{ "success": false, "message": "No active session" }`

#### `POST /api/auth/setup`
**Convenience endpoint.** Creates `admin`, `staff1`, `staff2` (password: `admin123`) if no users exist. Useful when setting up a fresh database.

**Response (201):** `{ "success": true, "message": "Default accounts created successfully. Login with admin / admin123" }`

---

### Protected Endpoints

> All endpoints below require the session cookie. If the session is missing or expired, the API returns `401 Unauthorized`.

#### Vehicles (`/api/vehicles`)

| Method | Endpoint | Description | Query Params |
|--------|----------|-------------|-------------|
| `GET` | `/api/vehicles` | Paginated list | `?search=...&page=1&limit=10` |
| `GET` | `/api/vehicles/all` | Simple list (dropdowns) | — |
| `GET` | `/api/vehicles/:plateNumber` | Single vehicle | — |
| `POST` | `/api/vehicles` | Create vehicle | — |
| `PUT` | `/api/vehicles/:plateNumber` | Update vehicle | — |
| `DELETE` | `/api/vehicles/:plateNumber` | Delete vehicle | — |

**POST/PUT body:**
```json
{
  "plate_number": "NEW-001",
  "brand": "Toyota",
  "model": "Camry",
  "year": 2024,
  "vehicle_type": "Sedan",
  "purchase_price": 1250000,
  "status": "Available"
}
```

#### Customers (`/api/customers`)

| Method | Endpoint | Description | Query Params |
|--------|----------|-------------|-------------|
| `GET` | `/api/customers` | Paginated list | `?search=...&page=1&limit=10` |
| `GET` | `/api/customers/:id` | Single customer | — |
| `POST` | `/api/customers` | Create customer | — |
| `PUT` | `/api/customers/:id` | Update customer | — |
| `DELETE` | `/api/customers/:id` | Delete customer | — |

**POST/PUT body:**
```json
{
  "firstname": "Juan",
  "lastname": "Dela Cruz",
  "email": "juan@email.com",
  "phone": "09171234567",
  "status": "Active"
}
```

#### Promotions (`/api/promotions`)

| Method | Endpoint | Description | Query Params |
|--------|----------|-------------|-------------|
| `GET` | `/api/promotions` | Paginated list | `?search=...&page=1&limit=10` |
| `GET` | `/api/promotions/all` | Simple list (dropdowns) | — |
| `GET` | `/api/promotions/:id` | Single promotion | — |
| `POST` | `/api/promotions` | Create promotion | — |
| `PUT` | `/api/promotions/:id` | Update promotion | — |
| `DELETE` | `/api/promotions/:id` | Delete promotion | — |

**POST/PUT body:**
```json
{
  "title": "New Year Sale",
  "description": "Start the year with amazing deals!",
  "discount_type": "PERCENTAGE",
  "discount_value": 15,
  "start_date": "2024-01-01",
  "end_date": "2024-01-31",
  "status": "Active"
}
```

#### Promotion-Vehicles (`/api/promotion-vehicles`)

| Method | Endpoint | Description | Query Params |
|--------|----------|-------------|-------------|
| `GET` | `/api/promotion-vehicles` | Paginated list | `?page=1&limit=10` |
| `GET` | `/api/promotion-vehicles/:id` | Single assignment | — |
| `POST` | `/api/promotion-vehicles` | Create assignment | — |
| `PUT` | `/api/promotion-vehicles/:id` | Update assignment | — |
| `DELETE` | `/api/promotion-vehicles/:id` | Delete assignment | — |

**POST/PUT body:**
```json
{
  "promotion_id": 1,
  "plate_number": "ABC-1234",
  "performance": "Excellent"
}
```

#### Reports (`/api/reports`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/reports/summary` | Dashboard counts (vehicles, customers, promotions, active) |
| `GET` | `/api/reports/promotion-performance` | Cross-join performance report with 6 columns |

**Summary response:**
```json
{
  "success": true,
  "data": {
    "totalVehicles": 10,
    "totalCustomers": 10,
    "totalPromotions": 13,
    "activePromotions": 5
  }
}
```

**Performance report response:**
```json
{
  "success": true,
  "data": [
    {
      "CustomerName": "Ana Reyes",
      "VehicleBrand": "Mitsubishi",
      "VehicleModel": "Montero",
      "PromotionTitle": "Holiday Price Slash",
      "DiscountValue": "50000.00 Flat",
      "Performance": "Excellent"
    }
    // ... more rows
  ],
  "total": 50
}
```

#### Users (`/api/users`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/users` | List all users |
| `GET` | `/api/users/:id` | Get user by ID |
| `POST` | `/api/users` | Create user |
| `PUT` | `/api/users/:id` | Update user |
| `DELETE` | `/api/users/:id` | Delete user |

#### Health (`/api/health`)

Public endpoint to check API status:
```json
{
  "success": true,
  "message": "PMS API is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**Error Response Format (all endpoints):**
```json
{
  "success": false,
  "message": "Human-readable error description"
}
```

**Pagination Response Format:**
```json
{
  "success": true,
  "data": [ /* items */ ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5
  }
}
```

---

## 🧭 Frontend Routes

| Path | Component | Auth Required | Description |
|------|-----------|:-------------:|-------------|
| `/` | `Landing.jsx` | ❌ | Marketing landing page with hero, features, stats, CTA |
| `/login` | `Login.jsx` | ❌ | Login form with validation |
| `/dashboard` | `Dashboard.jsx` | ✅ | Summary cards & quick actions |
| `/vehicles` | `Vehicles.jsx` | ✅ | Vehicle CRUD with search & pagination |
| `/customers` | `Customers.jsx` | ✅ | Customer CRUD with search & pagination |
| `/promotions` | `Promotions.jsx` | ✅ | Promotion CRUD with search & pagination |
| `/promotion-vehicles` | `PromotionVehicles.jsx` | ✅ | Assignment CRUD with pagination |
| `/reports` | `Reports.jsx` | ✅ | Performance report with PDF download & print |
| `*` | Redirect to `/` | ❌ | Catch-all redirect to landing page |

---

## 🔐 Authentication & Security

### Session Flow
```
┌─────────┐         ┌──────────┐         ┌──────────┐
│ Browser │  POST   │ Backend  │  Query   │  MySQL   │
│         │────────▶│ Express  │────────▶│   DB     │
│         │ /login  │          │ bcrypt   │          │
│         │◀────────│ compare  │◀────────│          │
│         │ cookie  │          │ user row │          │
│         │ set-cookie:       │          │          │
│         │ connect.sid       │          │          │
└─────────┘         └──────────┘         └──────────┘
```

### Security Measures
| Measure | Implementation |
|---------|---------------|
| **Password storage** | bcryptjs with salt rounds = 10 |
| **Session storage** | Server-side (express-session), in-memory |
| **Cookie flags** | `httpOnly: true`, `secure: true` in production |
| **Session expiry** | 24 hours (`maxAge: 24 * 60 * 60 * 1000`) |
| **Role-based access** | `roleMiddleware('admin')` guards admin routes |
| **Input validation** | Username length (3-50 chars), password min 6 chars |
| **SQL injection** | Parameterized queries via mysql2 (no string concatenation) |

> ⚠️ **Production note:** The current session store is in-memory. For production, use a shared store like `connect-redis` or `connect-mysql` so sessions persist across server restarts.

---

## 🖼️ Screenshots / Walkthrough

<details>
<summary><b>🏠 Landing Page</b></summary>

- Animated hero with gradient background and floating shapes
- Scroll-aware navigation bar (transparent → solid)
- 6-card features grid with hover effects
- Statistics section with animated numbers
- Call-to-action buttons (auth-aware)
- Clean footer with branding
</details>

<details>
<summary><b>🔐 Login Page</b></summary>

- Centered card on dark gradient background
- Username & password fields with icons
- Error message display for invalid credentials
- Client-side validation (min-length checks)
- "Back to Home" link to landing page
</details>

<details>
<summary><b>📊 Dashboard</b></summary>

- 4 summary cards (Vehicles, Customers, Promotions, Active Promotions)
- Each card has a colored icon, value, and accent bar
- System overview section with detailed breakdown
- Quick actions panel (Add Vehicle, Add Customer, Create Promotion, View Reports)
- Refresh button to reload data
</details>

<details>
<summary><b>🚙 Vehicles Page</b></summary>

- Full CRUD with modal forms
- Search by plate number, brand, model, or type
- Paginated results (10 per page)
- Status badges (colored)
- Action buttons (Edit, Delete)
- Toast notifications for success/error feedback
</details>

<details>
<summary><b>👥 Customers Page</b></summary>

- Full CRUD with modal forms
- Search by name, email, or phone
- Paginated results
- Status badges (Active/Inactive/Blocked)
- Same action pattern as Vehicles
</details>

<details>
<summary><b>📢 Promotions Page</b></summary>

- Full CRUD with modal forms
- Search by title, description, or discount type
- 7 discount types supported
- Date pickers for start/end dates
- Status toggle (Active/Inactive)
</details>

<details>
<summary><b>🔗 Promotion-Vehicles Page</b></summary>

- Assign promotions to specific vehicles
- Performance rating dropdown
- Dropdowns populated from live data (`/all` endpoints)
- Paginated assignment list
</details>

<details>
<summary><b>📄 Reports Page</b></summary>

- Promotion Performance Report table
- 6 columns: Customer, Vehicle Brand, Vehicle Model, Promotion, Discount, Performance
- **Download PDF** — branded PDF with gradient header, auto-table, page numbers
- **Print Report** — browser-native print
- **Refresh** button
- Summary count card
</details>

---

## 🔐 Default Credentials

| Username | Password | Role |
|----------|----------|:----:|
| `admin` | `admin123` | **admin** (full access) |
| `staff1` | `admin123` | **staff** (limited access) |
| `staff2` | `admin123` | **staff** (limited access) |

<details>
<summary><b>💡 If you just set up a new database</b></summary>

Hit the setup endpoint to create accounts without running the seed script:

```bash
curl -X POST http://localhost:5000/api/auth/setup
```

This creates the 3 default accounts with proper bcrypt hashes.
</details>

---

## 🧑‍💻 Development Guide

### Running Locally

```bash
# Terminal 1: Backend (with auto-reload)
cd backend
npm run dev

# Terminal 2: Frontend (with HMR)
cd frontend
npm run dev
```

| Service | URL | Auto-reload |
|---------|:---:|:-----------:|
| Frontend (Vite) | `http://localhost:5173` | ✅ HMR |
| Backend API | `http://localhost:5000/api` | ✅ nodemon |
| Database | `localhost:3306` | ❌ |

### Vite Proxy Configuration

The `vite.config.js` proxies `/api` requests so the frontend never makes cross-origin calls:

```js
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:5000',
      changeOrigin: true
    }
  }
}
```

This means the frontend's `axios.js` uses a base URL of `/api` — no need to hardcode `localhost:5000`.

### Build for Production

```bash
cd frontend
npm run build     # outputs to frontend/build/
```

To preview the production build:
```bash
npm run preview
```

### Seeding the Database

```bash
# ✓ RECOMMENDED (generates proper bcrypt hashes)
cd backend && node database/seed.js

# ✗ NOT recommended (no user inserts, deprecated)
# mysql -u root -p < backend/database/seed.sql
```

### API Setup Endpoint (Quick-start)

When working on a fresh database, use the setup endpoint instead of the seed script:

```bash
curl -X POST http://localhost:5000/api/auth/setup
```

This creates `admin`, `staff1`, `staff2` with password `admin123` — no need to run the seed script if you only need users.

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5000` | Backend server port |
| `NODE_ENV` | `development` | Environment mode |
| `DB_HOST` | `localhost` | MySQL host |
| `DB_USER` | `root` | MySQL user |
| `DB_PASSWORD` | `''` (empty) | MySQL password |
| `DB_NAME` | `pms` | MySQL database name |
| `SESSION_SECRET` | `pms_default_secret` | Session signing secret |

---

## 🔧 Troubleshooting

### "Failed to fetch" on the frontend

| Cause | Fix |
|-------|-----|
| Backend not running | `cd backend && npm start` |
| Vite not running | `cd frontend && npm run dev` |
| Wrong port | Default is 5173 (frontend) + 5000 (backend) |
| CORS (rare with Vite proxy) | Ensure backend CORS allows `localhost:5173` |

### "Invalid username or password"

| Cause | Fix |
|-------|-----|
| No users in database | Run `node backend/database/seed.js` |
| Wrong credentials | Use `admin` / `admin123` |
| Database not seeded | Hit `POST /api/auth/setup` to create accounts |

### Database connection errors

| Cause | Fix |
|-------|-----|
| MySQL not running | `systemctl start mysql` or start via GUI |
| Wrong credentials | Check `backend/.env` values |
| Database doesn't exist | Run `backend/database/schema.sql` |
| Port conflict | Change `PORT` in `.env` (e.g., `5001`), update Vite proxy target |

### "LIMIT/OFFSET" SQL error

If you see an error about `LIMIT ? OFFSET ?` with string parameters, the model files have been fixed to use `parseInt()` instead of `.toString()`. Restart the backend if you pulled a fresh copy.

### Frontend shows blank page

| Cause | Fix |
|-------|-----|
| Vite dev server not running | `cd frontend && npm run dev` |
| Dependencies not installed | `cd frontend && npm install` |
| Console errors (F12) | Check for missing imports or syntax errors |

### PDF download not working

| Cause | Fix |
|-------|-----|
| `jspdf` not installed | `cd frontend && npm install jspdf jspdf-autotable` |
| Insufficient data | Ensure there are promotion-vehicle assignments in the database |

---

## 📄 License

This project is developed for **SwiftWheels Enterprises**. All rights reserved.

---

<div align="center">

**🚗 SwiftWheels Promotion & Marketing Subsystem (PMS)**

*Built with ❤️ using React, Express, and MySQL*

</div>
