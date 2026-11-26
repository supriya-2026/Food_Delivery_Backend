const Food = require("../models/Food");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

// Admin: Create Food
const createFood = asyncHandler(async (req, res) => {
    const food = await Food.create(req.body);

    res.status(201).json({
        success: true,
        message: "Food item created successfully",
        data: food
    });
});

// Public: Get All Foods
const getAllFoods = asyncHandler(async (req, res) => {
    const foods = await Food.find().sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        total: foods.length,
        data: foods
    });
});

// Public: Get Single Food by ID
const getFoodById = asyncHandler(async (req, res) => {
    const food = await Food.findById(req.params.id);

    if (!food) {
        throw new AppError("Food item not found", 404);
    }

    res.status(200).json({
        success: true,
        data: food
    });
});

// Admin: Update Food
const updateFood = asyncHandler(async (req, res) => {
    const food = await Food.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );

    if (!food) {
        throw new AppError("Food item not found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Food item updated successfully",
        data: food
    });
});

// Admin: Delete Food
const deleteFood = asyncHandler(async (req, res) => {
    const food = await Food.findByIdAndDelete(req.params.id);

    if (!food) {
        throw new AppError("Food item not found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Food item deleted successfully"
    });
});

module.exports = {
    createFood,
    getAllFoods,
    getFoodById,
    updateFood,
    deleteFood
};
