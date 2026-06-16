const jwt     = require("jsonwebtoken");
const User    = require("../models/User");
const { success, error } = require("../utils/apiResponse");

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return error(res, "Email already registered.", 400);

    const user  = await User.create({ name, email, password, phone });
    const token = signToken(user._id);

    return success(res, { token, user }, "Registered successfully.", 201);
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user) return error(res, "Invalid email or password.", 401);

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return error(res, "Invalid email or password.", 401);

    const token = signToken(user._id);
    const userObj = user.toJSON();

    return success(res, { token, user: userObj }, "Login successful.");
  } catch (err) {
    next(err);
  }
};

// GET /api/auth/me
const getMe = async (req, res) => {
  return success(res, { user: req.user }, "Profile fetched.");
};

// PUT /api/auth/profile
const updateProfile = async (req, res, next) => {
  try {
    const allowed = ["name", "phone", "avatar", "preferences"];
    const updates = {};
    allowed.forEach((key) => { if (req.body[key] !== undefined) updates[key] = req.body[key]; });

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new:           true,
      runValidators: true,
    });

    return success(res, { user }, "Profile updated.");
  } catch (err) {
    next(err);
  }
};

// PUT /api/auth/change-password
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id).select("+password");
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) return error(res, "Current password is incorrect.", 400);

    user.password = newPassword;
    await user.save();

    return success(res, {}, "Password changed successfully.");
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getMe, updateProfile, changePassword };