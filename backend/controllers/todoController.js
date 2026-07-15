const Todo = require('../models/Todo');

// Get all todos
exports.getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.getAll();
    console.log(`📋 Fetching ${todos.length} todos`);
    res.status(200).json({
      success: true,
      data: todos,
      message: 'Todos retrieved successfully'
    });
  } catch (error) {
    console.error('❌ Error fetching todos:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching todos',
      error: error.message
    });
  }
};

// Get single todo
exports.getTodoById = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.getById(id);
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: todo,
      message: 'Todo retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching todo',
      error: error.message
    });
  }
};

// Create new todo (defensive/coercing inputs)
exports.createTodo = async (req, res) => {
  try {
    // Coerce inputs to safe strings to avoid runtime TypeErrors
    const rawTitle = req.body?.title;
    const rawDescription = req.body?.description;
    const title = String(rawTitle || '').trim();
    const description = rawDescription === undefined || rawDescription === null ? '' : String(rawDescription);

    console.log('📝 Creating todo:', { title, description });

    if (!title) {
      console.warn('⚠️ Title is missing or empty');
      return res.status(400).json({
        success: false,
        message: 'Title is required and cannot be empty'
      });
    }

    const todo = await Todo.create(title, description);
    console.log('✓ Todo created:', todo);

    res.status(201).json({
      success: true,
      data: todo,
      message: 'Todo created successfully'
    });
  } catch (error) {
    console.error('❌ Error creating todo:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating todo',
      error: error.message
    });
  }
};

// Update todo
exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params;

    // Coerce inputs safely
    const rawTitle = req.body?.title;
    const rawDescription = req.body?.description;
    const rawCompleted = req.body?.completed;

    const title = rawTitle === undefined || rawTitle === null ? undefined : String(rawTitle).trim();
    const description = rawDescription === undefined || rawDescription === null ? undefined : String(rawDescription);
    const completed = rawCompleted === undefined ? undefined : Boolean(rawCompleted);

    const existingTodo = await Todo.getById(id);
    if (!existingTodo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }

    const todo = await Todo.update(
      id,
      title !== undefined ? title : existingTodo.title,
      description !== undefined ? description : existingTodo.description,
      completed !== undefined ? completed : existingTodo.completed
    );

    res.status(200).json({
      success: true,
      data: todo,
      message: 'Todo updated successfully'
    });
  } catch (error) {
    console.error('❌ Error updating todo:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating todo',
      error: error.message
    });
  }
};

// Delete todo
exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    
    const existingTodo = await Todo.getById(id);
    if (!existingTodo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }
    
    const deleted = await Todo.delete(id);
    
    res.status(200).json({
      success: true,
      data: { id },
      message: 'Todo deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting todo',
      error: error.message
    });
  }
};

// Toggle todo completion
exports.toggleTodo = async (req, res) => {
  try {
    const { id } = req.params;
    
    const completed = await Todo.toggleComplete(id);
    
    if (completed === null) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: { id, completed },
      message: 'Todo status updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating todo',
      error: error.message
    });
  }
};
