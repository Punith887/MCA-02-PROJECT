# Full-Stack Todo Application

A complete full-stack web application built with **Node.js/Express**, **React**, and **in-memory storage** for managing todos with full CRUD operations.

## 🚀 Features

- ✅ **Full CRUD Operations**: Create, Read, Update, Delete todos
- ✅ **Toggle Completion Status**: Mark todos as complete/incomplete
- ✅ **Responsive Design**: Works on desktop and mobile devices
- ✅ **RESTful API**: Clean API endpoints for todo management
- ✅ **Fast & Simple**: In-memory storage, no database setup required
- ✅ **Error Handling**: Comprehensive error handling on both frontend and backend
- ✅ **Async Operations**: Promises and async/await for clean code

## 📁 Project Structure

```
todo-app/
├── backend/
│   ├── db/
│   │   └── memoryDB.js          # In-memory data storage
│   ├── controllers/
│   │   └── todoController.js    # Business logic for todos
│   ├── models/
│   │   └── Todo.js              # Data model
│   ├── routes/
│   │   └── todo.js              # API routes
│   ├── server.js                # Express server entry point
│   ├── package.json             # Backend dependencies
│   └── .env.example             # Environment variables template
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── todoAPI.js       # API client for backend communication
│   │   ├── components/
│   │   │   ├── TodoForm.js      # Form component
│   │   │   └── TodoItem.js      # Todo item component
│   │   ├── pages/
│   │   │   └── TodoPage.js      # Main page component
│   │   ├── styles/
│   │   │   ├── index.css        # Global styles
│   │   │   ├── App.css          # App component styles
│   │   │   ├── TodoForm.css     # Form styles
│   │   │   └── TodoItem.css     # Todo item styles
│   │   ├── App.js               # Main App component
│   │   └── index.js             # React entry point
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── package.json             # Frontend dependencies
│   └── .env.example             # Environment variables template
│
└── README.md                    # This file
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **In-Memory Storage** - Fast, simple data storage
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables management

### Frontend
- **React** - UI library
- **Axios** - HTTP client for API calls
- **CSS3** - Styling and responsive design

## 📋 Prerequisites

- **Node.js** (v14.0 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Package manager (comes with Node.js)

## ⚙️ Setup Instructions

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm start
# Or for development with auto-reload:
npm run dev
```

**Backend will run on:** `http://localhost:5000`

The server starts with 3 sample todos already loaded in memory.

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

**Frontend will open automatically at:** `http://localhost:3000`

## 📡 API Endpoints

All endpoints are prefixed with `/api/todos`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all todos |
| GET | `/:id` | Get a specific todo |
| POST | `/` | Create a new todo |
| PUT | `/:id` | Update a todo |
| DELETE | `/:id` | Delete a todo |
| PATCH | `/:id/toggle` | Toggle completion status |
| GET | `/health` | Health check |

### Example Requests

**Create a todo:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn React",
    "description": "Study React hooks and components"
  }'
```

**Get all todos:**
```bash
curl http://localhost:5000/api/todos
```

**Update a todo:**
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "description": "Updated description",
    "completed": true
  }'
```

**Delete a todo:**
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## 🐛 Troubleshooting

### Backend won't start
- Verify Node.js is installed: `node --version`
- Check port 5000 is available
- Try: `npm install` again

### Frontend won't connect to backend
- Ensure backend is running on `http://localhost:5000`
- Check browser console for errors
- Verify API endpoint in `src/api/todoAPI.js`

### Port Already in Use
```bash
# Change port in backend .env:
PORT=5001

# Or kill the process using port 3000/5000
# Windows: netstat -ano | findstr :5000
# Linux/Mac: lsof -i :5000
```

## 💾 Important Notes

⚠️ **Data Persistence**: This application uses in-memory storage. All data will be lost when the server restarts. This is ideal for development and testing purposes.

To add data persistence, you can:
- Connect a SQL database (PostgreSQL, MySQL)
- Use a NoSQL database (MongoDB)
- Persist to a JSON file

## 🚀 Deployment

### Backend Deployment (Heroku Example)
```bash
heroku login
heroku create your-app-name
git push heroku main
```

### Frontend Deployment (Vercel Example)
```bash
npm install -g vercel
cd frontend
vercel --prod
```

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🎨 UI Components

### TodoForm
- Input field for todo title
- Textarea for description
- Submit button with loading state
- Edit mode support

### TodoItem
- Checkbox for marking completion
- Todo title and description display
- Edit and Delete buttons
- Completed state styling

### TodoPage (Main)
- Todo list display
- Form for creating/editing todos
- Error handling
- Loading states
- Empty state message

## 📚 Learning Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [RESTful API Best Practices](https://restfulapi.net/)

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a full-stack development example.

---

**Happy Coding!** 🎉

For a quick start guide, see [GETTING_STARTED.md](./GETTING_STARTED.md)
