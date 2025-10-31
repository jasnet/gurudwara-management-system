#!/bin/bash

# Gurudwara Management System - Quick Start Script
echo "🏛️  Starting Gurudwara Management System..."

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "📊 Starting MongoDB..."
    mkdir -p ~/mongodb-data
    mongod --dbpath ~/mongodb-data --port 27017 --fork --logpath ~/mongodb-data/mongod.log
    sleep 3
else
    echo "📊 MongoDB is already running"
fi

# Start backend server
echo "🔧 Starting backend server..."
cd backend
if [ ! -d "node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    npm install
fi

# Check if database has data, if not seed it
if ! curl -s http://localhost:3000/api/health > /dev/null 2>&1; then
    echo "🌱 Seeding database with sample data..."
    node seed.js
fi

npm start > server.log 2>&1 &
SERVER_PID=$!
echo "✅ Backend server started (PID: $SERVER_PID) on http://localhost:3000"

# Start frontend
echo "🎨 Starting frontend application..."
cd ../frontend
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi

echo "🚀 Starting Angular application..."
ng serve --port 4200 > frontend.log 2>&1 &
FRONTEND_PID=$!

echo ""
echo "🎉 Gurudwara Management System is starting up!"
echo ""
echo "📊 Backend API: http://localhost:3000"
echo "🌐 Frontend App: http://localhost:4200"
echo ""
echo "🔐 Admin Login Credentials:"
echo "   Username: admin"
echo "   Password: admin123"
echo ""
echo "⏳ Please wait a moment for the Angular app to compile..."
echo "📝 Logs are saved to backend/server.log and frontend/frontend.log"
echo ""
echo "🛑 To stop the servers:"
echo "   kill $SERVER_PID $FRONTEND_PID"
echo "   or press Ctrl+C to stop this script"

# Keep script running and monitor
wait
