import { Router } from "express";
import mongoose from "mongoose";
import auth from "../middleware/auth.js";
import Article from "../models/Article.js";

const router = Router();

router.post("/", auth, async (req, res) => {
  const { title, content, coverImage = "", category } = req.body || {};
  if (![title, content, category].every(value => typeof value === "string" && value.trim())) {
    return res.status(400).json({ message: "Title, content, and category are required." });
  }
  if (typeof coverImage !== "string") {
    return res.status(400).json({ message: "Cover image must be a URL." });
  }
  if (coverImage.trim()) {
    try {
      const imageUrl = new URL(coverImage.trim());
      if (!["http:", "https:"].includes(imageUrl.protocol)) throw new Error("Invalid protocol");
    } catch {
      return res.status(400).json({ message: "Cover image must be a valid HTTP or HTTPS URL." });
    }
  }

  try {
    const article = await Article.create({
      title: title.trim(),
      content: content.trim(),
      coverImage: coverImage.trim(),
      category: category.trim(),
      author: req.user.fullName,
      createdBy: req.user._id
    });
    return res.status(201).json({ article });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    console.error("Could not create article:", error);
    return res.status(500).json({ message: "Could not create article." });
  }
});

router.get("/mine", auth, async (req, res) => {
  try {
    const articles = await Article.find({ createdBy: req.user._id }).sort({ updatedAt: -1 });
    res.json({ articles });
  } catch (error) {
    console.error("Could not load user's articles:", error.message);
    res.status(500).json({ message: "Could not load your articles." });
  }
});

router.put("/:id", auth, async (req, res) => {
  const { title, content, coverImage = "", category } = req.body || {};
  if (![title, content, category].every(value => typeof value === "string" && value.trim())) {
    return res.status(400).json({ message: "Title, content, and category are required." });
  }
  if (typeof coverImage !== "string") {
    return res.status(400).json({ message: "Cover image must be a URL." });
  }
  if (coverImage.trim()) {
    try {
      const imageUrl = new URL(coverImage.trim());
      if (!["http:", "https:"].includes(imageUrl.protocol)) throw new Error("Invalid protocol");
    } catch {
      return res.status(400).json({ message: "Cover image must be a valid HTTP or HTTPS URL." });
    }
  }
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Article not found." });

  try {
    const article = await Article.findOne({ _id: req.params.id, createdBy: req.user._id });
    if (!article) return res.status(404).json({ message: "Article not found or you cannot edit it." });
    Object.assign(article, {
      title: title.trim(),
      content: content.trim(),
      coverImage: coverImage.trim(),
      category: category.trim()
    });
    await article.save();
    res.json({ article });
  } catch (error) {
    if (error.name === "ValidationError") return res.status(400).json({ message: error.message });
    console.error("Could not update article:", error.message);
    res.status(500).json({ message: "Could not update article." });
  }
});

router.delete("/:id", auth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Article not found." });
  try {
    const article = await Article.findOneAndDelete({ _id: req.params.id, createdBy: req.user._id });
    if (!article) return res.status(404).json({ message: "Article not found or you cannot delete it." });
    res.json({ message: "Article deleted." });
  } catch (error) {
    console.error("Could not delete article:", error.message);
    res.status(500).json({ message: "Could not delete article." });
  }
});

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== "All") filter.category = req.query.category;
    if (req.query.search) filter.title = { $regex: req.query.search, $options: "i" };
    const articles = await Article.find(filter).sort({ publishedAt: -1 });
    res.json({ articles });
  } catch {
    res.status(500).json({ message: "Could not load articles." });
  }
});

router.get("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Article not found." });
  const article = await Article.findById(req.params.id);
  if (!article) return res.status(404).json({ message: "Article not found." });
  res.json({ article });
});


router.put("/:id/like", auth, async (req, res) => {
  try {
    const article = await Article.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { likes: req.user._id } },
      { new: true }
    );

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.json({ likes: article.likes });
  } catch (error) {
    res.status(500).json({ message: "Like failed" });
  }
});

router.delete("/:id/like", auth, async (req, res) => {
  try {
    const article = await Article.findByIdAndUpdate(
      req.params.id,
      { $pull: { likes: req.user._id } },
      { new: true }
    );

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.json({ likes: article.likes });
  } catch (error) {
    res.status(500).json({ message: "Unlike failed" });
  }
});


export default router;
