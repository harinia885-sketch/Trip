const Route  = require("../models/Route");
const { success, error } = require("../utils/apiResponse");

// GET /api/routes?from=Coimbatore&to=Chennai Airport
const searchRoutes = async (req, res, next) => {
  try {
    const { from, to } = req.query;
    if (!from || !to) return error(res, "from and to query params are required.", 400);

    const routes = await Route.find({
      "from.city": { $regex: from, $options: "i" },
      "to.city":   { $regex: to,   $options: "i" },
      isActive:    true,
    }).sort({ totalFare: 1 });

    return success(res, { count: routes.length, routes }, "Routes fetched.");
  } catch (err) {
    next(err);
  }
};

// GET /api/routes/:id
const getRoute = async (req, res, next) => {
  try {
    const route = await Route.findById(req.params.id);
    if (!route) return error(res, "Route not found.", 404);
    return success(res, { route }, "Route fetched.");
  } catch (err) {
    next(err);
  }
};

// GET /api/routes/smart-plan — returns top 3 ranked routes
const getSmartPlan = async (req, res, next) => {
  try {
    const { from, to } = req.query;
    if (!from || !to) return error(res, "from and to query params are required.", 400);

    const routes = await Route.find({
      "from.city": { $regex: from, $options: "i" },
      "to.city":   { $regex: to,   $options: "i" },
      isActive:    true,
    });

    // Sort to pick Recommended (highest safety), Cheapest, Balanced
    const sorted   = [...routes].sort((a, b) => b.safetyScore  - a.safetyScore);
    const cheapest = [...routes].sort((a, b) => a.totalFare     - b.totalFare);
    const balanced = [...routes].sort((a, b) => b.onTimePct     - a.onTimePct);

    const plan = [
      { ...sorted[0]?.toObject(),   badge: "Recommended", badgeColor: "#4f46e5" },
      { ...cheapest[0]?.toObject(), badge: "Cheapest",    badgeColor: "#f59e0b" },
      { ...balanced[0]?.toObject(), badge: "Balanced",    badgeColor: "#8b5cf6" },
    ].filter((r) => r._id);

    return success(res, { plan }, "Smart plan generated.");
  } catch (err) {
    next(err);
  }
};

// POST /api/routes  (admin)
const createRoute = async (req, res, next) => {
  try {
    const route = await Route.create(req.body);
    return success(res, { route }, "Route created.", 201);
  } catch (err) {
    next(err);
  }
};

// PUT /api/routes/:id  (admin)
const updateRoute = async (req, res, next) => {
  try {
    const route = await Route.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!route) return error(res, "Route not found.", 404);
    return success(res, { route }, "Route updated.");
  } catch (err) {
    next(err);
  }
};

// DELETE /api/routes/:id  (admin)
const deleteRoute = async (req, res, next) => {
  try {
    await Route.findByIdAndUpdate(req.params.id, { isActive: false });
    return success(res, {}, "Route deactivated.");
  } catch (err) {
    next(err);
  }
};

module.exports = { searchRoutes, getRoute, getSmartPlan, createRoute, updateRoute, deleteRoute };