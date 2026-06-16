const mongoose = require("mongoose");
const bcrypt   = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type:     String,
      required: true,
      trim:     true,
    },
    email: {
      type:      String,
      required:  true,
      unique:    true,
      lowercase: true,
      trim:      true,
    },
    password: {
      type:     String,
      required: true,
      select:   false,          // never return password in queries
    },
    phone: {
      type:    String,
      default: null,
    },
    avatar: {
      type:    String,
      default: null,
    },
    role: {
      type:    String,
      enum:    ["user", "admin"],
      default: "user",
    },
    preferences: {
      darkMode:        { type: Boolean, default: true  },
      notifications:   { type: Boolean, default: true  },
      womenSafetyMode: { type: Boolean, default: false },
      language:        { type: String,  default: "en"  },
    },
    carbonSaved:    { type: Number, default: 0 },
    totalJourneys:  { type: Number, default: 0 },
    rewardPoints:   { type: Number, default: 0 },
    isActive:       { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model("User", userSchema);