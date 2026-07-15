# Installation & Setup Instructions

## System Requirements
- **Node.js** v14.0 or higher
- **npm** or **yarn** package manager
- **Git** (optional)

## Quick Setup (2 minutes)

No database setup required! This app uses in-memory storage.

### Step 1: Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

You should see:
```
✓ Server running on http://localhost:5000
✓ Storage: In-Memory (data resets on restart)
```

### Step 2: Frontend Setup

Open a new terminal/command prompt:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Your browser will open automatically at `http://localhost:3000`

## Verification Checklist

- [ ] Backend running on http://localhost:5000
- [ ] Backend shows message about in-memory storage
- [ ] Frontend running on http://localhost:3000
- [ ] Todo form loads in browser
- [ ] Can create a new todo
- [ ] Todo appears in list
- [ ] Can edit/delete todos

## Common Issues & Solutions

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :5000
kill -9 <PID>
```

### Issue: "Cannot find module"
**Solution:**
```bash
cd backend  # or frontend
npm install
```

### Issue: Frontend can't connect to backend
**Solution:**
1. Ensure backend is running
2. Check browser console (F12) for errors
3. Verify backend is on http://localhost:5000

### Issue: "npm ERR! code ENOENT"
**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Running the Application

### Terminal 1: Start Backend
```bash
cd backend
npm start
# Output: Server running on http://localhost:5000
```

### Terminal 2: Start Frontend
```bash
cd frontend
npm start
# Browser opens: http://localhost:3000
```

### Browser: Use the Application
1. Create a new todo with title and description
2. Click "Add Todo" button
3. Todo appears in the list
4. Check checkbox to mark complete
5. Click Edit to modify
6. Click Delete to remove

## Important Notes

⚠️ **Data Resets on Restart**: All todos are stored in memory. When you restart the server, data is lost. The app starts with 3 sample todos each time.

For persistent storage, upgrade to:
- MySQL/PostgreSQL (production)
- File-based storage (development)

## Development vs Production

### Development (Current Setup)
- In-memory storage (fast, simple)
- Data resets on server restart
- Perfect for testing and learning

### Adding Persistence

To save todos permanently, modify `backend/db/memoryDB.js` to:
- Write to a JSON file
- Connect to a database (MySQL, PostgreSQL, MongoDB)
- Use cloud storage

## Next Steps

- Modify the Todo app (add due dates, categories, etc.)
- Add authentication (login/register)
- Add data persistence (database or file storage)
- Deploy to production (Heroku, Vercel, Netlify)
- Add automated tests

## Support

If you encounter issues:
1. Check troubleshooting section above
2. Verify all prerequisites are installed
3. Check console for error messages
4. Ensure ports 3000 and 5000 are available

---

**Setup Complete!** 🎉

Your Todo application is now ready to use. Start the backend and frontend, then open http://localhost:3000 in your browser.
