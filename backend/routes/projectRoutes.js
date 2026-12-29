
const express = require("express");
const router = express.Router();

const {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  assignEmployees,
} = require("../controllers/projectController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.use(protect);

router.get("/", getProjects);
router.post("/", authorizeRoles("admin", "manager"), createProject);
router.put("/:id", authorizeRoles("admin", "manager"), updateProject);
router.delete("/:id", authorizeRoles("admin", "manager"), deleteProject);

router.put(
  "/:id/members",
  authorizeRoles("admin", "manager"),
  assignEmployees
);

module.exports = router;
