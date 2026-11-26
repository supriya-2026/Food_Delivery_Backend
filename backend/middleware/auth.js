const AppError = require("../utils/AppError");
const { verifyToken } = require("../utils/token");

/**
 * Verifies the Bearer token from the Authorization header and attaches req.user.
 */
const protect = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(new AppError("Authentication required. Please log in.", 401));
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token);

    if (!decoded || !decoded.id || !decoded.role) {
        return next(new AppError("Invalid or expired token", 401));
    }

    req.user = { id: decoded.id, role: decoded.role };
    next();
};

/**
 * Restricts route access to specific roles (e.g., "admin", "customer").
 */
const authorize = (...roles) => (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
        return next(new AppError("Access denied. Insufficient permissions.", 403));
    }
    next();
};

module.exports = { protect, authorize };
