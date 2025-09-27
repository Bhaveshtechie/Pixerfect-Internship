const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const User = require("../models/User");

// POST /api/posts  -> create a post (body must include author ID)
router.post("/", async (req, res) => {
  try {
    const { title, content, author, tags } = req.body;
    if (!title || !content || !author)
      return res
        .status(400)
        .json({ message: "title, content and author required" });

    const user = await User.findById(author);
    if (!user) return res.status(400).json({ message: "Invalid author id" });

    const post = await Post.create({ title, content, author, tags });
    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/posts  -> all posts with pagination and optional tag filter
// Example: /api/posts?page=1&limit=10&tag=javascript
router.get("/", async (req, res) => {
  try {
    let { page = 1, limit = 10, tag } = req.query;
    page = parseInt(page, 10);
    limit = parseInt(limit, 10);

    const filter = {};
    if (tag) filter.tags = tag;

    const total = await Post.countDocuments(filter);
    const posts = await Post.find(filter)
      .populate("author", "name email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();

    res.json({ total, page, limit, posts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/posts/user/:userId  -> posts by a user
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const posts = await Post.find({ author: userId })
      .populate("author", "name email")
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/posts/:id  -> single post by id
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "author",
      "name email"
    );
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/posts/:id  -> update post
router.put("/:id", async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    const updated = await Post.findByIdAndUpdate(
      req.params.id,
      { $set: { title, content, tags } },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Post not found" });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/posts/:id  -> delete post
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Post.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Post not found" });
    res.json({ message: "Post deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
