/**
 * In-Memory Database
 * Stores todos in memory instead of MySQL
 */

let todos = [
  {
    id: 1,
    title: 'Learn Node.js',
    description: 'Study Express.js framework basics',
    completed: false,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 2,
    title: 'Build API',
    description: 'Create RESTful API endpoints for todos',
    completed: false,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 3,
    title: 'Setup React',
    description: 'Initialize React frontend application',
    completed: false,
    created_at: new Date(),
    updated_at: new Date()
  }
];

let nextId = 4;

class TodoDB {
  // Get all todos
  static getAll() {
    return Promise.resolve([...todos]);
  }

  // Get todo by ID
  static getById(id) {
    const todo = todos.find(t => t.id === parseInt(id));
    return Promise.resolve(todo || null);
  }

  // Create new todo
  static create(title, description) {
    const todo = {
      id: nextId++,
      title,
      description,
      completed: false,
      created_at: new Date(),
      updated_at: new Date()
    };
    todos.push(todo);
    return Promise.resolve(todo);
  }

  // Update todo
  static update(id, title, description, completed) {
    const todo = todos.find(t => t.id === parseInt(id));
    if (!todo) return Promise.resolve(null);

    todo.title = title;
    todo.description = description;
    todo.completed = completed;
    todo.updated_at = new Date();

    return Promise.resolve(todo);
  }

  // Delete todo
  static delete(id) {
    const index = todos.findIndex(t => t.id === parseInt(id));
    if (index === -1) return Promise.resolve(false);

    todos.splice(index, 1);
    return Promise.resolve(true);
  }

  // Toggle todo completion status
  static toggleComplete(id) {
    const todo = todos.find(t => t.id === parseInt(id));
    if (!todo) return Promise.resolve(null);

    todo.completed = !todo.completed;
    todo.updated_at = new Date();

    return Promise.resolve(todo.completed);
  }
}

module.exports = TodoDB;
