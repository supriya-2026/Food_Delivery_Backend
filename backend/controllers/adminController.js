const Admin = require("../models/Admin");
const Customer = require("../models/Customer");
const Order = require("../models/Order");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
const { signToken } = require("../utils/token");
const { ORDER_STATUS_VALUES } = require("../constants/orderStatus");

// Admin Register
const registerAdmin = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    const existing = await Admin.findOne({ email });
    if (existing) {
        throw new AppError("Admin email already registered", 409);
    }

    const admin = await Admin.create({ name, email, password });
    const token = signToken({ id: admin._id, role: "admin" });

    res.status(201).json({
        success: true,
        message: "Admin registered successfully",
        token,
        data: { id: admin._id, name: admin.name, email: admin.email }
    });
});

// Admin Login (supports phone or email)
const loginAdmin = asyncHandler(async (req, res) => {
    const { phone, email, password } = req.body;
console.log("Login request received:", { phone, email, password });
    if (!phone && !email) {
        throw new AppError("Phone or email is required", 400);
    }

    const query = {email};
    console.log("Querying admin with:", query);
    const admin = await Admin.findOne(query);
    console.log("Admin found:", admin);
    if (!admin || admin.password !== password) {
        throw new AppError("Invalid credentials", 401);
    }

    const token = signToken({ id: admin._id, role: "admin" });

    res.status(200).json({
        success: true,
        message: "Admin login successful",
        token,
        data: { id: admin._id, name: admin.name, phone: admin.phone, email: admin.email }
    });
});

// Admin: Get All Customers
const getAllCustomers = asyncHandler(async (req, res) => {
    const customers = await Customer.find().select("-password").sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        total: customers.length,
        data: customers
    });
});

// Admin: Get All Orders
const getAllOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find()
        .populate("customer", "name email address")
        .sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        total: orders.length,
        data: orders
    });
});

// Admin: Change Delivery Order Status
const updateOrderStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;

    if (!ORDER_STATUS_VALUES.includes(status)) {
        throw new AppError(
            `Invalid status. Allowed values: ${ORDER_STATUS_VALUES.join(", ")}`,
            400
        );
    }

    const order = await Order.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true, runValidators: true }
    );

    if (!order) {
        throw new AppError("Order not found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Order status updated successfully",
        data: order
    });
});

module.exports = {
    registerAdmin,
    loginAdmin,
    getAllCustomers,
    getAllOrders,
    updateOrderStatus
};
