import { Router } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import auth from "../middleware/auth.js";
import createToken from "../utils/createToken.js";

const router = Router();
const publicUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  username: user.username,
  email: user.email,
  createdAt: user.createdAt
});

router.post("/register", async (req, res) => {
  try {
    const { fullName, username, email, password } = req.body;
    if (![fullName, username, email, password].every(v => typeof v === "string" && v.trim())) {
      return res.status(400).json({ message: "Please fill in all fields." });
    }
    if (password.length < 8) return res.status(400).json({ message: "Password must contain at least 8 characters." });
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim().toLowerCase();
    const exists = await User.findOne({ $or: [{ email: normalizedEmail }, { username: normalizedUsername }] });
    if (exists) return res.status(409).json({ message: "Email or username is already registered." });
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({ fullName: fullName.trim(), username: normalizedUsername, email: normalizedEmail, password: hashedPassword });
    res.status(201).json({ token: createToken(user._id), user: publicUser(user) });
  } catch (error) {
    // MongoDB's unique indexes also protect against two simultaneous signups.
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email or username is already registered." });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: "Please check your name, username, and email." });
    }
    console.error("Account registration failed:", error.message);
    res.status(500).json({ message: "Could not create account. Please try again." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { identifier, password } = req.body;
    if (!identifier || !password) return res.status(400).json({ message: "Enter your email/username and password." });
    const value = identifier.trim().toLowerCase();
    const user = await User.findOne({ $or: [{ email: value }, { username: value }] }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Incorrect login details." });
    }
    res.json({ token: createToken(user._id), user: publicUser(user) });
  } catch (error) {
    console.error("Login failed:", error.message);
    res.status(500).json({ message: "Login failed. Please try again." });
  }
});

router.get("/me", auth, (req, res) => res.json({ user: publicUser(req.user) }));

router.put("/profile", auth, async (req, res) => {
  try {
    const { fullName, username } = req.body;
    if (!fullName?.trim() || !username?.trim()) return res.status(400).json({ message: "Name and username are required." });
    const normalizedUsername = username.trim().toLowerCase();
    const duplicate = await User.findOne({ username: normalizedUsername, _id: { $ne: req.user._id } });
    if (duplicate) return res.status(409).json({ message: "That username is already taken." });
    req.user.fullName = fullName.trim();
    req.user.username = normalizedUsername;
    await req.user.save();
    res.json({ user: publicUser(req.user) });
  } catch {
    res.status(500).json({ message: "Could not update profile." });
  }
});

router.put("/change-password", auth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select("+password");
    if (!(await bcrypt.compare(currentPassword || "", user.password))) {
      return res.status(400).json({ message: "Current password is incorrect." });
    }
    if (!newPassword || newPassword.length < 8) return res.status(400).json({ message: "New password must contain at least 8 characters." });
    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();
    res.json({ message: "Password changed successfully." });
  } catch {
    res.status(500).json({ message: "Could not change password." });
  }
});

export default router;
