const validateBlog = (req, res, next) => {
  const { title, content, category } = req.body;

  if (!title || !content || !category) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  next();
};

module.exports = validateBlog;