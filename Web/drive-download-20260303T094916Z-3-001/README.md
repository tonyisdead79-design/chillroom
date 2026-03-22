# MindfulLearning - Student Support Website

A React-based web application designed to help students learn without feeling lonely and reduce stress through calming sounds, motivational messages, habit tracking, and rewards. Use the top navigation bar to switch between Home, Features overview, and a dedicated Nature Sounds page.

## 🌟 Features

### 🎵 Nature Sounds

*(Available on its own page via the "Nature Sounds" link in the header.)*
- **Rain**: Calming white noise effect for focused learning
- **Forest**: Natural ambient environment with multiple frequencies
- **Ocean**: Soothing ocean waves for deep concentration
- Volume control to customize audio levels
- Seamless sound switching without interruption

### 💭 Motivational Messages
- 20+ inspiring messages curated specifically for students
- Auto-typing animation for engaging presentation
- Auto-rotation every 7 seconds to keep messages fresh
- Manual navigation to browse messages at your pace
- Glowing effect when message is complete
- Combats loneliness with constant positive reinforcement

### 🔥 Daily Streak Tracker
- Track consecutive study days to build strong habits
- One record per day system to prevent manipulation
- Milestone celebrations (7 days, 30 days, 100 days)
- Progress statistics (current days, weeks)
- LocalStorage persistence - data automatically saves
- Visual feedback with color-coded progress bars

## 💻 Technology Stack

- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Web Audio API** - For nature sound generation
- **LocalStorage** - For persistent data storage
- **JavaScript ES6+** - Modern JavaScript

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mindful-learning
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
mindful-learning/
├── src/
│   ├── components/
│   │   ├── NatureSound.jsx       # Sound player component
│   │   ├── MotivationalMessages.jsx  # Message carousel
│   │   └── StreakTracker.jsx      # Daily streak counter
│   ├── App.jsx                    # Main app component
│   ├── App.css                    # App styles
│   ├── index.css                  # Global styles
│   └── main.jsx                   # Entry point
├── public/                        # Static assets
├── index.html                     # HTML template
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Tailwind configuration
├── postcss.config.js              # PostCSS configuration
├── tsconfig.json                  # TypeScript config
├── package.json                   # Dependencies
└── README.md                      # This file
```

## 🎯 How It Works

MindfulLearning combines calming audio, motivational content, and gamified habit tracking to create an engaging study environment. Enjoy sounds, collect coins, unlock rewards, and watch your streak grow!
## 💾 Data Persistence

All data is stored locally in your browser using LocalStorage:
- Study streak count
- Last study date
- (Future) User preferences

No data is sent to external servers - everything stays on your device.

## 🎨 Customization

### Adding More Nature Sounds

Edit `src/components/NatureSound.jsx`:
```javascript
const sounds = [
  { id: 'rain', name: '🌧️ Rain', freq: [40, 80, 120] },
  // Add new sound here
];
```

### Adding Motivational Messages

Edit `src/components/MotivationalMessages.jsx`:
```javascript
const motivationalMessages = [
  "Your existing message",
  "Add new message here",
];
```

### Changing Colors

All colors use Tailwind CSS. Edit `tailwind.config.js` to customize the theme.

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators for all buttons
- Color contrast compliance

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Report issues
2. Suggest features
3. Submit pull requests

## 💚 Support Mental Health

If you're struggling with stress or loneliness, please reach out to:
- School counselor
- Mental health professional
- Crisis helpline in your country

Learning should be enjoyable, not isolating. Take care of yourself! 💙

## 🙏 Credits

Created with love for students everywhere. May you find focus, motivation, and joy in your learning journey.

---

**Made with 💖 to help students thrive**
