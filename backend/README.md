# Food Delivery Backend

A simple, scalable Node.js + Express + MongoDB backend for a food delivery system with role-based authentication (`admin` and `customer`).

## Folder Structure

```text
Food_Delivery_Backend/
├── config/
│   └── db.js                  # MongoDB connection
├── constants/
│   └── orderStatus.js         # Order delivery status constants
├── controllers/
│   ├── adminController.js     # Admin auth, customer list & order status updates
│   ├── customerController.js  # Customer registration & login
│   ├── foodController.js      # Food/product CRUD
│   └── orderController.js     # Place & view customer orders
├── middleware/
│   ├── auth.js                # protect & authorize(role) middleware
│   ├── errorHandler.js        # 404 notFound & centralized errorHandler
│   └── validateRequest.js     # Reusable requireFields & validateObjectId
├── models/
│   ├── Admin.js               # Admin schema
│   ├── Customer.js            # Customer schema
│   ├── Food.js                # Food/product schema
│   └── Order.js               # Order schema
├── routes/
│   ├── adminRoutes.js         # /api/admin/*
│   ├── customerRoutes.js      # /api/customers/*
│   ├── foodRoutes.js          # /api/foods/*
│   └── orderRoutes.js         # /api/orders/*
├── utils/
│   ├── AppError.js            # Operational HTTP error class
│   ├── asyncHandler.js        # Async controller wrapper
│   └── token.js               # HMAC-SHA256 token sign/verify
├── .env                       # Environment variables (PORT, MONGO_URI)
├── package.json
└── server.js                  # Express app entry point
```

## Setup & Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env`:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```
3. Start the server:
   ```bash
   npm run dev    # development (nodemon)
   # or
   npm start      # production (node)
   ```

## API Endpoints

> Protected routes require `Authorization: Bearer <token>` header.

### Customer
- `POST /api/customers/register` — Register a customer (`name`, `email`, `password`, optional `address`) → returns `token`
- `POST /api/customers/login` — Customer login (`email`, `password`) → returns `token`

### Food / Products
- `GET /api/foods` — List all food items (public)
- `POST /api/foods` — Create food item (**Admin only**)
- `PUT /api/foods/:id` — Update food item (**Admin only**)
- `DELETE /api/foods/:id` — Delete food item (**Admin only**)

### Orders (Customer only)
- `POST /api/orders` — Place a food order (`foodItem`, `totalPrice`, optional `quantity`)
- `GET /api/orders/my-orders` — View logged-in customer's orders

### Admin
- `POST /api/admin/register` — Register an admin (`name`, `email`, `password`) → returns `token`
- `POST /api/admin/login` — Admin login (`email`, `password`) → returns `token`
- `GET /api/admin/customers` — Get all customers (**Admin only**)
- `GET /api/admin/orders` — Get all orders (**Admin only**)
- `PATCH /api/admin/orders/:id/status` — Update order delivery status (`Pending`, `Preparing`, `Out for Delivery`, `Delivered`) (**Admin only**)
