import React, { useState, useEffect } from 'react';
import { addCoins } from '../utils/coinUtils';
import { recordActivity } from '../utils/streakUtils';

const motivationalMessages = [
  "You're doing great! Keep going! 🌟",
  "Learning is a journey, not a destination. Enjoy the process! 📚",
  "Every expert was once a beginner. You've got this! 💪",
  "Your effort today is tomorrow's success! 🚀",
  "Believe in yourself and all that you are! ✨",
  "Progress over perfection. Keep learning! 📈",
  "You are capable of amazing things! 🎯",
  "One step at a time. You're doing amazing! 👣",
  "Your potential is limitless! Don't give up! 🔥",
  "Learning something new is a victory! 🏆",
  "Be proud of yourself for trying! 🌈",
  "You are stronger than your obstacles! 💫",
  "Keep your eyes on the prize! 👀",
  "Success is the sum of small efforts! 📊",
  "You've got the power to succeed! ⚡",
  "Every mistake makes you smarter! 🧠",
  "You're not alone in this journey! 🤝",
  "Today's hard work = Tomorrow's success! ⏰",
  "Never stop learning, never stop growing! 🌱",
  "You are worthy of great things! 👑"
];

export default function MotivationalMessages() {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [showGlow, setShowGlow] = useState(false);

  useEffect(() => {
    const message = motivationalMessages[currentMessage];
    let charIndex = 0;
    let timeoutId;

    if (isTyping) {
      const typeCharacter = () => {
        if (charIndex < message.length) {
          setDisplayedText(message.substring(0, charIndex + 1));
          charIndex++;
          timeoutId = setTimeout(typeCharacter, 50);
        } else {
          setIsTyping(false);
          setShowGlow(true);
        }
      };
      timeoutId = setTimeout(typeCharacter, 100);
    }

    return () => clearTimeout(timeoutId);
  }, [currentMessage, isTyping]);

  const nextMessage = () => {
    recordActivity(); // Track activity for streak
    addCoins(1); // small reward for engaging with messages
    setCurrentMessage((prev) => (prev + 1) % motivationalMessages.length);
    setDisplayedText('');
    setIsTyping(true);
    setShowGlow(false);
  };

  const previousMessage = () => {
    recordActivity(); // Track activity for streak
    addCoins(1);
    setCurrentMessage((prev) => (prev - 1 + motivationalMessages.length) % motivationalMessages.length);
    setDisplayedText('');
    setIsTyping(true);
    setShowGlow(false);
  };

  useEffect(() => {
    const autoSwitchInterval = setInterval(() => {
      if (!isTyping) {
        const delay = setTimeout(nextMessage, 5000);
        return () => clearTimeout(delay);
      }
    }, 7000);

    return () => clearInterval(autoSwitchInterval);
  }, [isTyping]);

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg">
      <div className={`relative min-h-32 bg-white rounded-xl p-8 border-2 transition-all duration-500 ${
        showGlow ? 'border-purple-400 shadow-xl shadow-purple-200' : 'border-purple-200'
      }`}>
        <p className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 min-h-24 flex items-center ${
          showGlow ? 'animate-pulse' : ''
        }`}>
          {displayedText || ' '}
          {isTyping && <span className="animate-blink">|</span>}
        </p>
      </div>

      <div className="flex justify-between items-center mt-6">
        <button
          onClick={previousMessage}
          className="px-6 py-3 bg-purple-500 text-white font-bold rounded-lg hover:bg-purple-600 transition-all transform hover:scale-105"
        >
          ← Previous
        </button>

        <div className="flex gap-2">
          {motivationalMessages.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentMessage(index);
                setDisplayedText('');
                setIsTyping(true);
                setShowGlow(false);
              }}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentMessage
                  ? 'bg-purple-600 w-6'
                  : 'bg-purple-300 hover:bg-purple-400'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextMessage}
          className="px-6 py-3 bg-purple-500 text-white font-bold rounded-lg hover:bg-purple-600 transition-all transform hover:scale-105"
        >
          Next →
        </button>
      </div>

      <div className="text-center mt-4 text-gray-600 text-sm">
        Message {currentMessage + 1} of {motivationalMessages.length}
      </div>
    </div>
  );
}
