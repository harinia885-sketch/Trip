const LiveUpdate = require("../models/LiveUpdate");
const { success, error } = require("../utils/apiResponse");

// GET /api/live
const getLiveUpdates = async (req, res, next) => {
  try {
    const { type } = req.query;
    const filter = { isActive: true };
    if (type) filter.serviceType = type;

    const updates = await LiveUpdate.find(filter).sort({ createdAt: -1 }).limit(20);
    return success(res, { count: updates.length, updates }, "Live updates fetched.");
  } catch (err) {
    next(err);
  }
};

// POST /api/live  (admin)
const createLiveUpdate = async (req, res, next) => {
  try {
    const update = await LiveUpdate.create(req.body);

    // Emit via socket (injected from server)
    const io = req.app.get("io");
    if (io) io.emit("live_update", update);

    return success(res, { update }, "Live update created.", 201);
  } catch (err) {
    next(err);
  }
};

// PUT /api/live/:id  (admin)
const updateLiveUpdate = async (req, res, next) => {
  try {
    const update = await LiveUpdate.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!update) return error(res, "Update not found.", 404);

    const io = req.app.get("io");
    if (io) io.emit("live_update", update);

    return success(res, { update }, "Live update updated.");
  } catch (err) {
    next(err);
  }
};

// DELETE /api/live/:id  (admin)
const deleteLiveUpdate = async (req, res, next) => {
  try {
    await LiveUpdate.findByIdAndUpdate(req.params.id, { isActive: false });
    return success(res, {}, "Live update removed.");
  } catch (err) {
    next(err);
  }
};

module.exports = { getLiveUpdates, createLiveUpdate, updateLiveUpdate, deleteLiveUpdate };