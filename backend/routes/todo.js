const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');
const validateTodo = require('../middleware/validateTodo');

// Routes
router.get('/', todoController.getAllTodos);
router.get('/:id', todoController.getTodoById);
// Validate payload for create and update to avoid server errors
router.post('/', validateTodo, todoController.createTodo);
router.put('/:id', validateTodo, todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);
router.patch('/:id/toggle', todoController.toggleTodo);

module.exports = router;
