
const { Op } = require("sequelize");
const {
  User,
  Project,
  ProjectMember,
  Task,
} = require("../models/associations");

const getTasks = async (req, res) => {
  try {
    const where = {};

    if (req.user.role === "employee") {
      where.assigned_to = req.user.id;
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

    const tasks = await Task.findAll({
      where,
      include: [
        {
          model: User,
          as: "assignee",
          attributes: ["id", "name", "email"],
        },
        {
          model: User,
          as: "assigner",
          attributes: ["id", "name"],
        },
        {
          model: Project,
          as: "project",
          attributes: ["id", "name", "manager_id"],
        },
      ],
      order: [["created_at", "DESC"]],
    });

    res.json({ success: true, tasks });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch tasks.",
    });
  }
};

const createTask = async (req, res) => {
  try {
    const {
      project_id,
      title,
      description,
      assigned_to,
      priority,
      deadline,
    } = req.body;

    if (!project_id || !title || !assigned_to) {
      return res.status(400).json({
        success: false,
        message: "Project, title and employee are required.",
      });
    }

    const project = await Project.findByPk(project_id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    if (
      req.user.role === "manager" &&
      project.manager_id !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "You cannot create tasks for this project.",
      });
    }

    const membership = await ProjectMember.findOne({
      where: {
        project_id,
        employee_id: assigned_to,
      },
    });

    if (!membership) {
      return res.status(400).json({
        success: false,
        message: "Employee is not assigned to this project.",
      });
    }

    const employee = await User.findOne({
      where: {
        id: assigned_to,
        role: "employee",
        status: "active",
      },
    });

    if (!employee) {
      return res.status(400).json({
        success: false,
        message: "Active employee not found.",
      });
    }

    const task = await Task.create({
      project_id,
      title: title.trim(),
      description,
      assigned_to,
      assigned_by: req.user.id,
      priority: priority || "medium",
      deadline: deadline || null,
      status: "todo",
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully.",
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to create task.",
    });
  }
};

const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowed = ["todo", "in_progress", "review", "completed"];

    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task status.",
      });
    }

    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    if (
      req.user.role === "employee" &&
      task.assigned_to !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "You can update only your own tasks.",
      });
    }

    if (req.user.role === "manager") {
      const project = await Project.findByPk(task.project_id);

      if (!project || project.manager_id !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "You cannot update this task.",
        });
      }
    }

    await task.update({ status });

    res.json({
      success: true,
      message: "Task status updated.",
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to update task.",
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    if (req.user.role === "manager") {
      const project = await Project.findByPk(task.project_id);

      if (!project || project.manager_id !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "You cannot delete this task.",
        });
      }
    }

    await task.destroy();

    res.json({
      success: true,
      message: "Task deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to delete task.",
    });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
};
