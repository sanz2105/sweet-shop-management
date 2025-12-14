#!/bin/bash

# Script to run backend tests with coverage report

echo "Running Sweet Shop Backend Tests..."
echo "====================================="
echo ""

cd backend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

echo "Running tests..."
npm test -- --coverage

echo ""
echo "====================================="
echo "Test run complete!"
echo "====================================="
