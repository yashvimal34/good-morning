import express from "express";
import User from "../models/User.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, phone, email } = req.body;

    const user = await User.create({ name, phone, email });

    res.status(201).json({
      message: "Good Morning data saved successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
