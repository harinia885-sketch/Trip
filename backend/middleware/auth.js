const jwt  = require("jsonwebtoken");
const User = require("../models/User");
const { error } = require("../utils/apiResponse");

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return error(res, "Not authorized. Token missing.", 401);
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");
    if (!user || !user.isActive) {
      return error(res, "User not found or deactivated.", 401);
    }

    req.user = user;
    next();
  } catch (err) {
    return error(res, "Invalid or expired token.", 401);
  }
};

const adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return error(res, "Admin access required.", 403);
  }
  next();
};

module.exports = { protect, adminOnly };