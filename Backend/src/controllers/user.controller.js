import httpStatus from "http-status";
import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import crypto from "crypto";

// ================= LOGIN =================
const login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(httpStatus.BAD_REQUEST).json({
      message: "Please provide username and password",
    });
  }

  try {
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(httpStatus.NOT_FOUND).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(httpStatus.UNAUTHORIZED).json({
        message: "Invalid password",
      });
    }

    const token = crypto
      .randomBytes(20)
      .toString("hex");

    user.token = token;

    await user.save();

    return res.status(httpStatus.OK).json({
      message: "Login successful",
      token,
    });
  } catch (e) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      message: `Something went wrong ${e}`,
    });
  }
};

// ================= REGISTER =================
const register = async (req, res) => {
  const { name, username, email, password } =
    req.body;

  if (!name || !username || !email || !password) {
    return res.status(httpStatus.BAD_REQUEST).json({
      message: "Please fill all fields",
    });
  }

  try {
    const existingUser = await User.findOne({
      username,
    });

    if (existingUser) {
      return res.status(httpStatus.CONFLICT).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const newUser = new User({
      name,
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    return res.status(httpStatus.CREATED).json({
      message: "User registered successfully",
    });
  } catch (e) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      message: `Something went wrong ${e}`,
    });
  }
};

// ================= ADD HISTORY =================
const addToHistory = async (req, res) => {
  try {
    const { token, meeting_code } = req.body;

    const user = await User.findOne({ token });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.history.push({
      meetingCode: meeting_code,
    });

    await user.save();

    res.status(200).json({
      message: "History added",
    });
  } catch (e) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// ================= GET HISTORY =================
const getAllActivity = async (req, res) => {
  try {
    const token =
      req.headers.authorization?.split(" ")[1];

    const user = await User.findOne({ token });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user.history);
  } catch (e) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

export {
  login,
  register,
  addToHistory,
  getAllActivity,
};