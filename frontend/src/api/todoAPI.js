import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

console.log('📌 API Base URL:', BASE_URL);

// Configure axios instance
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add response interceptor for better error handling
apiClient.interceptors.response.use(
  response => {
    console.log('✓ Response:', response.config.method.toUpperCase(), response.config.url, response.status);
    return response;
  },
  error => {
    console.error('✗ Error:', {
      status: error.response?.status,
      url: error.config?.url,
      method: error.config?.method,
      message: error.message,
      data: error.response?.data
    });
    return Promise.reject(error);
  }
);

const todoAPI = {
  // Get all todos
  getAllTodos: () => apiClient.get('/todos'),

  // Get single todo
  getTodoById: (id) => apiClient.get(`/todos/${id}`),

  // Create new todo
  createTodo: (title, description) => 
    apiClient.post('/todos', { title, description }),

  // Update todo
  updateTodo: (id, title, description, completed) =>
    apiClient.put(`/todos/${id}`, { title, description, completed }),

  // Delete todo
  deleteTodo: (id) => apiClient.delete(`/todos/${id}`),

  // Toggle todo completion
  toggleTodo: (id) => apiClient.patch(`/todos/${id}/toggle`)
};

export default todoAPI;
