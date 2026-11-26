const mongoose = require("mongoose");

/**
 * Middleware factory to validate that required fields exist in req.body.
 * @param {string[]} fields - List of required body field names.
 */
const requireFields = (fields) => (req, res, next) => {
    const missing = fields.filter(
        (field) => req.body[field] === undefined || req.body[field] === ""
    );

    if (missing.length > 0) {
        return res.status(400).json({
            success: false,
            message: `Missing required fields: ${missing.join(", ")}`
        });
    }

    next();
};

/**
 * Middleware factory to validate a MongoDB ObjectId route parameter.
 * @param {string} paramName - Name of the route parameter (default: "id").
 */
const validateObjectId = (paramName = "id") => (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params[paramName])) {
        return res.status(400).json({
            success: false,
            message: `Invalid ${paramName}`
        });
    }

    next();
};

module.exports = {
    requireFields,
    validateObjectId
};
