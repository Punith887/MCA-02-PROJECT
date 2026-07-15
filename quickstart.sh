#!/bin/bash
# Quick Start Script for Todo Application
# No database setup required!

echo ""
echo "🚀 Todo Application - Quick Start Setup"
echo "========================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js found: $(node --version)"

echo ""
echo "📦 Installing Backend Dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Backend installation failed"
    exit 1
fi
echo "✓ Backend dependencies installed"

cd ..

echo ""
echo "📦 Installing Frontend Dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Frontend installation failed"
    exit 1
fi
echo "✓ Frontend dependencies installed"

cd ..

echo ""
echo "✅ Setup Complete!"
echo ""
echo "📋 Next Steps:"
echo "1. Start backend: cd backend && npm start"
echo "2. In another terminal, start frontend: cd frontend && npm start"
echo ""
echo "🌐 Frontend will open at: http://localhost:3000"
echo "🔌 Backend API at: http://localhost:5000/api"
echo ""
echo "💡 No database setup needed! Data stored in memory."
echo ""
