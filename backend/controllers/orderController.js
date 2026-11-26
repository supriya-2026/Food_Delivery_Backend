const Order = require("../models/Order");
const asyncHandler = require("../utils/asyncHandler");

// Customer: Place Food Order (authenticated customer)
const placeOrder = asyncHandler(async (req, res) => {
    const { foodItem, quantity, totalPrice } = req.body;

    const order = await Order.create({
        customer: req.user.id,
        foodItem,
        quantity,
        totalPrice
    });

    res.status(201).json({
        success: true,
        message: "Order placed successfully",
        data: order
    });
});

// Customer: View Own Orders (authenticated customer)
const getMyOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({ customer: req.user.id }).sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        total: orders.length,
        data: orders
    });
});

module.exports = {
    placeOrder,
    getMyOrders
};
