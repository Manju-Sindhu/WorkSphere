
const { Op } = require("sequelize");
const {
  User,
  Project,
  ProjectMember,
  ProgressReport,
} = require("../models/associations");

const getReports = async (req, res) => {
  try {
    const where = {};

    if (req.user.role === "employee") {
      where.employee_id = req.user.id;
    }

    if (req.user.role === "manager") {
      const projects = await Project.findAll({
        where: { manager_id: req.user.id },
        attributes: ["id"],
      });

      where.project_id = {
        [Op.in]: projects.map((p) => p.id),
      };
    }

    const reports = await ProgressReport.findAll({
      where,
      include: [
        {
          model: User,
          as: "employee",
          attributes: ["id", "name", "email"],
        },
        {
          model: Project,
          as: "project",
          attributes: ["id", "name", "manager_id"],
        },
        {
          model: User,
          as: "reviewer",
          attributes: ["id", "name"],
        },
      ],
      order: [["created_at", "DESC"]],
    });

    res.json({ success: true, reports });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch reports.",
    });
  }
};

const createReport = async (req, res) => {
  try {
    const {
      project_id,
      report_date,
      work_done,
      hours_worked,
      blockers,
    } = req.body;

    if (!project_id || !report_date || !work_done) {
      return res.status(400).json({
        success: false,
        message: "Project, date and work details are required.",
      });
    }

    const membership = await ProjectMember.findOne({
      where: {
        project_id,
        employee_id: req.user.id,
      },
    });

    if (!membership) {
      return res.status(403).json({
        success: false,
        message: "You are not assigned to this project.",
      });
    }

    const report = await ProgressReport.create({
      employee_id: req.user.id,
      project_id,
      report_date,
      work_done,
      hours_worked: hours_worked || 0,
      blockers: blockers || null,
      review_status: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Progress report submitted.",
      report,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to submit report.",
    });
  }
};

const reviewReport = async (req, res) => {
  try {
    const { review_status } = req.body;

    if (!["approved", "rejected"].includes(review_status)) {
      return res.status(400).json({
        success: false,
        message: "Review status must be approved or rejected.",
      });
    }

    const report = await ProgressReport.findByPk(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found.",
      });
    }

    if (req.user.role === "manager") {
      const project = await Project.findByPk(report.project_id);

      if (!project || project.manager_id !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "You cannot review this report.",
        });
      }
    }

    await report.update({
      review_status,
      reviewed_by: req.user.id,
    });

    res.json({
      success: true,
      message: "Report reviewed successfully.",
      report,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to review report.",
    });
  }
};

module.exports = {
  getReports,
  createReport,
  reviewReport,
};
