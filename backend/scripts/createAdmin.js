
require("dotenv").config();

const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { connectDB, sequelize } = require("../config/db");

const createAdmin = async () => {
  try {
    await connectDB();

    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password || password.length < 12) {
      throw new Error(
        "Set ADMIN_NAME, ADMIN_EMAIL and a password of at least 12 characters in .env"
      );
    }

    const existingAdmin = await User.findOne({
      where: { role: "admin" },
    });

    if (existingAdmin) {
      throw new Error("An Admin account already exists.");
    }

    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      throw new Error("This email is already registered.");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const admin = await User.create({
      name,
      email,
      password_hash: passwordHash,
      role: "admin",
      status: "active",
    });

    console.log("Initial Admin created successfully!");
    console.log("Admin Email:", admin.email);

  } catch (error) {
    console.error("Admin Creation Error:", error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
};

createAdmin();
