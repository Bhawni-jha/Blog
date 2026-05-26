const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addComment
} = require("../controllers/commentController");

router.post(
  "/:blogId",
  authMiddleware,
  addComment
);

module.exports = router;