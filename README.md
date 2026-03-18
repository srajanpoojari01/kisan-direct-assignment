# KisanDirect Supply Chain Management 🚀

## 📌 Overview

This project is a backend system for a supply chain management platform that connects farmers directly with kirana stores. It optimizes order fulfillment based on distance and cost.

---

## 🛠 Tech Stack

* Node.js
* Express.js
* PostgreSQL
* Sequelize ORM
* Postman (API testing)

---

## 📂 Features

### ✅ 1. Farmer Inventory Upload

* Upload inventory using Excel file
* Validates farmer ID, product ID, quantity, and price
* Stores daily inventory with date

---

### ✅ 2. Order Management

* Create orders (`POST /orders`)
* View all orders (`GET /orders`)
* Filter orders by status
* Get order details (`GET /orders/:id`)

---

### ✅ 3. Order Fulfillment (Core Logic)

* Matches farmers based on product availability
* Sorts farmers by distance
* Splits order across multiple farmers
* Supports partial fulfillment
* Updates inventory dynamically

---

### 🎁 4. Bonus Feature — Delivery Cost Optimization

* If farmers are within 10 km, selects based on lowest total cost:
  (price × quantity) + (distance × delivery cost)

---

## 📦 API Endpoints

### 🔹 Inventory

POST /upload/farmer-inventory

### 🔹 Orders

POST /orders
GET /orders
GET /orders/:id

### 🔹 Fulfillment

POST /orders/:id/fulfill

---

## 🧪 Testing

* All APIs tested using Postman
* Includes edge cases:

  * Invalid IDs
  * Negative values
  * Partial fulfillment
  * Duplicate fulfillment prevention

---

## ⚙️ Setup Instructions

```bash
npm install
npm run dev
```

Make sure PostgreSQL is running and database is created.

---

## 📁 Sample Files

* kisan_inventory.xlsx 

---

## 🧠 Key Highlights

* Real-world supply chain logic
* Optimized allocation algorithm
* Clean architecture (MVC + services)
* Edge case handling

---

