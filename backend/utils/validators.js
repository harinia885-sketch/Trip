const Joi = require("joi");

const registerSchema = Joi.object({
  name:     Joi.string().min(2).max(50).required(),
  email:    Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  phone:    Joi.string().min(10).max(15).optional(),
});

const loginSchema = Joi.object({
  email:    Joi.string().email().required(),
  password: Joi.string().required(),
});

const bookingSchema = Joi.object({
  routeId:       Joi.string().required(),
  journeyDate:   Joi.date().required(),
  passengerCount: Joi.number().min(1).max(10).default(1),
  transportModes: Joi.array().items(Joi.string()).optional(),
  totalFare:     Joi.number().required(),
});

module.exports = { registerSchema, loginSchema, bookingSchema };