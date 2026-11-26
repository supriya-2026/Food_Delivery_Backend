const express = require("express");
const router = express.Router();
const {
    registerAdmin,
    loginAdmin,
    getAllCustomers,
    getAllOrders,
    updateOrderStatus
} = require("../controllers/adminController");
const { protect, authorize } = require("../middleware/auth");
const { requireFields, validateObjectId } = require("../middleware/validateRequest");

// Admin Auth
router.post("/register", requireFields(["name", "email", "password"]), registerAdmin);
router.post("/login", requireFields(["password"]), loginAdmin);

// Admin Protected Routes
router.get("/customers", protect, authorize("admin"), getAllCustomers);
router.get("/orders", protect, authorize("admin"), getAllOrders);
router.patch(
    "/orders/:id/status",
    protect,
    authorize("admin"),
    validateObjectId("id"),
    requireFields(["status"]),
    updateOrderStatus
);

module.exports = router;
