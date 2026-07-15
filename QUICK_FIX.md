# Quick Fix Guide: "Failed to Save Todo"

## 🚨 Error: "Failed to Save Todo"

### Fastest Solution (2 minutes)

**1. Is backend running?**
```bash
# In Terminal 1
cd backend
npm start
# Wait for: ✓ Server running on http://localhost:5000
```

**2. Is frontend running?**
```bash
# In Terminal 2
cd frontend
npm start
# Browser should open at http://localhost:3000
```

**3. Try again!**
- Refresh browser (F5)
- Try creating a todo
- Check if error is gone

---

## 🔍 If Still Not Working...

### Check 1: Backend Health
```bash
curl http://localhost:5000/api/health
```
**Expected:**
```json
{ "message": "Server is running", "storage": "In-Memory" }
```
**Not working?** → Backend isn't running, start it!

---

### Check 2: Browser Console (F12)
Look for errors like:
- `ERR_CONNECTION_REFUSED` → Backend not running
- `Failed to save todo` → Check response in Network tab
- `CORS error` → API URL wrong

---

### Check 3: Network Tab (F12)
1. Click Network tab
2. Create a todo
3. Look for POST request
4. Click it and check Response:

**Good response (201):**
```json
{ "success": true, "data": {...}, "message": "..." }
```

**Bad response (400/500):**
```json
{ "success": false, "message": "Error description" }
```

---

### Check 4: Backend Logs
Look for messages like:
```
📬 POST /api/todos
📝 Creating todo:
✓ Todo created:
```

No logs? Request isn't reaching backend!

---

## 🛠️ Common Fixes

| Problem | Fix |
|---------|-----|
| Backend not running | `cd backend && npm start` |
| Can't find npm | Install Node.js from nodejs.org |
| "Cannot find module" | `npm install` in that folder |
| Port 5000 in use | Change to PORT=5001 in .env |
| Still seeing old code | Clear browser cache (Ctrl+Shift+Delete) |
| Weird errors | Stop both servers, restart them |

---

## ✅ Pro Tips

✅ Always start backend first
✅ Keep both terminals visible
✅ Watch backend logs when testing
✅ Check browser console (F12)
✅ Refresh browser after changes

---

## Still Stuck?

**Message yourself from browser console (copy this):**
```javascript
console.log(
  "Backend Health:", 
  await fetch('http://localhost:5000/api/health').then(r => r.json())
)
```

This will tell you immediately if backend is responding!

---

**Need help?** See full guide in TROUBLESHOOTING.md
