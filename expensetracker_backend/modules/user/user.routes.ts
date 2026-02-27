import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import usersModel from "../../models/users.model";

const router = express.Router();

/* SIGNUP */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({ error: "Name is required" });
    }

    const existing = await usersModel.findOne({
      email: String(email).toLowerCase().trim(),
    });

    if (existing) {
      return res.status(400).json({ error: "User already exists" });
    }

    const hashed = await bcrypt.hash(String(password), 10);

    await usersModel.create({
      name: String(name).trim(),
      email: String(email).toLowerCase().trim(),
      password: hashed,
    });

    res.json({ message: "Registered successfully" });
  } catch (e) {
    res
      .status(500)
      .json({ error: "Registration failed", debug: JSON.stringify(e) });
  }
});

/* LOGIN */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user: any = await usersModel.findOne({
      email: String(email).toLowerCase().trim(),
    });

    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const match = await bcrypt.compare(String(password), user.password);

    if (!match) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const accessToken = jwt.sign({ id: user._id }, process.env.secretKey!, {
      expiresIn: "1d",
    });

    res.json({ accessToken, name: user.name });
  } catch (e) {
    res.status(500).json({ error: "Login failed", debug: JSON.stringify(e) });
  }
});

export default router;
