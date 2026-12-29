
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const ProjectMember = sequelize.define(
  "ProjectMember",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    project_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    employee_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "project_members",
    timestamps: true,
    createdAt: "joined_at",
    updatedAt: false,
    freezeTableName: true,
  }
);

module.exports = ProjectMember;
