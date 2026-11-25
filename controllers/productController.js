

const Product = require ("../models/Product");

// 1. CREATE PRODUCT
const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 2. GET ALL PRODUCTS
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            success: true,
            total: products.length,
            data: products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. GET PRODUCT BY ID
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            data: product
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 4. PRODUCTS UNDER CERTAIN PRICE ($lt)
const getProductsByPrice = async (req, res) => {
    try {
        const price = Number(req.query.price);

        if (!Number.isFinite(price) || price < 0) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid price"
            });
        }

        const products = await Product.find({
            price: { $lt: price }
        });

        res.status(200).json({
            success: true,
            total: products.length,
            data: products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 5. PRODUCTS WITH LOW STOCK ($lte)
const getLowStockProducts = async (req, res) => {
    try {
        const threshold = Number(req.query.threshold ?? 10);

        if (!Number.isInteger(threshold) || threshold < 0) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid stock threshold"
            });
        }

        const products = await Product.find({
            stockQuantity: { $lte: threshold }
        });

        res.status(200).json({
            success: true,
            total: products.length,
            data: products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 6. PRODUCTS BY CATEGORY ($in)
const getProductsByCategory = async (req, res) => {
    try {
        const categories = req.query.category;

        if (!categories) {
            return res.status(400).json({
                success: false,
                message: "Category is required"
            });
        }

        const categoryList = categories.split(",").map(
            category => category.trim()
        );

        const products = await Product.find({
            category: {
                $in: categoryList
            }
        });

        res.status(200).json({
            success: true,
            total: products.length,
            data: products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 7. PRODUCTS WITH HIGH RATING ($gte)
const getProductsByRating = async (req, res) => {
    try {
        const rating = Number(req.query.rating);

        if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 0 and 5"
            });
        }

        const products = await Product.find({
            rating: { $gte: rating }
        });

        res.status(200).json({
            success: true,
            total: products.length,
            data: products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 8. UNAVAILABLE PRODUCTS ($eq)
const getUnavailableProducts = async (req, res) => {
    try {
        const products = await Product.find({
            availability: { $eq: false }
        });

        res.status(200).json({
            success: true,
            total: products.length,
            data: products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 9. PRODUCTS USING AND OPERATOR
const getProductsByAnd = async (req, res) => {
    try {
        const products = await Product.find({
            $and: [
                { price: { $lt: 300 } },
                { rating: { $gt: 4 } },
                { availability: true }
            ]
        });

        res.status(200).json({
            success: true,
            total: products.length,
            data: products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 10. PRODUCTS USING OR OPERATOR
const getProductsByOr = async (req, res) => {
    try {
        const products = await Product.find({
            $or: [
                { price: { $lt: 100 } },
                { rating: { $gte: 4.5 } }
            ]
        });

        res.status(200).json({
            success: true,
            total: products.length,
            data: products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 11. UPDATE PRODUCT ($set)
const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: product
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 12. INCREASE OR DECREASE STOCK ($inc)
const updateProductStock = async (req, res) => {
    try {
        const quantity = Number(req.body.quantity);

        if (!Number.isInteger(quantity) || quantity === 0) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a non-zero integer"
            });
        }

        const product = await Product.findOneAndUpdate(
            {
                _id: req.params.id,
                stockQuantity: { $gte: quantity < 0 ? Math.abs(quantity) : 0 }
            },
            {
                $inc: { stockQuantity: quantity }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(400).json({
                success: false,
                message: "Product not found or insufficient stock"
            });
        }

        res.status(200).json({
            success: true,
            message: "Stock updated successfully",
            data: product
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 13. DELETE PRODUCT
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    getProductsByPrice,
    getLowStockProducts,
    getProductsByCategory,
    getProductsByRating,
    getUnavailableProducts,
    getProductsByAnd,
    getProductsByOr,
    updateProduct,
    updateProductStock,
    deleteProduct
};
