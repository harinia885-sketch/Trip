const express  = require("express");
const router   = express.Router();
const {
  getLiveUpdates, createLiveUpdate, updateLiveUpdate, deleteLiveUpdate,
} = require("../controllers/liveController");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/",        getLiveUpdates);
router.post("/",       protect, adminOnly, createLiveUpdate);
router.put("/:id",     protect, adminOnly, updateLiveUpdate);
router.delete("/:id",  protect, adminOnly, deleteLiveUpdate);

module.exports = router;