const Customer = require("../models/Customer");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
const { signToken } = require("../utils/token");

const formatCustomer = (customer) => ({
    id: customer._id,
    name: customer.name,
    email: customer.email,
    address: customer.address
});

// Customer Register
const registerCustomer = asyncHandler(async (req, res) => {
    const { name, email, password, address } = req.body;

    const existing = await Customer.findOne({ email });
    if (existing) {
        throw new AppError("Email already registered", 409);
    }

    const customer = await Customer.create({ name, email, password, address });
    const token = signToken({ id: customer._id, role: "customer" });

    res.status(201).json({
        success: true,
        message: "Customer registered successfully",
        token,
        data: formatCustomer(customer)
    });
});

// Customer Login
const loginCustomer = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const customer = await Customer.findOne({ email });
    if (!customer || customer.password !== password) {
        throw new AppError("Invalid email or password", 401);
    }

    const token = signToken({ id: customer._id, role: "customer" });

    res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        data: formatCustomer(customer)
    });
});

module.exports = {
    registerCustomer,
    loginCustomer
};
