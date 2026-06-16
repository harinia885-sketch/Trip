const mongoose = require("mongoose");

const stepSchema = new mongoose.Schema({
  mode:        { type: String, required: true },   // auto, train, metro, bus, walk
  icon:        { type: String },
  from:        { type: String },
  to:          { type: String },
  duration:    { type: String },
  distanceKm:  { type: Number },
  fare:        { type: Number },
}, { _id: false });

const routeSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true },   // "Route 1 - Recommended"
    badge:       { type: String },                   // Recommended / Cheapest / Balanced
    badgeColor:  { type: String },
    from: {
      city:    { type: String, required: true },
      lat:     { type: Number },
      lng:     { type: Number },
    },
    to: {
      city:    { type: String, required: true },
      lat:     { type: Number },
      lng:     { type: Number },
    },
    steps:       [stepSchema],
    totalTime:   { type: String },
    totalFare:   { type: Number },
    onTimePct:   { type: Number },                   // 92 = 92%
    delayRisk:   { type: String, enum: ["Low", "Medium", "High"] },
    crowdLevel:  { type: String, enum: ["Low", "Medium", "High"] },
    seatAvail:   { type: Number },                   // percentage
    carbonSaved: { type: Number },                   // kg CO2
    safetyScore: { type: Number },
    tags:        [String],                           // ["Carbon Friendly", "Women Safe"]
    isActive:    { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Route", routeSchema);