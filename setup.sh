#!/bin/bash

echo "==========================================="
echo "   Course Progress Tracker Setup Script"
echo "==========================================="
echo

echo "Checking prerequisites..."
echo

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please download and install Node.js from https://nodejs.org/"
    echo
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "ERROR: npm is not installed!"
    echo "npm usually comes with Node.js. Please reinstall Node.js."
    echo
    exit 1
fi

echo "Prerequisites check passed!"
echo

# Check Node.js version (should be 16+)
NODE_VERSION=$(node --version | sed 's/v//' | cut -d. -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "WARNING: Node.js version $NODE_VERSION detected."
    echo "This project requires Node.js 16 or higher."
    echo "Please upgrade Node.js from https://nodejs.org/"
    echo
    read -p "Continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo "Installing dependencies..."
echo "This may take a few minutes..."
echo

npm install

if [ $? -ne 0 ]; then
    echo
    echo "ERROR: Failed to install dependencies!"
    echo "Please check your internet connection and try again."
    echo
    exit 1
fi

echo
echo "Dependencies installed successfully!"
echo

echo "==========================================="
echo "    Setup Complete!"
echo "==========================================="
echo
echo "To start the development server, run:"
echo "  npm run dev"
echo
echo "Then open your browser and go to:"
echo "  http://localhost:5173"
echo
echo "Happy learning! 📚"
echo