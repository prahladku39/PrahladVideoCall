import express from "express";

import {
  login,
  register,
  addToHistory,
  getAllActivity,
} from "../controllers/user.controller.js";

const router = express.Router();

router.post("/login", login);

router.post("/register", register);

router.post("/add_to_activity", addToHistory);

router.get("/get_all_activity", getAllActivity);

export default router;