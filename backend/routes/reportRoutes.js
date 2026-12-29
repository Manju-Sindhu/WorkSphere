
const express = require("express");
const router = express.Router();

const {
  getReports,
  createReport,
  reviewReport,
} = require("../controllers/reportController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.use(protect);

router.get("/", getReports);
router.post("/", authorizeRoles("employee"), createReport);
router.patch(
  "/:id/review",
  authorizeRoles("admin", "manager"),
  reviewReport
);

module.exports = router;
