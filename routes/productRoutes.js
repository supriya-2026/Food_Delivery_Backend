
const express = require("express");

const router = express.Router();

const {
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
} = require("../controllers/productController");

// CREATE
router.post("/", createProduct);

// READ
router.get("/", getAllProducts);

// FILTER PRODUCTS
router.get("/price", getProductsByPrice);
router.get("/low-stock", getLowStockProducts);
router.get("/category", getProductsByCategory);
router.get("/rating", getProductsByRating);
router.get("/unavailable", getUnavailableProducts);

// LOGICAL OPERATORS
router.get("/and", getProductsByAnd);
router.get("/or", getProductsByOr);

// STOCK UPDATE
router.patch("/:id/stock", updateProductStock);

// UPDATE
router.put("/:id", updateProduct);

// DELETE
router.delete("/:id", deleteProduct);

// GET BY ID (keep this after specific routes)
router.get("/:id", getProductById);

module.exports = router;
