
const User = require("./User");
const Project = require("./Project");
const ProjectMember = require("./ProjectMember");
const Task = require("./Task");
const ProgressReport = require("./ProgressReport");

Project.belongsTo(User, {
  foreignKey: "manager_id",
  as: "manager",
  constraints: false,
});

Project.belongsTo(User, {
  foreignKey: "created_by",
  as: "creator",
  constraints: false,
});

Project.hasMany(ProjectMember, {
  foreignKey: "project_id",
  as: "members",
  constraints: false,
});

ProjectMember.belongsTo(User, {
  foreignKey: "employee_id",
  as: "employee",
  constraints: false,
});

Project.hasMany(Task, {
  foreignKey: "project_id",
  as: "tasks",
  constraints: false,
});

Task.belongsTo(User, {
  foreignKey: "assigned_to",
  as: "assignee",
  constraints: false,
});

Task.belongsTo(User, {
  foreignKey: "assigned_by",
  as: "assigner",
  constraints: false,
});

Task.belongsTo(Project, {
  foreignKey: "project_id",
  as: "project",
  constraints: false,
});

Project.hasMany(ProgressReport, {
  foreignKey: "project_id",
  as: "progressReports",
  constraints: false,
});

ProgressReport.belongsTo(User, {
  foreignKey: "employee_id",
  as: "employee",
  constraints: false,
});

ProgressReport.belongsTo(User, {
  foreignKey: "reviewed_by",
  as: "reviewer",
  constraints: false,
});

module.exports = {
  User,
  Project,
  ProjectMember,
  Task,
  ProgressReport,
};
