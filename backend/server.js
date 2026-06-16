require("dotenv").config();
console.log(process.env);
const express    = require("express");
const http       = require("http");
const { Server } = require("socket.io");
const cors       = require("cors");
const helmet     = require("helmet");
const morgan     = require("morgan");
const rateLimit  = require("express-rate-limit");

const connectDB      = require("./config/db");
const errorHandler   = require("./middleware/errorHandler");
const initSocket     = require("./socket/liveSocket");

const authRoutes     = require("./routes/authRoutes");
const routeRoutes    = require("./routes/routeRoutes");

const bookingRoutes  = require("./routes/bookingRoutes");
const liveRoutes     = require("./routes/liveRoutes");
connectDB();


// ── App + HTTP Server ────────────────────────────────────────────
const app    = express();
const server = http.createServer(app);

// ── Socket.io ────────────────────────────────────────────────────
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});
initSocket(io);
app.set("io", io);   // make io accessible in controllers

// ── Global Middleware ─────────────────────────────────────────────
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(morgan(process.env.NODE_ENV === "development" ? "dev" : "combined"));
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,   // 15 minutes
  max:      100,
  message:  { success: false, message: "Too many requests. Please try again later." },
});
app.use("/api", limiter);

// ── Routes ────────────────────────────────────────────────────────
app.use("/api/auth",     authRoutes);
app.use("/api/routes",   routeRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/live",     liveRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ success: true, message: "TripMate API is running 🚀", env: process.env.NODE_ENV });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` });
});

// ── Error Handler ─────────────────────────────────────────────────
app.use(errorHandler);

// ── Start Server ──────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 TripMate server running on http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
});