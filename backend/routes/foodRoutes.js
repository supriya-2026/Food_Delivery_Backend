const express = require("express");
const router = express.Router();
const {
    createFood,
    getAllFoods,
    getFoodById,
    updateFood,
    deleteFood
} = require("../controllers/foodController");
const { protect, authorize } = require("../middleware/auth");
const { requireFields, validateObjectId } = require("../middleware/validateRequest");

router.get("/", getAllFoods);
router.get("/:id", validateObjectId("id"), getFoodById);
router.post("/", protect, authorize("admin"), requireFields(["name", "price"]), createFood);
router.put("/:id", protect, authorize("admin"), validateObjectId("id"), updateFood);
router.delete("/:id", protect, authorize("admin"), validateObjectId("id"), deleteFood);

module.exports = router;
