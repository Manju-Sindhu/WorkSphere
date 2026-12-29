const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const ProgressReport = sequelize.define(
  "ProgressReport",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employee_id: { type: DataTypes.INTEGER, allowNull: false },
    project_id: { type: DataTypes.INTEGER, allowNull: false },
    completed_work: { type: DataTypes.TEXT, allowNull: false },
    pending_work: DataTypes.TEXT,
    working_hours: { type: DataTypes.DECIMAL(4, 2), allowNull: false },
    report_date: { type: DataTypes.DATEONLY, allowNull: false },
    status: {
      type: DataTypes.ENUM("submitted", "reviewed"),
      allowNull: false,
      defaultValue: "submitted",
    },
    manager_feedback: DataTypes.TEXT,
    reviewed_by: DataTypes.INTEGER,
    reviewed_at: DataTypes.DATE,
  },
  {
    tableName: "progress_reports",
    createdAt: "created_at",
    updatedAt: false,
  }
);

module.exports = ProgressReport;