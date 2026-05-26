const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const validateBlog = require("../middleware/validateBlog");

const {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  likeBlog
} = require("../controllers/blogController");


// CREATE BLOG
router.post(
  "/",
  authMiddleware,
  validateBlog,
  createBlog
);


// GET BLOGS
router.get("/", getBlogs);


// GET SINGLE BLOG
router.get("/:id", getBlogById);


// UPDATE BLOG
router.put("/:id", authMiddleware, updateBlog);


// DELETE BLOG
router.delete("/:id", authMiddleware, deleteBlog);


// LIKE BLOG
router.put("/:id/like", authMiddleware, likeBlog);

module.exports = router;