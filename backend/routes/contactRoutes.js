import { Router } from "express";
import ContactMessage from "../models/ContactMessage.js";

const router = Router();
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (![name, email, subject, message].every(v => typeof v === "string" && v.trim())) {
      return res.status(400).json({ message: "Please complete every field." });
    }
    await ContactMessage.create({ name, email, subject, message });
    res.status(201).json({ message: "Thank you! Your message has been received." });
  } catch {
    res.status(500).json({ message: "Could not send your message." });
  }
});
export default router;
