const TodoDB = require('../db/memoryDB');

class Todo {
  // Get all todos
  static async getAll() {
    return TodoDB.getAll();
  }

  // Get todo by ID
  static async getById(id) {
    return TodoDB.getById(id);
  }

  // Create new todo
  static async create(title, description) {
    return TodoDB.create(title, description);
  }

  // Update todo
  static async update(id, title, description, completed) {
    return TodoDB.update(id, title, description, completed);
  }

  // Delete todo
  static async delete(id) {
    return TodoDB.delete(id);
  }

  // Toggle todo completion status
  static async toggleComplete(id) {
    return TodoDB.toggleComplete(id);
  }
}

module.exports = Todo;
