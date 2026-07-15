# Troubleshooting Guide: "Failed to Save Todo" Error

## Quick Diagnosis Checklist

Follow these steps to resolve the "Failed to save todo" error:

### ✅ Step 1: Verify Backend is Running

**Check if backend server is running:**
```bash
curl http://localhost:5000/api/health
```

**Expected response:**
```json
{
  "message": "Server is running",
  "storage": "In-Memory",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

If you see an error like `Failed to connect` or `Connection refused`:
- ❌ Backend is **NOT** running
- ✅ Start backend: `cd backend && npm install && npm start`

---

### ✅ Step 2: Check Browser Console

**Open browser DevTools:**
- Press `F12` in your browser
- Go to `Console` tab
- Look for error messages

**Common errors:**

**Error 1: "GET/POST http://localhost:5000/api/todos net::ERR_CONNECTION_REFUSED"**
- Backend is not running
- Solution: Start backend server

**Error 2: "504 Service Unavailable" or "502 Bad Gateway"**
- Backend crashed
- Check backend terminal for error messages
- Try restarting: `npm start`

**Error 3: "400 Bad Request"**
- Request body is malformed
- Check browser console for request details
- Verify title is not empty

**Error 4: CORS Error**
- Cross-origin request blocked
- Verify backend has CORS enabled
- Check if API URL is correct

---

### ✅ Step 3: Check Network Tab

**In browser DevTools:**
1. Open `Network` tab
2. Try to create a todo
3. Look for the POST request to `/api/todos`

**What to check:**
- **Status code:**
  - ✅ 201 = Created successfully
  - ✅ 200 = Updated/toggled successfully
  - ❌ 400 = Bad request (check request body)
  - ❌ 404 = Not found
  - ❌ 500 = Server error

- **Request body:** Should look like:
  ```json
  {
    "title": "My Todo",
    "description": "Todo description"
  }
  ```

- **Response body:** Should look like:
  ```json
  {
    "success": true,
    "data": {
      "id": 4,
      "title": "My Todo",
      "description": "Todo description",
      "completed": false,
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T10:30:00.000Z"
    },
    "message": "Todo created successfully"
  }
  ```

---

### ✅ Step 4: Check Backend Logs

**In backend terminal, you should see:**

```
📬 POST /api/todos {
  params: {},
  body: { title: 'My Todo', description: 'My description' }
}
📝 Creating todo: { title: 'My Todo', description: 'My description' }
✓ Todo created: { id: 4, title: 'My Todo', ... }
✓ Response: POST /api/todos 201
```

**If you don't see CREATE logs:**
- Request may not be reaching the server
- Check frontend console for request errors
- Verify API URL in `frontend/.env`

**If you see ERROR logs:**
- Check error message
- Fix issue based on error description

---

## Common Issues & Solutions

### Issue 1: "Failed to save todo" appears right after trying to create

**Cause:** Backend not running or request failed

**Solution:**
```bash
# In first terminal (backend)
cd backend
npm install
npm start

# Should output:
# ✓ Server running on http://localhost:5000
# ✓ Storage: In-Memory (data resets on restart)
# ✓ Environment: development
# ✓ Ready for connections...
```

---

### Issue 2: Todo appears to be created but error message shows

**Cause:** Fetch todos failed after creation

**Solution:**
- Check browser console for second error
- Verify API returns data in correct format
- Look for "Failed to fetch todos" error

---

### Issue 3: Different error message (not "Failed to save todo")

**Check the exact error message:**

| Error Message | Cause | Solution |
|---------|--------|----------|
| "Error: Backend not found" | API URL is wrong | Check frontend/.env |
| "Error: Title is required" | Empty title submitted | Enter a title in form |
| "Error: Todo not found" | Trying to update deleted todo | Refresh page |
| "Error: Something went wrong" | Server crashed | Check backend logs |
| "Connection refused" | Backend not running | Start backend server |

---

## Debugging Steps (Advanced)

### Step 1: Enable Detailed Logging

**Frontend:** Console already logs all requests/responses

**Backend:** Already has logging enabled

Look for these patterns:
- `📬` = Incoming request
- `✓` = Successful operation  
- `❌` = Error occurred
- `📋` = Fetching todos
- `📝` = Creating todo

### Step 2: Test API Directly with cURL

**Test if backend responds:**
```bash
curl http://localhost:5000/api/health
```

**Test creating todo:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Todo","description":"Test"}'
```

**Expected response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Test Todo",
    "description": "Test",
    "completed": false,
    "created_at": "...",
    "updated_at": "..."
  },
  "message": "Todo created successfully"
}
```

### Step 3: Verify Data Flow

1. **Frontend sends:** Title + Description
2. **Backend receives:** In controllers/todoController.js (check logs)
3. **Database stored:** In memory (backend/db/memoryDB.js)
4. **Returns response:** With todo data
5. **Frontend fetches:** Updated list
6. **Displays:** In Todo list

If any step fails, error shows: "Failed to save todo"

---

## Check These Files

### Frontend (`frontend/src/`)
- ✅ `api/todoAPI.js` - API configuration
- ✅ `pages/TodoPage.js` - Main component with error handling
- ✅ `components/TodoForm.js` - Form validation
- ✅ `.env` - API URL configuration

### Backend (`backend/`)
- ✅ `server.js` - Express setup with logging
- ✅ `controllers/todoController.js` - Request handlers with logs
- ✅ `db/memoryDB.js` - Data storage
- ✅ `models/Todo.js` - Data operations
- ✅ `routes/todo.js` - API routes

### Configuration
- ✅ `frontend/.env` - Should have `REACT_APP_API_URL=http://localhost:5000/api`
- ✅ `backend/.env` - Should have `PORT=5000`

---

## Quick Test

**Follow this to verify everything works:**

1. **Terminal 1: Start Backend**
   ```bash
   cd backend
   npm start
   ```
   Wait for: "✓ Server running on http://localhost:5000"

2. **Terminal 2: Test with cURL**
   ```bash
   curl http://localhost:5000/api/health
   ```
   Should return JSON with "Server is running"

3. **Terminal 3: Start Frontend**
   ```bash
   cd frontend
   npm start
   ```
   Wait for: Browser opens at http://localhost:3000

4. **Browser: Create Todo**
   - Enter title: "Test Todo"
   - Enter description: "Testing"
   - Click "Add Todo"
   - Check for errors in console (F12)

5. **Check Results:**
   - ✅ No error → Todo created successfully!
   - ❌ Error appears → Check console and backend logs

---

## If Still Not Working

**Collect this information:**

1. **Run this command and share output:**
   ```bash
   node -v && npm -v
   ```

2. **Backend startup output (first 20 lines when you run npm start)**

3. **Browser console errors (F12 → Console tab, when you try to create todo)**

4. **Network tab response (F12 → Network tab, click POST request to /api/todos)**

5. **Error message exactly as shown:**
   - Screenshot of error
   - Exact text of error message

---

## Prevention Tips

✅ **Always start backend before frontend**

✅ **Check browser console regularly (F12)**

✅ **Look at backend terminal logs**

✅ **Verify .env files are configured**

✅ **Restart servers if something seems off**

✅ **Clear browser cache if UI looks wrong** (Ctrl+Shift+Delete)

---

**Still having issues?**

Check these in order:
1. Backend running on :5000? (Health check)
2. Frontend pointing to correct API URL? (.env file)
3. Console showing what error? (F12)
4. Network tab showing what response? (F12)
5. Backend logs showing what? (Terminal output)

---

Generated: 2024
Full-Stack Todo Application Debugging Guide
