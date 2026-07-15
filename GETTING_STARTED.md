# Getting Started Guide

## 🎯 Quick Summary

This is a **Full-Stack Todo Application** with:
- **Backend**: Node.js + Express + MySQL
- **Frontend**: React + Axios
- **Database**: MySQL with CRUD operations

---

## ⚡ 5-Minute Quick Start

### 1️⃣ Backend Setup (2 min)

```bash
cd backend
npm install
npm start
# Wait for: "✓ Server running on http://localhost:5000"
```

### 2️⃣ Frontend Setup (2 min)

**Open NEW terminal/command prompt:**

```bash
cd frontend
npm install
npm start
# Browser opens at http://localhost:3000
```

---

## 🎨 Using the App

1. **Create Todo**: Enter title + description → Click "Add Todo"
2. **Edit Todo**: Click "Edit" button → Modify → Click "Update Todo"
3. **Complete Todo**: Check the checkbox to mark as done
4. **Delete Todo**: Click "Delete" button

---

## 📁 Project Files Overview

| Folder | Purpose |
|--------|---------|
| `backend/` | Node.js/Express server + API |
| `frontend/` | React application + UI |

---

## 🔧 Configuration Files

### Backend `.env`
```
PORT=5000
DB_HOST=localhost
NODE_ENV=development
```

Note: No database configuration needed! Uses in-memory storage.
### Frontend `.env`
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## ⚙️ Architecture

```
┌─────────────────────────────────────────────┐
│           React Frontend UI                  │
│         (http://localhost:3000)              │
│  - TodoForm Component                        │
│  - TodoList Component                        │
│  - TodoItem Component                        │
└────────────────┬────────────────────────────┘
                 │ Axios API Calls
                 ↓
┌─────────────────────────────────────────────┐
│      Express.js Backend Server              │
│      (http://localhost:5000/api)             │
│  ✓ GET /todos                               │
│  ✓ POST /todos                              │
│  ✓ PUT /todos/:id                           │
│  ✓ DELETE /todos/:id                        │
│  ✓ PATCH /todos/:id/toggle                  │
└────────────────┬────────────────────────────┘
                 │ MySQL Connection
                 ↓In-Memory Data Storage
                 ↓
┌─────────────────────────────────────────────┐
│      Application Memory (RAM)                │
│  todos array:                                │
│  - id                                        │
│  - title                                     │
│  - description                               │
│  - completed                                 │
│  - created_at                                │
│  - updated_at                                │
│                                              │
│  ⚠️ Data lost on server restart─────────────┘
```

---

## 🐛 Quicwon't start**
- ✓ Node.js installed?
- ✓ Run `npm install` first?
- ✓ Port 5000 available?

**Frontend shows "Failed to fetch todos"**
- ✓ Backend running on :5000?
- ✓ Check browser console errors
- ✓ Restart both servers0?
- ✓ Check browser console errors
- ✓ CORS enabled in backend?

**Port already in use**
```bash
# Find process using port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

---

## 📱 Testing the API

### Using cURL

**Create Todo:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Todo","description":"Test"}'
```

**Get All Todos:**
```bash
curl http://localhost:5000/api/todos
```

**Update Todo:**
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated","completed":true}'
```

**Delete Todo:**
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

---

## 📚 File Structure Quick Reference

```
project/
├── backdb/memoryDB.js         ← Data storage
│   ├── models/Todo.js         ← Data operations
│   ├── controllers/           ← Business logic
│   ├── routes/                ← API routes
│   └── .env                   ← Config
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── api/todoAPI.js     ← API client
│   │   ├── components/        ← React components
│   │   ├── pages/             ← Pages
│   │   └── styles/            ← CSS
│   └── .env
├── database/
│   └── setup.sql              ← DB schema
│
├── README.md                  ← Full documentation
├── SETUP.md                   ← Detailed setup
└── GETTING_STARTED.md         ← This file
```

---

## 🚀 Next: What's Running Where?

After successful setup:

| Component | URL | Port |
|-----------|-----|------|
| React Frontend | http://localhost:3000 | 3000 |
| Express Backend | http:/ Storage |
|-----------|-----|------|---------|
| React Frontend | http://localhost:3000 | 3000 | Browser |
| Express Backend | http://localhost:5000 | 5000 | RAM (in-memory)
## ✅ Verification Checklist

After setup, verify everything works:

- [ ] MySQL database `todo_db` exists
- [ ] `todos` table created with columns
- [ ] Backend shows "Database connected" on startup
- [ ] Backend API responds to `GET /api/health`
- [ ] Frontend loads without errors
- [ ] Backend running on http://localhost:5000
- [ ] Backend shows "Storage: In-Memory" message
- [ ] Frontend running on http://localhost:3000rough

---

## 🎓 Learning Points

This project demonstrates:

✅ **Full-Stack Architecture**: Frontend → API → Database  
✅ **RESTful API Design**: CRUD operations with HTTP verbs  
✅ **Database Connectivity**: MySQL connection pooling  
✅ **React Hooks**: useState, useEffect for state management  
✅ **Async/Await**: Promise-based data fetching  
✅ **Error Handling**: Try-catch and error responses  
✅ **CORS**: Cross-origin resource sharing  
✅ **Responsive Design**: Mobile-friendly UI  Backend  
✅ **RESTful API Design**: CRUD operations with HTTP verbs  
✅ **In-Memory Data Storage**: Fast, simple data management

## 📖 Need More Help?

1. **Setup Issues**: See [SETUP.md](./SETUP.md)
2. **Full Documentation**: See [README.md](./README.md)
3. **Backend Details**: See [backend/README.md](./backend/README.md)
4. **Frontend Details**: See [frontend/README.md](./frontend/README.md)

---

**Ready to build? Start with the Quick Start above! 🎉**
💡 Note**: This app uses in-memory storage. To add persistent storage (database), modify `backend/db/memoryDB.js` to save/load from a database or file.

---

**