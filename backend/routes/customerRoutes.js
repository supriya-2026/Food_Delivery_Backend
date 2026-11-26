const express = require("express");
const router = express.Router();
const { registerCustomer, loginCustomer } = require("../controllers/customerController");
const { requireFields } = require("../middleware/validateRequest");

router.post("/register", requireFields(["name", "email", "password"]), registerCustomer);
router.post("/login", requireFields(["email", "password"]), loginCustomer);

module.exports = router;
