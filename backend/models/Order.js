const mongoose = require("mongoose");
const { ORDER_STATUS, ORDER_STATUS_VALUES } = require("../constants/orderStatus");

const orderSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Customer",
            required: true
        },
        foodItem: {
            type: String,
            required: true,
            trim: true
        },
        quantity: {
            type: Number,
            required: true,
            min: 1,
            default: 1
        },
        totalPrice: {
            type: Number,
            required: true,
            min: 0
        },
        status: {
            type: String,
            enum: ORDER_STATUS_VALUES,
            default: ORDER_STATUS.PENDING
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Order", orderSchema);
