
const { Op } = require("sequelize");
const {
  User,
  Project,
  ProjectMember,
  Task,
} = require("../models/associations");

const getProjects = async (req, res) => {
  try {
    let where = {};

    if (req.user.role === "manager") {
      where.manager_id = req.user.id;
    }

    if (req.user.role === "employee") {
      const memberships = await ProjectMember.findAll({
        where: { employee_id: req.user.id },
        attributes: ["project_id"],
      });

      where.id = {
        [Op.in]: memberships.map((item) => item.project_id),
      };
    }

    const projects = await Project.findAll({
      where,
      include: [
        {
          model: User,
          as: "manager",
          attributes: ["id", "name", "email"],
        },
        {
          model: ProjectMember,
          as: "members",
          include: [{
            model: User,
            as: "employee",
            attributes: ["id", "name", "email"],
          }],
        },
        {
          model: Task,
          as: "tasks",
          attributes: ["id", "title", "status", "priority"],
        },
      ],
      order: [["created_at", "DESC"]],
    });

    return res.json({ success: true, projects });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch projects.",
    });
  }
};

const createProject = async (req, res) => {
  try {
    const {
      name,
      description,
      manager_id,
      deadline,
      employee_ids = [],
    } = req.body;

    if (!name || !manager_id) {
      return res.status(400).json({
        success: false,
        message: "Project name and manager are required.",
      });
    }

    if (!Array.isArray(employee_ids)) {
      return res.status(400).json({
        success: false,
        message: "Employee IDs must be an array.",
      });
    }

    const manager = await User.findOne({
      where: { id: manager_id, role: "manager", status: "active" },
    });

    if (!manager) {
      return res.status(400).json({
        success: false,
        message: "Active manager not found.",
      });
    }

    if (req.user.role === "manager" && Number(manager_id) !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Managers can create projects only for themselves.",
      });
    }

    const uniqueIds = [...new Set(employee_ids.map(Number))];

    const employees = uniqueIds.length
      ? await User.findAll({
          where: {
            id: { [Op.in]: uniqueIds },
            role: "employee",
            status: "active",
          },
        })
      : [];

    if (employees.length !== uniqueIds.length) {
      return res.status(400).json({
        success: false,
        message: "One or more employees are invalid.",
      });
    }

    const project = await Project.create({
      name: name.trim(),
      description,
      manager_id: manager.id,
      created_by: req.user.id,
      deadline: deadline || null,
      status: "planned",
      progress: 0,
    });

    if (uniqueIds.length) {
      await ProjectMember.bulkCreate(
        uniqueIds.map((employeeId) => ({
          project_id: project.id,
          employee_id: employeeId,
        }))
      );
    }

    return res.status(201).json({
      success: true,
      message: "Project created successfully.",
      project,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to create project.",
    });
  }
};

const updateProject = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);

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
        message: "You cannot update this project.",
      });
    }

    const allowed = ["name", "description", "deadline", "status"];
    const updates = {};

    allowed.forEach((key) => {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    });

    await project.update(updates);

    return res.json({
      success: true,
      message: "Project updated.",
      project,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to update project.",
    });
  }
};

const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);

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
        message: "You cannot delete this project.",
      });
    }

    await project.destroy();

    return res.json({
      success: true,
      message: "Project deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to delete project.",
    });
  }
};

const assignEmployees = async (req, res) => {
  try {
    const { employee_ids } = req.body;

    if (!Array.isArray(employee_ids)) {
      return res.status(400).json({
        success: false,
        message: "employee_ids must be an array.",
      });
    }

    const project = await Project.findByPk(req.params.id);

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
        message: "You cannot assign employees to this project.",
      });
    }

    const ids = [...new Set(employee_ids.map(Number))];

    const employees = ids.length
      ? await User.findAll({
          where: {
            id: { [Op.in]: ids },
            role: "employee",
            status: "active",
          },
        })
      : [];

    if (employees.length !== ids.length) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee selection.",
      });
    }

    await ProjectMember.destroy({
      where: { project_id: project.id },
    });

    if (ids.length) {
      await ProjectMember.bulkCreate(
        ids.map((employeeId) => ({
          project_id: project.id,
          employee_id: employeeId,
        }))
      );
    }

    return res.json({
      success: true,
      message: "Project team updated.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to assign employees.",
    });
  }
};

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  assignEmployees,
};
