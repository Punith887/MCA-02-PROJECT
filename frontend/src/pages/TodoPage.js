import React, { useState, useEffect } from 'react';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';
import todoAPI from '../api/todoAPI';
import '../styles/App.css';

function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingTodo, setEditingTodo] = useState(null);

  // Fetch all todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await todoAPI.getAllTodos();
      console.log('Fetch todos response:', response);
      const todosData = response.data?.data || response.data || [];
      setTodos(Array.isArray(todosData) ? todosData : []);
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch todos';
      setError(`Error: ${errorMessage}. Make sure the backend is running on http://localhost:5000`);
      console.error('Error fetching todos:', err);
      setTodos([]); // Clear todos on error
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (todoData) => {
    setLoading(true);
    setError(null);
    try {
      if (editingTodo) {
        // Update existing todo
        const response = await todoAPI.updateTodo(
          editingTodo.id,
          todoData.title,
          todoData.description,
          editingTodo.completed
        );
        console.log('Update response:', response);
        setEditingTodo(null);
      } else {
        // Create new todo
        const response = await todoAPI.createTodo(todoData.title, todoData.description);
        console.log('Create response:', response);
      }
      await fetchTodos();
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to save todo';
      setError(`Error: ${errorMessage}`);
      console.error('Error saving todo:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleTodo = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await todoAPI.toggleTodo(id);
      console.log('Toggle response:', response);
      await fetchTodos();
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to toggle todo';
      setError(`Error: ${errorMessage}`);
      console.error('Error toggling todo:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTodo = async (id) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      setLoading(true);
      setError(null);
      try {
        const response = await todoAPI.deleteTodo(id);
        console.log('Delete response:', response);
        await fetchTodos();
      } catch (err) {
        const errorMessage = err.response?.data?.message || err.message || 'Failed to delete todo';
        setError(`Error: ${errorMessage}`);
        console.error('Error deleting todo:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleEditTodo = (todo) => {
    setEditingTodo(todo);
  };

  const handleCancelEdit = () => {
    setEditingTodo(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Todo Manager</h1>
        <p>A full-stack application with Node.js/Express and MySQL</p>
      </header>

      <main className="app-main">
        <div className="container">
          {editingTodo && (
            <div className="editing-banner">
              <p>Editing: <strong>{editingTodo.title}</strong></p>
              <button onClick={handleCancelEdit} className="btn-cancel">
                Cancel Edit
              </button>
            </div>
          )}

          {error && <div className="error-message">{error}</div>}

          <TodoForm
            onSubmit={handleAddTodo}
            initialTodo={editingTodo}
            isLoading={loading}
          />

          <div className="todos-section">
            <div className="todos-header">
              <h2>Your Todos</h2>
              <span className="todo-count">{todos.length} items</span>
            </div>

            {loading && !editingTodo && (
              <div className="loading">Loading todos...</div>
            )}

            {!loading && todos.length === 0 ? (
              <div className="empty-state">
                <p>No todos yet. Create one to get started! 🚀</p>
              </div>
            ) : (
              <div className="todos-list">
                {todos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={handleToggleTodo}
                    onEdit={handleEditTodo}
                    onDelete={handleDeleteTodo}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with React, Node.js/Express, and MySQL</p>
      </footer>
    </div>
  );
}

export default TodoPage;
