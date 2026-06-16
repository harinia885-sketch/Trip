// controllers/bookingController.js

const createBooking = async (req, res) => {
  res.status(201).json({
    success: true,
    message: "Booking created",
  });
};

const getMyBookings = async (req, res) => {
  res.status(200).json({
    success: true,
    bookings: [],
  });
};

const getBooking = async (req, res) => {
  res.status(200).json({
    success: true,
    bookingId: req.params.id,
  });
};

const cancelBooking = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Booking cancelled",
  });
};

const getMyStats = async (req, res) => {
  res.status(200).json({
    success: true,
    totalBookings: 0,
    completedTrips: 0,
  });
};

module.exports = {
  createBooking,
  getMyBookings,
  getBooking,
  cancelBooking,
  getMyStats,
};