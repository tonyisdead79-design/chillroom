import React, { useState, useRef, useEffect } from 'react';
import { addCoins } from '../utils/coinUtils';
import { recordActivity, getStreakInfo } from '../utils/streakUtils';

export default function StressBuster() {
  const [imageUrl, setImageUrl] = useState('null');
  const [punchCount, setPunchCount] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [streak, setStreak] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const imageInputRef = useRef(null);
  const dummyRef = useRef(null);

  const UNLOCK_REQUIREMENT = 1;

  // Check streak to see if feature is unlocked
  useEffect(() => {
    const checkUnlock = () => {
      const streakInfo = getStreakInfo();
      setStreak(streakInfo.streak);
      setIsUnlocked(streakInfo.streak >= UNLOCK_REQUIREMENT);
    };

    checkUnlock();
    const interval = setInterval(checkUnlock, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageUrl(event.target.result);
        setPunchCount(0);
        setFeedback('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePunch = (e) => {
    if (!imageUrl || imageUrl === 'null') {
      alert('Please upload an image first! 📸');
      return;
    }

    recordActivity(); // Track activity for streak
    // reward small coins for using stress buster
    addCoins(2);

    setIsShaking(true);
    setPunchCount(punchCount + 1);

    // Random feedback messages
    const feedbackMessages = [
      '💥 POW!',
      '⚡ BOOM!',
      '🔥 WHAM!',
      '💪 PUNCH!',
      '⭐ HIT!',
      '🎯 STRIKE!',
      '🌟 SMASH!',
      '💢 BAM!'
    ];

    setFeedback(feedbackMessages[Math.floor(Math.random() * feedbackMessages.length)]);

    // Reset shake animation
    setTimeout(() => {
      setIsShaking(false);
    }, 300);

    // Clear feedback after 1 second
    setTimeout(() => {
      setFeedback('');
    }, 1000);
  };

  return (
    <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 border-2 border-red-300">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-red-600 mb-2">💢 Stress Buster</h2>
        <p className="text-gray-700">Upload a photo and punch away your stress!</p>
      </div>

      {!isUnlocked ? (
        // Locked State
        <div className="text-center py-16">
          <div className="text-8xl mb-6">🔒</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Feature Locked</h3>
          <p className="text-gray-700 mb-4 text-lg">
            Build your learning streak to unlock the Stress Buster!
          </p>
          <div className="bg-red-100 border-2 border-red-400 rounded-xl p-6 mb-6">
            <p className="text-gray-800 font-bold text-lg">
              Current Streak: <span className="text-red-600">{streak}</span> / <span className="font-black">{UNLOCK_REQUIREMENT}</span>
            </p>
            <div className="w-full bg-gray-300 rounded-full h-4 mt-4">
              <div
                className="bg-red-500 h-4 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (streak / UNLOCK_REQUIREMENT) * 100)}%` }}
              />
            </div>
            <p className="text-gray-700 text-sm mt-3">
              Need {Math.max(0, UNLOCK_REQUIREMENT - streak)} more streak days
            </p>
          </div>
          <p className="text-gray-600">
            💡 Tip: Use other learning features daily to build your streak!
          </p>
        </div>
      ) : (
        // Unlocked Content
        <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="flex flex-col justify-center items-center space-y-6">
          <div className="w-full">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              📸 Upload Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              ref={imageInputRef}
              className="block w-full text-sm text-gray-600 
                file:mr-4 file:py-2 file:px-4 file:rounded-lg
                file:border-0 file:text-sm file:font-bold
                file:bg-red-600 file:text-white
                hover:file:bg-red-700 cursor-pointer"
            />
          </div>

          <div className="bg-white rounded-lg p-4 w-full text-center border-2 border-dashed border-red-300">
            {imageUrl && imageUrl !== 'null' ? (
              <p className="text-green-600 font-bold">✅ Image Ready to Punch!</p>
            ) : (
              <p className="text-gray-500">No image selected yet</p>
            )}
          </div>

          <div className="bg-red-100 rounded-lg p-4 w-full text-center">
            <p className="text-3xl font-bold text-red-600">{punchCount}</p>
            <p className="text-sm text-gray-700">Punches Thrown</p>
          </div>
        </div>

        {/* Dummy Section */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-full h-64 flex items-center justify-center">
            {/* Dummy Container */}
            <div
              ref={dummyRef}
              onClick={handlePunch}
              className={`relative w-48 h-48 rounded-full bg-red-500 cursor-pointer
                flex items-center justify-center overflow-hidden
                border-4 border-red-700 shadow-lg
                hover:bg-red-600 transition-all
                ${isShaking ? 'animate-bounce' : ''}
                `}
            >
              {imageUrl && imageUrl !== 'null' ? (
                <img
                  src={imageUrl}
                  alt="Dummy"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center text-white">
                  <p className="text-4xl mb-2">👤</p>
                  <p className="text-sm font-bold">DUMMY</p>
                </div>
              )}
            </div>

            {/* Feedback Text */}
            {feedback && (
              <div className="absolute top-0 text-4xl font-bold text-red-600 animate-pulse">
                {feedback}
              </div>
            )}
          </div>

          <button
            onClick={handlePunch}
            className="mt-8 px-8 py-3 bg-red-600 text-white font-bold rounded-lg
              hover:bg-red-700 transition-all transform hover:scale-105
              active:scale-95 shadow-lg"
          >
            👊 PUNCH! (Click Dummy or Button)
          </button>

          {punchCount > 0 && (
            <button
              onClick={() => {
                setPunchCount(0);
                setFeedback('');
                setImageUrl('null');
                if (imageInputRef.current) {
                  imageInputRef.current.value = '';
                }
              }}
              className="mt-4 px-6 py-2 bg-gray-400 text-white font-bold rounded-lg
                hover:bg-gray-500 transition-all"
            >
              🔄 Reset
            </button>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="mt-8 bg-yellow-50 rounded-lg p-4 border-2 border-yellow-300">
        <p className="text-sm text-gray-700">
          <span className="font-bold">💡 Tip:</span> This is a fun way to release stress! Click the dummy or upload a photo and punch away. The more you punch, the more you release! 🎯
        </p>
      </div>
        </>
      )}
    </div>
  );
}
