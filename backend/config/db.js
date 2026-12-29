
const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    dialect: "mysql",
    logging: false,
        dialectOptions: {
      // sirf local MySQL ke liye
      allowPublicKeyRetrieval: process.env.DB_HOST === "localhost",
    },

    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();

    console.log("MySQL Database Connected Successfully!");
  } catch (error) {
    console.error("MySQL Connection Error:", error.message);
    process.exit(1);
  }
};

module.exports = {
  sequelize,
  connectDB,
};
