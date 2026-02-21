# Microservices Architecture Project

A distributed microservices application demonstrating a complete order management system with multiple independent services communicating via HTTP APIs.

## 📋 Project Overview

This project implements a scalable microservices architecture for an e-commerce order management system. Each service is independently deployable and handles a specific business domain.

## 🏗️ Architecture & Services

### 1. **API Gateway** (Port 3000)
   - Entry point for all client requests
   - Routes requests to appropriate microservices
   - Handles CORS and request validation
   - **Endpoints:**
     - `GET /products` - Fetch all products
     - `POST /orders` - Create a new order
     - `GET /orders` - Fetch all orders

### 2. **Product Service** (Port 3002)
   - Manages product catalog
   - Stores product information (id, name, price)
   - **Endpoints:**
     - `GET /products` - Get all products
     - `GET /products/:id` - Get product by ID
     - `POST /products` - Create new product

### 3. **Order Service** (Port 3003)
   - Handles order creation and management
   - Communicates with Inventory Service to reserve stock
   - Triggers notifications via Notification Service
   - **Endpoints:**
     - `POST /orders` - Create order (reserves inventory, sends notification)
     - `GET /orders` - Get all orders
     - `GET /orders/:id` - Get order by ID

### 4. **Inventory Service** (Port 3004)
   - Manages product stock levels
   - Reserves inventory when orders are placed
   - Returns stock availability
   - **Endpoints:**
     - `GET /inventory/:productId` - Check stock for product
     - `POST /inventory/reserve` - Reserve stock for order

### 5. **Notification Service** (Port 3005)
   - Handles order confirmation notifications
   - Logs notification events
   - **Endpoints:**
     - `POST /notify` - Receive and process notifications

## 🔄 Service Communication Flow

```
Client Request
    ↓
API Gateway (3000)
    ↓
    ├→ Product Service (3002) - Get product catalog
    │
    └→ Order Service (3003)
        ├→ Inventory Service (3004) - Reserve stock
        └→ Notification Service (3005) - Send confirmation
```

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ installed
- npm or yarn package manager

### Installation

1. Clone or download the project
2. Navigate to the root directory:
   ```bash
   cd microservices-project
   ```
3. Install dependencies for all services:
   ```bash
   npm install
   ```

## ▶️ Running the Project

### Start All Services (Recommended)
Run all services simultaneously with a single command:
```bash
npm run dev
```

Or for production mode:
```bash
npm start
```

### Start Individual Services
```bash
npm run api-gateway:dev
npm run product-service:dev
npm run order-service:dev
npm run inventory-service:dev
npm run notification-service:dev
```

## 📚 Example API Usage

### 1. Get All Products
```bash
curl http://localhost:3000/products
```

### 2. Create an Order
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"productId": 1, "quantity": 2}'
```

### 3. Get All Orders
```bash
curl http://localhost:3000/orders
```

## 🛠️ Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Communication:** HTTP with Axios
- **Middleware:** CORS support
- **Concurrency:** npm concurrently to run multiple services

## 📁 Project Structure

```
microservices-project/
├── api-gateway/              # API Gateway service
│   ├── server.js
│   ├── package.json
│   └── node_modules/
├── product-service/          # Product catalog service
│   ├── server.js
│   ├── package.json
│   └── node_modules/
├── order-service/            # Order management service
│   ├── server.js
│   ├── package.json
│   └── node_modules/
├── inventory-service/        # Stock management service
│   ├── server.js
│   ├── package.json
│   └── node_modules/
├── notification-service/     # Notification service
│   ├── server.js
│   ├── package.json
│   └── node_modules/
├── package.json              # Root package.json
├── .gitignore               # Git ignore file
└── README.md                # This file
```

## 🔑 Key Features

- ✅ **Independent Services** - Each service operates independently
- ✅ **Service-to-Service Communication** - Synchronous HTTP calls
- ✅ **Order Processing** - Complete order workflow with inventory management
- ✅ **Notifications** - Automatic order confirmation notifications
- ✅ **CORS Enabled** - Cross-origin requests supported
- ✅ **In-Memory Storage** - Quick prototyping (can be replaced with databases)

## 🔮 Future Enhancements

- Add database persistence (MongoDB, PostgreSQL)
- Implement message queues (RabbitMQ, Kafka) for async communication
- Add authentication and authorization
- Implement service discovery
- Add API rate limiting
- Container orchestration with Docker and Kubernetes
- Health checks and monitoring
- Circuit breaker pattern for resilience

## 📝 Notes

- All services use in-memory storage, data is lost when services restart
- Services communicate via hardcoded localhost URLs (suitable for development)
- No error handling for network failures or cascading issues yet
- Consider implementing retry logic and timeouts for production

## 📧 Support

For issues or questions about this project, refer to the service-specific files and the inline code comments.

---

**Created:** February 2026 | **Version:** 1.0.0
