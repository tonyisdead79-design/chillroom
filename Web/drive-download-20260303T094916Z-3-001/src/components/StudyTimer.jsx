import React, { useState, useEffect, useRef } from 'react';
import { recordActivity } from '../utils/streakUtils';
import { addCoins } from '../utils/coinUtils';

export default function StudyTimer() {
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [breakTime, setBreakTime] = useState(false);
  const [breakMinutes, setBreakMinutes] = useState(0);
  const [showBreakAlert, setShowBreakAlert] = useState(false);
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  const STUDY_TIME = 25 * 60; // 25 minutes Pomodoro technique
  const BREAK_TIME = 5 * 60; // 5 minutes break

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => {
          if (prev === 59) {
            setMinutes(m => m + 1);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  // Check if should trigger break reminder
  useEffect(() => {
    const totalSeconds = minutes * 60 + seconds;
    
    // After 25 minutes of study - suggest break
    if (totalSeconds > 0 && totalSeconds % STUDY_TIME === 0 && isRunning && !breakTime) {
      triggerBreakReminder();
    }

    // After 5 minutes of break - back to study
    if (breakTime && seconds === 0 && minutes === BREAK_TIME / 60 && isRunning) {
      completeBreak();
    }
  }, [minutes, seconds, isRunning, breakTime]);

  const triggerBreakReminder = () => {
    setShowBreakAlert(true);
    setIsRunning(false);
    
    // Play notification sound
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }

    // Alert user
    alert('🎉 Great job studying! Time for a break! Take 5 minutes to rest. 💪');
  };

  const startBreak = () => {
    setBreakTime(true);
    setMinutes(0);
    setSeconds(0);
    setShowBreakAlert(false);
    setIsRunning(true);
    setSessions(sessions + 1);
  };

  const completeBreak = () => {
    setBreakTime(false);
    setMinutes(0);
    setSeconds(0);
    setIsRunning(false);
    alert('✨ Break is over! Ready to study again? Click Start to continue! 📚');
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
    if (!isRunning) {
      recordActivity(); // Track activity for streak
      addCoins(3); // reward starting a study session
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    setMinutes(0);
    setSeconds(0);
    setBreakTime(false);
    setShowBreakAlert(false);
    setBreakMinutes(0);
  };

  const skipBreak = () => {
    setBreakTime(false);
    setMinutes(0);
    setSeconds(0);
    setShowBreakAlert(false);
    setIsRunning(true);
  };

  const formatTime = (mins, secs) => {
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-lg">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="text-4xl">⏱️</span> Study Timer
      </h2>

      {/* Timer Display */}
      <div className={`bg-gradient-to-br ${
        breakTime 
          ? 'from-green-500 to-emerald-500' 
          : 'from-blue-500 to-cyan-500'
      } rounded-2xl p-12 text-center text-white mb-8 shadow-lg`}>
        <div className="text-6xl font-black mb-2 font-mono">{formatTime(minutes, seconds)}</div>
        <div className="text-2xl font-bold drop-shadow-md">
          {breakTime ? '☕ Break Time' : '📚 Study Time'}
        </div>
        <div className="text-sm mt-3 opacity-90">
          {breakTime 
            ? 'Relax and recharge yourself!' 
            : 'Stay focused on your learning!'}
        </div>
      </div>

      {/* Break Alert */}
      {showBreakAlert && (
        <div className="bg-yellow-100 border-4 border-yellow-400 rounded-xl p-6 mb-6 animate-pulse">
          <p className="text-center font-bold text-yellow-900 text-lg mb-4">
            ⏰ You've been studying for 25 minutes!
          </p>
          <p className="text-center text-yellow-800 mb-4">
            Time for a 5-minute break to recharge your mind! 🧠
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={startBreak}
              className="px-6 py-2 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-all"
            >
              ✅ Start Break
            </button>
            <button
              onClick={skipBreak}
              className="px-6 py-2 bg-gray-500 text-white font-bold rounded-lg hover:bg-gray-600 transition-all"
            >
              ⏭️ Skip Break
            </button>
          </div>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 text-center border-2 border-blue-300">
          <div className="text-3xl font-bold text-blue-600">{sessions}</div>
          <div className="text-sm text-gray-700 font-semibold">Study Sessions</div>
        </div>
        <div className="bg-white rounded-lg p-4 text-center border-2 border-blue-300">
          <div className="text-3xl font-bold text-blue-600">{Math.floor((minutes * 60 + seconds) / 60)}</div>
          <div className="text-sm text-gray-700 font-semibold">Minutes Studied</div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <button
          onClick={toggleTimer}
          className={`px-6 py-4 font-bold text-lg rounded-lg transition-all transform hover:scale-105 text-white ${
            isRunning
              ? 'bg-red-500 hover:bg-red-600'
              : 'bg-green-500 hover:bg-green-600'
          } shadow-lg`}
        >
          {isRunning ? '⏸️ Pause' : '▶️ Start'}
        </button>

        <button
          onClick={resetTimer}
          className="px-6 py-4 font-bold text-lg rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition-all transform hover:scale-105 shadow-lg"
        >
          🔄 Reset
        </button>

        <div className="text-center">
          <p className="text-gray-700 font-semibold">Pomodoro Technique</p>
          <p className="text-sm text-gray-600">25 min study + 5 min break</p>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-100 rounded-lg p-4 border-l-4 border-blue-500">
        <p className="text-blue-900 font-semibold">💡 Study Tips:</p>
        <ul className="text-blue-800 text-sm mt-2 space-y-1">
          <li>✓ Use the Pomodoro Technique: 25 min focus + 5 min break</li>
          <li>✓ Keep your phone away during study time</li>
          <li>✓ Take breaks to avoid burnout</li>
          <li>✓ Stay hydrated and get good sleep</li>
        </ul>
      </div>

      {/* Hidden audio element for notification */}
      <audio ref={audioRef} src="data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA==" />
    </div>
  );
}
