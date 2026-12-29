
const express = require("express");
const router = express.Router();

const {
  createUser,
  getUsers,
} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// All routes require Admin authentication
router.use(protect);
router.use(authorizeRoles("admin"));

// Create Manager or Employee
router.post("/users", createUser);

// Get all users
router.get("/users", getUsers);

module.exports = router;
