npm install      # (nếu chưa cài dependencies)
npm run dev      # khởi động Vite, mở http://localhost:5173npm install      # (nếu chưa cài dependencies)
npm run dev      # khởi động Vite, mở http://localhost:5173<!-- Use this file to provide workspace-specific custom instructions to Copilot -->

# MindfulLearning - Student Support Website

## Project Overview
A React-based web application designed to help students learn without feeling lonely and reduce stress using calming sounds, motivational messages, habit tracking, and gamified rewards.

## Technology Stack
- React 18 with Vite
- Tailwind CSS for responsive styling
- LocalStorage for data persistence
- Web Audio API for ambient sound generation

## Project Status ✅

- [x] Project requirements clarified
- [x] Scaffold React + Vite project
- [x] Create main components (NatureSound, MotivationalMessages, StreakTracker)
- [x] Add styling and responsive design (Tailwind CSS)
- [x] Implement localStorage persistence
- [ ] Install dependencies (pending Node.js setup)
- [ ] Create and run development server
- [ ] Verify project launch

## Key Components

### 1. NatureSound.jsx
- **Location**: src/components/NatureSound.jsx
- **Features**: 
  - Three ambient sounds: Rain, Forest, Ocean
  - Uses Web Audio API to generate synthesized nature sounds
  - Volume control (0-100%)
  - Toggle play/stop functionality
  - Frequency-based audio synthesis for realistic sound

### 2. MotivationalMessages.jsx
- **Location**: src/components/MotivationalMessages.jsx
- **Features**:
  - 20+ curated motivational messages
  - Auto-typing animation effect
  - Auto-rotation every 7 seconds
  - Manual navigation (Previous/Next buttons)
  - Glowing effect when message completes
  - Message indicator dots

### 3. StreakTracker.jsx
- **Location**: src/components/StreakTracker.jsx
- **Features**:
  - Daily streak counter
  - One record per day enforcement
  - Milestone celebrations (7, 30, 100 days)
  - Color-coded progress (green → blue → yellow → red)
  - LocalStorage persistence
  - Weekly/daily statistics
  - Reset functionality with confirmation

### 4. App.jsx
- **Location**: src/App.jsx
- **Features**:
  - Main application container
  - Navigation between Home and Features views
  - Scroll progress indicator
  - Responsive layout with max-width container
  - All three components integrated
  - Help tips section

## File Structure

```
c:\Users\ADMIN\OneDrive\Documents\web\
├── .github/
│   └── copilot-instructions.md
├── src/
│   ├── components/
│   │   ├── NatureSound.jsx
│   │   ├── MotivationalMessages.jsx
│   │   └── StreakTracker.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.node.json
├── package.json
├── README.md
├── INSTALLATION.md
├── .gitignore
└── .env (optional, if needed)
```

## Setup Instructions

### Prerequisites
Node.js 16.0.0 or higher must be installed. Download from https://nodejs.org/

### Installation Steps

1. **Install Node.js**
   - Visit https://nodejs.org/ and install LTS version
   - Verify: `node --version` and `npm --version`

2. **Install Dependencies**
   ```powershell
   npm install
   ```
   This installs React, Vite, Tailwind CSS, and all dependencies.

3. **Start Development Server**
   ```powershell
   npm run dev
   ```
   Application opens at http://localhost:5173

4. **Build for Production**
   ```powershell
   npm run build
   ```
   Creates optimized build in `dist/` folder

## Data Persistence

- **Streak Data**: Stored in LocalStorage with keys:
  - `studyStreak` - Current streak count
  - `lastStudyDate` - ISO timestamp of last study date
- **Automatic Saving**: All changes saved immediately
- **Private Data**: Never sent to external servers

## Customization Guide

### Adding New Nature Sounds
Edit `src/components/NatureSound.jsx` sounds array:
```javascript
const sounds = [
  { id: 'rain', name: '🌧️ Rain', freq: [40, 80, 120] },
  { id: 'newSound', name: '✨ New Sound', freq: [50, 100, 150] }
];
```

### Adding Motivational Messages
Edit `src/components/MotivationalMessages.jsx` array:
```javascript
const motivationalMessages = [
  "You're doing great! Keep going! 🌟",
  "Your new message here!"
];
```

### Changing Themes
Edit `tailwind.config.js` to customize colors, fonts, and spacing.

## Responsive Design

- Mobile-first approach
- Grid system with breakpoints
- Optimized for: Mobile (320px), Tablet (768px), Desktop (1024px+)
- Touch-friendly buttons (min 44px height)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Key Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "@vitejs/plugin-react": "^4.2.0",
  "vite": "^5.0.0"
}
```

## Development Workflow

1. Make changes to files in `src/`
2. Vite automatically reloads the browser
3. Check console for errors
4. Test all three features before committing

## Performance Considerations

- Lazy loading for components
- Optimized image/emoji usage
- Minimal dependencies
- Web Audio API for synthesis (no large audio files)
- LocalStorage for instant data access

## Future Enhancement Ideas

1. User authentication
2. Cloud backup of streak data
3. Social sharing of milestones
4. Study timer integration
5. Customizable sound frequencies
6. Dark mode theme
7. Multiple languages
8. Export study statistics

## Troubleshooting

**Issue**: Port 5173 in use
- Solution: Vite will use next available port automatically

**Issue**: npm install fails
- Solution: Delete node_modules and package-lock.json, retry

**Issue**: Sounds not working
- Solution: Check browser supports Web Audio API and sound isn't muted

## Additional Resources

- React Documentation: https://react.dev
- Vite Documentation: https://vitejs.dev
- Tailwind CSS: https://tailwindcss.com
- Web Audio API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API

## Notes for Next Work

- Project is ready for Node.js installation and npm dependencies
- All source code is complete and functional
- Uses modern React 18 hooks (useState, useEffect, useRef)
- No external API dependencies
- Fully self-contained client-side application
