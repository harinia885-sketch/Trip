const mongoose = require("mongoose");

const liveUpdateSchema = new mongoose.Schema(
  {
    serviceId:   { type: String, required: true },   // "Bus 12648"
    serviceType: { type: String, enum: ["bus", "train", "metro", "road"] },
    icon:        { type: String },
    status: {
      type: String,
      enum: ["On Time", "Delayed", "Crowded", "Rescheduled", "Heavy", "Cancelled"],
    },
    statusColor: { type: String },
    message:     { type: String, required: true },
    delayMins:   { type: Number, default: 0 },
    affectedRoute: { type: String },
    expiresAt:   { type: Date },                     // auto-expire old updates
    isActive:    { type: Boolean, default: true },
  },
  { timestamps: true }
);

// TTL index — auto remove expired updates
liveUpdateSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model("LiveUpdate", liveUpdateSchema);