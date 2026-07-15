# Backend API Documentation

## Overview
This is the backend server for the Todo application built with Node.js and Express.

**Storage**: In-Memory (data resets on server restart)

## API Base URL
`http://localhost:5000/api`

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start        # Production mode
   npm run dev      # Development mode with auto-reload
   ```

The server will start with sample todos loaded in memory.

## Endpoints

### Health Check
```
GET /api/health
```
Response: `{ message: "Server is running", storage: "In-Memory" }`

### Get All Todos
```
GET /api/todos
```
Response:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Todo Title",
      "description": "Todo description",
      "completed": false,
      "created_at": "2024-01-01T10:00:00.000Z",
      "updated_at": "2024-01-01T10:00:00.000Z"
    }
  ],
  "message": "Todos retrieved successfully"
}
```

### Get Single Todo
```
GET /api/todos/:id
```

### Create Todo
```
POST /api/todos
Content-Type: application/json

{
  "title": "New Todo",
  "description": "Optional description"
}
```

### Update Todo
```
PUT /api/todos/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "completed": true
}
```

### Delete Todo
```
DELETE /api/todos/:id
```

### Toggle Todo Completion
```
PATCH /api/todos/:id/toggle
```

## Environment Configuration

Configure via `.env` file:
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment mode (default: development)

## Project Structure

- `server.js` - Express server entry point
- `db/memoryDB.js` - In-memory data store
- `models/Todo.js` - Data model operations
- `controllers/todoController.js` - Request handlers
- `routes/todo.js` - API routes
- `package.json` - Dependencies

## Error Handling

All endpoints return consistent error responses:
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

## Dependencies

- **express** - Web framework
- **cors** - Enable CORS
- **dotenv** - Load environment variables
- **body-parser** - Parse request bodies

## Development

For development with auto-reload:
```bash
npm run dev
```

This requires `nodemon` which is installed as a dev dependency.

## Important Notes

⚠️ **Data Persistence**: All data is stored in memory and will be lost when the server restarts. This is perfect for development and testing, but for production use, consider adding persistent storage (database, file system, etc.).

## Sample Data

The server starts with 3 sample todos. You can:
- Add new todos via POST /api/todos
- Edit todos via PUT /api/todos/:id
- Delete todos via DELETE /api/todos/:id
- Toggle completion via PATCH /api/todos/:id/toggle

