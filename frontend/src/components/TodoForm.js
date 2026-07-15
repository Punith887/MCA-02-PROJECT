import React, { useState, useEffect } from 'react';
import '../styles/TodoForm.css';

function TodoForm({ onSubmit, initialTodo = null, isLoading = false }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (initialTodo) {
      setTitle(initialTodo.title);
      setDescription(initialTodo.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [initialTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      onSubmit({ title, description });
      setTitle('');
      setDescription('');
    } else {
      alert('Please enter a title');
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter todo title"
          disabled={isLoading}
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter todo description (optional)"
          rows="3"
          disabled={isLoading}
        />
      </div>
      <button type="submit" disabled={isLoading} className="btn-submit">
        {isLoading ? 'Saving...' : initialTodo ? 'Update Todo' : 'Add Todo'}
      </button>
    </form>
  );
}

export default TodoForm;
