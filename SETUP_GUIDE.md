# Course Progress Tracker - Setup Guide

This guide will help you get the Course Progress Tracker running on your local machine.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Quick Setup](#quick-setup)
3. [Manual Setup](#manual-setup)
4. [Troubleshooting](#troubleshooting)
5. [Development](#development)

## Prerequisites

### Required Software

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional, for cloning)

### Checking Prerequisites

Open your terminal/command prompt and run these commands:

#### Windows (Command Prompt/PowerShell)
```cmd
# Check Node.js
node --version

# Check npm
npm --version

# Check Git (optional)
git --version
```

#### macOS/Linux (Terminal)
```bash
# Check Node.js
node --version

# Check npm
npm --version

# Check Git (optional)
git --version
```

### Installing Prerequisites

#### Node.js Installation

1. Go to [nodejs.org](https://nodejs.org/)
2. Download the LTS version (recommended)
3. Run the installer
4. Restart your terminal/command prompt
5. Verify installation with `node --version`

#### Git Installation (Optional)

- **Windows**: Download from [git-scm.com](https://git-scm.com/)
- **macOS**: Install via Homebrew: `brew install git`
- **Linux**: Use your package manager:
  - Ubuntu/Debian: `sudo apt install git`
  - CentOS/RHEL: `sudo yum install git`
  - Arch: `sudo pacman -S git`

## Quick Setup

### Option 1: Automated Setup (Recommended)

#### Windows
1. Double-click `setup.bat` in the project folder
2. Follow the on-screen instructions

#### macOS/Linux
1. Open terminal in the project folder
2. Make the script executable: `chmod +x setup.sh`
3. Run the script: `./setup.sh`
4. Follow the on-screen instructions

### Option 2: Clone Repository

```bash
# Clone the repository
git clone <repository-url>
cd course-progress-tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

## Manual Setup

### Step 1: Get the Code

#### Option A: Download ZIP
1. Download the project ZIP file
2. Extract it to your desired location
3. Open terminal/command prompt in the extracted folder

#### Option B: Clone Repository
```bash
git clone <repository-url>
cd course-progress-tracker
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React 18
- Redux Toolkit
- Material UI
- Vite
- Development dependencies

### Step 3: Start Development Server

```bash
npm run dev
```

You should see output like:
```
VITE v5.4.21  ready in 518 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h + enter to show help
```

### Step 4: Open in Browser

Open your web browser and go to: `http://localhost:5173`

## Troubleshooting

### Common Issues

#### "node: command not found"
- Node.js is not installed or not in PATH
- Restart your terminal/command prompt
- Reinstall Node.js from [nodejs.org](https://nodejs.org/)

#### "npm: command not found"
- npm is not installed (usually comes with Node.js)
- Reinstall Node.js
- Or install npm separately: `npm install -g npm`

#### Port 5173 already in use
```bash
# Kill process using port 5173
npx kill-port 5173

# Or use a different port
npm run dev -- --port 3000
```

#### Dependencies installation fails
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### Build fails
```bash
# Clear Vite cache
npx vite --clear

# Try again
npm run build
```

### Permission Issues (macOS/Linux)

If you get permission errors:

```bash
# Fix npm permissions
sudo chown -R $(whoami) ~/.npm

# Or use a Node version manager like nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install 18
nvm use 18
```

### Windows Issues

#### Long Path Names
If you get "path too long" errors:
- Enable long paths in Windows: `reg add HKLM\SYSTEM\CurrentControlSet\Control\FileSystem /v LongPathsEnabled /t REG_DWORD /d 1 /f`
- Or extract to a shorter path like `C:\dev\course-tracker`

#### Antivirus Blocking
Some antivirus software may block Node.js processes:
- Temporarily disable antivirus during setup
- Add Node.js and npm to antivirus exclusions

## Development

### Available Scripts

```bash
# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests (if implemented)
npm test

# Lint code (if configured)
npm run lint
```

### Development Workflow

1. Make changes to source files in `src/`
2. The development server will automatically reload
3. Check browser console for errors
4. Test all features thoroughly
5. Build for production when ready

### Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── redux/         # State management
├── utils/         # Utility functions
├── App.jsx        # Main app component
└── index.jsx      # Entry point
```

### Adding New Features

1. Create components in `src/components/`
2. Add state management in `src/redux/`
3. Update routes in `src/App.jsx` if needed
4. Test thoroughly before committing

## Support

If you encounter issues not covered here:

1. Check the main [README.md](README.md) for detailed documentation
2. Search existing issues in the repository
3. Create a new issue with:
   - Your operating system
   - Node.js version (`node --version`)
   - npm version (`npm --version`)
   - Error messages
   - Steps to reproduce

## System Requirements

### Minimum
- **OS**: Windows 10+, macOS 10.14+, Ubuntu 18.04+
- **RAM**: 4GB
- **Storage**: 500MB free space
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

### Recommended
- **OS**: Windows 11, macOS 12+, Ubuntu 20.04+
- **RAM**: 8GB
- **Storage**: 1GB free space
- **Browser**: Latest Chrome or Firefox

---

Happy learning! 🎓✨