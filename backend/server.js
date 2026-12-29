
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const { connectDB } = require("./config/db");

require("./models/associations");

const User = require("./models/User");

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");
const reportRoutes = require("./routes/reportRoutes");

const { protect } = require("./middleware/authMiddleware");
const { authorizeRoles } = require("./middleware/roleMiddleware");
const {
  notFound,
  errorHandler,
} = require("./middleware/errorMiddleware");

const app = express();

// Security
app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Authentication rate limit
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

// Home API
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "WorkSphere Backend API is Running!",
  });
});

// Auth Routes
app.use("/api/auth", authLimiter, authRoutes);

// Admin Routes
app.use("/api/admin", adminRoutes);

// Project Routes
app.use("/api/projects", projectRoutes);

// Task Routes
app.use("/api/tasks", taskRoutes);

// Report Routes
app.use("/api/reports", reportRoutes);

// Current User API
app.get("/api/auth/me", protect, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password_hash"] },
    });

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch profile.",
    });
  }
});

// Role-based Dashboard APIs
app.get(
  "/api/admin/dashboard",
  protect,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome to Admin Dashboard",
    });
  }
);

app.get(
  "/api/manager/dashboard",
  protect,
  authorizeRoles("manager"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome to Manager Dashboard",
    });
  }
);

app.get(
  "/api/employee/dashboard",
  protect,
  authorizeRoles("employee"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome to Employee Dashboard",
    });
  }
);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`WorkSphere server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
