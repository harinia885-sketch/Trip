const express  = require("express");
const router   = express.Router();
const {
  createBooking, getMyBookings, getBooking, cancelBooking, getMyStats,
} = require("../controllers/bookingController");
const { protect } = require("../middleware/auth");
const validate    = require("../middleware/validate");
const { bookingSchema } = require("../utils/validators");

router.use(protect);   // all booking routes require login

router.get("/stats",     getMyStats);
router.get("/",          getMyBookings);
router.post("/",         validate(bookingSchema), createBooking);
router.get("/:id",       getBooking);
router.put("/:id/cancel", cancelBooking);

module.exports = router;