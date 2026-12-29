
const express = require("express");
const router = express.Router();

const {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.use(protect);

router.get("/", getTasks);
router.post("/", authorizeRoles("admin", "manager"), createTask);
router.patch("/:id/status", updateTaskStatus);
router.delete("/:id", authorizeRoles("admin", "manager"), deleteTask);

module.exports = router;
