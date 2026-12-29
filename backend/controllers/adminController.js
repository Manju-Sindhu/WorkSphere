
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// Create Manager or Employee
const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    if (!["manager", "employee"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Role must be manager or employee.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password_hash: passwordHash,
      role,
      status: "active",
    });

    return res.status(201).json({
      success: true,
      message: `${role} created successfully.`,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    });

  } catch (error) {
    console.error("Create User Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while creating user.",
    });
  }
};

// Get all users with pagination
const getUsers = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10)
    );

    const offset = (page - 1) * limit;

    const { count, rows } = await User.findAndCountAll({
      attributes: ["id", "name", "email", "role", "status", "created_at"],
      order: [["id", "DESC"]],
      limit,
      offset,
    });

    return res.status(200).json({
      success: true,
      totalUsers: count,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      users: rows,
    });

  } catch (error) {
    console.error("Get Users Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching users.",
    });
  }
};

module.exports = {
  createUser,
  getUsers,
};
