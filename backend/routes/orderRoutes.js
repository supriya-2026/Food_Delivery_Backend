const express = require("express");
const router = express.Router();
const { placeOrder, getMyOrders } = require("../controllers/orderController");
const { protect, authorize } = require("../middleware/auth");
const { requireFields } = require("../middleware/validateRequest");

router.post("/", protect, authorize("customer"), requireFields(["foodItem", "totalPrice"]), placeOrder);
router.get("/my-orders", protect, authorize("customer"), getMyOrders);

module.exports = router;
