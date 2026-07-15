# Frontend React Application

## Overview
This is the React frontend for the Todo application.

## Features
- Create, read, update, and delete todos
- Toggle todo completion status
- Real-time updates from backend
- Responsive design for mobile and desktop
- Error handling and loading states

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The app will open automatically at `http://localhost:3000`

## Project Structure

```
src/
├── api/
│   └── todoAPI.js          # API client for backend
├── components/
│   ├── TodoForm.js         # Create/Edit form
│   └── TodoItem.js         # Todo item display
├── pages/
│   └── TodoPage.js         # Main page
├── styles/
│   ├── index.css           # Global styles
│   ├── App.css             # App component
│   ├── TodoForm.css        # Form styles
│   └── TodoItem.css        # Item styles
├── App.js                  # Main App component
└── index.js                # React entry point
```

## Components

### TodoPage
Main container component that handles:
- Fetching todos from API
- Creating new todos
- Updating todos
- Deleting todos
- Toggling completion status

### TodoForm
Form component for creating and editing todos with:
- Title input (required)
- Description textarea (optional)
- Submit button with loading state

### TodoItem
Displays individual todo with:
- Completion checkbox
- Title and description
- Edit and Delete buttons

## API Integration

The `src/api/todoAPI.js` provides methods to communicate with the backend:
- `getAllTodos()` - Fetch all todos
- `getTodoById(id)` - Get single todo
- `createTodo(title, description)` - Create new todo
- `updateTodo(id, title, description, completed)` - Update todo
- `deleteTodo(id)` - Delete todo
- `toggleTodo(id)` - Toggle completion

## Environment Variables

Create `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Available Scripts

- `npm start` - Run development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (one-way)

## Styling

The app uses plain CSS with:
- Flexbox layout
- CSS Grid for responsive design
- Gradient backgrounds
- Smooth transitions and animations
- Mobile-first responsive design

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Troubleshooting

**Port already in use:**
```bash
# Windows
netstat -ano | findstr :3000

# Linux/Mac
lsof -i :3000
```

**Backend connection error:**
- Ensure backend is running on http://localhost:5000
- Check `.env` file has correct API URL
- Check browser console for CORS errors

**Dependencies issues:**
```bash
rm -rf node_modules package-lock.json
npm install
```

## Production Build

Create optimized production build:
```bash
npm run build
```

The build folder can be deployed to any static hosting service.

## Deployment

### Vercel (Recommended for React)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
Connect your repository and deploy automatically.

### GitHub Pages
```bash
npm run build
# Deploy build folder to GitHub Pages
```
