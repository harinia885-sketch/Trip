const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user:           { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    route:          { type: mongoose.Schema.Types.ObjectId, ref: "Route", required: true },
    bookingRef:     { type: String, unique: true },     // TM-2025-XXXXX
    journeyDate:    { type: Date,   required: true },
    passengerCount: { type: Number, default: 1 },
    transportModes: [String],
    totalFare:      { type: Number, required: true },
    status: {
      type:    String,
      enum:    ["pending", "confirmed", "cancelled", "completed"],
      default: "pending",
    },
    paymentStatus: {
      type:    String,
      enum:    ["unpaid", "paid", "refunded"],
      default: "unpaid",
    },
    qrCode:       { type: String, default: null },
    carbonSaved:  { type: Number, default: 0 },
    rewardPoints: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Auto-generate booking reference
bookingSchema.pre("save", function (next) {
  if (!this.bookingRef) {
    const suffix = Math.random().toString(36).substring(2, 7).toUpperCase();
    this.bookingRef = `TM-${new Date().getFullYear()}-${suffix}`;
  }
  next();
});

module.exports = mongoose.model("Booking", bookingSchema);