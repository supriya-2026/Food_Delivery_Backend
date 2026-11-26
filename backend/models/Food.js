const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            trim: true,
            default: ""
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        category: {
            type: String,
            trim: true,
            default: "General"
        },
        available: {
            type: Boolean,
            default: true
        },
        images: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Food", foodSchema);
