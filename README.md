# Course Progress Tracker

A comprehensive, advanced course progress tracker built with React, Redux Toolkit, and Material UI. Features a modern interface with powerful learning analytics, study session tracking, and personalized note-taking capabilities.

## Features

### Core Features
- **Course Curriculum View**: Organized modules and lessons with accordion layout
- **Progress Tracking**: Visual progress bar and completion statistics
- **Persistent Storage**: All data saved to localStorage with automatic persistence
- **Dark/Light Mode**: Seamless theme switching with custom color palette

### Advanced Features
- **Search & Filter**: Real-time search through lessons and modules
- **Personal Notes**: Add detailed notes to any lesson
- **Bookmark System**: Mark important lessons for quick access
- **Difficulty Rating**: Rate lesson difficulty (1-5 stars)
- **Study Session Timer**: Track time spent on each lesson with start/stop functionality
- **Resource Management**: Attach links and resources to lessons
- **Learning Analytics**: Comprehensive progress statistics and insights
- **Study Session History**: View past study sessions with duration tracking

## Tech Stack

- **Frontend**: React 18 with Hooks
- **State Management**: Redux Toolkit
- **UI Framework**: Material UI (MUI)
- **Build Tool**: Vite
- **Persistence**: localStorage API
- **Styling**: Material UI Theme with custom color palette

## Color Palette

The application uses a carefully designed color scheme:
- **Primary**: `#EE7545` (Orange)
- **Secondary**: `#3B5991` (Blue)
- **Accent**: `#E4C453` (Gold)
- **Success**: `#54A73B` (Green)
- **Info**: `#0366DA` (Blue)
- **Warning**: `#E4C453` (Gold)
- **Error**: `#E1303B` (Red)
- **Neutral**: `#777777` (Gray)

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16 or higher) - [Download from nodejs.org](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** package manager
- **Git** (optional, for cloning the repository)

### Checking Prerequisites

You can verify your installations by running these commands in your terminal:

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check if git is installed (optional)
git --version
```

## Quick Start

### Option 1: Clone and Run (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd course-progress-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)
   - The app will automatically reload when you make changes

### Option 2: Download and Run

1. **Download the project files**
   - Download the ZIP file from the repository
   - Extract it to your desired location

2. **Navigate to the project directory**
   ```bash
   cd path/to/course-progress-tracker
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

## Setup Scripts

This project includes cross-platform setup helpers:

### Windows

Run the provided batch file:

```cmd
setup.bat
```

This script checks for Node.js and npm, installs dependencies, and guides you through setup.

### macOS / Linux

Open a terminal in the project folder and run:

```bash
chmod +x setup.sh
./setup.sh
```

The shell script performs the same prerequisite checks and installs dependencies.

### Additional Guide

For more detailed local setup instructions, see `SETUP_GUIDE.md`.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally

## Usage

### Basic Usage
1. View your course curriculum in the organized module structure
2. Check off completed lessons to track progress
3. Monitor your overall progress with the visual progress bar

### Advanced Features
1. **Search**: Use the search bar to quickly find specific lessons
2. **Lesson Details**: Click the info icon on any lesson to access advanced features
3. **Notes**: Add personal notes, key points, or reminders
4. **Bookmarks**: Mark important lessons with the bookmark icon
5. **Difficulty Rating**: Rate lessons to track your learning curve
6. **Study Timer**: Start a study session for focused learning time tracking
7. **Resources**: Add helpful links and resources to lessons
8. **Analytics**: Switch to the Analytics tab for detailed learning insights

## Data Structure

Each lesson contains:
```javascript
{
  id: number,
  title: string,
  completed: boolean,
  notes: string,
  bookmarked: boolean,
  difficulty: number (1-5),
  timeSpent: number (seconds),
  lastAccessed: string (ISO date),
  resources: array of resource objects
}
```

## Troubleshooting

### Common Issues

**Port already in use**
```bash
# Kill process using port 5173
npx kill-port 5173

# Or specify a different port
npm run dev -- --port 3000
```

**Node version issues**
```bash
# Check your Node version
node --version

# If using nvm, switch to a compatible version
nvm use 18
```

**Dependencies installation fails**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Build fails**
```bash
# Clear Vite cache
npx vite --clear

# Rebuild
npm run build
```

### Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

### Performance Tips

- The app uses localStorage for data persistence
- All data is stored locally in your browser
- No internet connection required after initial load
- Data persists between browser sessions

## Project Structure

```
course-progress-tracker/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── CourseList.jsx
│   │   ├── ModuleAccordion.jsx
│   │   ├── LessonItem.jsx
│   │   ├── LessonDetails.jsx
│   │   ├── StudyTimer.jsx
│   │   ├── Analytics.jsx
│   │   └── ThemeToggle.jsx
│   ├── pages/
│   │   └── Dashboard.jsx
│   ├── redux/
│   │   ├── store.js
│   │   └── progressSlice.js
│   ├── utils/
│   │   ├── storage.js
│   │   └── calculateProgress.js
│   ├── App.jsx
│   └── index.jsx
├── setup.bat
├── package.json
├── vite.config.js
├── README.md
└── .gitignore
```

## Future Enhancements

- **Multi-course Support**: Handle multiple courses simultaneously
- **Data Export/Import**: Backup and restore progress data
- **Study Reminders**: Notification system for consistent learning
- **Progress Sharing**: Share achievements with others
- **Offline PWA**: Installable web app with offline capabilities
- **Backend Integration**: Sync data across devices
- **Achievement System**: Gamification with badges and rewards
- **Study Streaks**: Track consecutive learning days
- **Performance Analytics**: Detailed time and progress charts

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Add comments for complex logic
- Test all new features thoroughly
- Update documentation as needed
- Ensure responsive design works on all screen sizes

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#troubleshooting) section
2. Search existing issues in the repository
3. Create a new issue with detailed information about your problem
4. Include your operating system, Node.js version, and browser information

## Changelog

### Version 1.0.0
- Initial release with core functionality
- Advanced features: search, notes, bookmarks, analytics
- Dark/light theme support
- Study session tracking
- Resource management

This project is open source and available under the MIT License.
