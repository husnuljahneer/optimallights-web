#!/bin/bash

# Start a simple HTTP server to test the static export
echo "Starting local server to test static export..."
echo "Open your browser to http://localhost:8080"
echo "Press Ctrl+C to stop the server"

# Try different server options
if command -v npx &> /dev/null; then
    echo "Using npx serve..."
    cd out && npx serve . -p 8080
elif command -v python3 &> /dev/null; then
    echo "Using Python HTTP server..."
    cd out && python3 -m http.server 8080
elif command -v node &> /dev/null; then
    echo "Using Node.js http-server..."
    npx http-server out -p 8080
else
    echo "No suitable server found. Please install Node.js or Python."
    exit 1
fi