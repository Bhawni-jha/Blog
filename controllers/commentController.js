const Comment = require("../models/Comment");


// ADD COMMENT
const addComment = async (req, res, next) => {
  try {
    const comment = await Comment.create({
      text: req.body.text,
      blog: req.params.blogId,
      user: req.user.id
    });

    res.status(201).json({
      success: true,
      data: comment
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addComment
};