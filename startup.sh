#!/bin/bash

# Sweet Shop Management System - Startup Script for macOS/Linux

echo ""
echo "===================================="
echo "Sweet Shop Management System"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "Node.js version:"
node --version
echo ""

# Get the script directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

echo "Starting Backend and Frontend servers..."
echo ""
echo "Backend API will run on: http://localhost:5000"
echo "Frontend App will run on: http://localhost:3000"
echo ""

# Start backend in background
echo "Starting Backend Server..."
cd "$SCRIPT_DIR/backend"
npm install > /dev/null 2>&1
npm run dev &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 5

# Start frontend
echo "Starting Frontend Server..."
cd "$SCRIPT_DIR/frontend"
npm install > /dev/null 2>&1
npm start &
FRONTEND_PID=$!

# Wait for servers
sleep 10

echo ""
echo "===================================="
echo "Servers are now running:"
echo "- Frontend: http://localhost:3000"
echo "- Backend:  http://localhost:5000"
echo "===================================="
echo ""
echo "Test Account:"
echo "  Email: admin@example.com"
echo "  Password: adminpass"
echo "  Role: Admin (can add/edit sweets)"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

# Wait for user interrupt
wait
