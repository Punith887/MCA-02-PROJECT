// Validate todo payloads for create and update
module.exports = function validateTodo(req, res, next) {
  const { title } = req.body || {};
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Title is required and must be a non-empty string'
    });
  }
  // sanitize title
  req.body.title = title.trim();
  next();
};
