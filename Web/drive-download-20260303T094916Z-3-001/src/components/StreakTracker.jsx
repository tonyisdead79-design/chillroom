import React, { useState, useEffect } from 'react';
import { getStreakInfo, resetStreak as resetStreakUtil } from '../utils/streakUtils';

export default function StreakTracker() {
  const [streak, setStreak] = useState(0);
  const [todayActivityRecorded, setTodayActivityRecorded] = useState(false);
  const [milestone, setMilestone] = useState(null);

  // Load streak data from localStorage
  useEffect(() => {
    const loadStreak = () => {
      const streakInfo = getStreakInfo();
      setStreak(streakInfo.streak);
      setTodayActivityRecorded(streakInfo.activityTodayRecorded);

      // Check for milestone
      if (streakInfo.streak > 0) {
        if (streakInfo.streak % 100 === 0) {
          setMilestone(`${streakInfo.streak} days! You're a learning machine! 🚀`);
        } else if (streakInfo.streak % 30 === 0) {
          setMilestone(`${streakInfo.streak} days! A whole month of consistency! 🏆`);
        } else if (streakInfo.streak % 7 === 0) {
          setMilestone(`${streakInfo.streak} days! That's a full week! 🎊`);
        }
      }
    };

    loadStreak();

    // Poll every second to check if activity has been recorded
    const interval = setInterval(loadStreak, 1000);
    return () => clearInterval(interval);
  }, []);

  const resetStreak = () => {
    if (window.confirm('Are you sure you want to reset your streak? 😢')) {
      resetStreakUtil();
      setStreak(0);
      setTodayActivityRecorded(false);
      setMilestone(null);
    }
  };

  const getMilestoneColor = (days) => {
    if (days >= 100) return 'from-red-500 to-yellow-500';
    if (days >= 30) return 'from-yellow-500 to-orange-500';
    if (days >= 7) return 'from-blue-500 to-cyan-500';
    return 'from-green-500 to-emerald-500';
  };

  return (
    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 shadow-lg">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="text-4xl">🔥</span> Learning Streak
      </h2>

      <div className={`relative bg-gradient-to-br ${getMilestoneColor(streak)} rounded-2xl p-12 text-center text-white mb-8 transition-all duration-500`}>
        <div className="text-7xl font-black mb-2 drop-shadow-lg">{streak}</div>
        <div className="text-2xl font-bold drop-shadow-md">Day Streak</div>
        {streak > 0 && (
          <div className="text-sm mt-3 opacity-90">
            Keep it going! Don't break the chain! 💪
          </div>
        )}
      </div>

      {milestone && (
        <div className="bg-yellow-100 border-4 border-yellow-400 rounded-xl p-4 mb-6 animate-bounce">
          <p className="text-center font-bold text-yellow-900 text-lg">{milestone}</p>
        </div>
      )}

      <div className="mb-6 p-4 bg-blue-100 rounded-xl border-2 border-blue-400">
        <p className="text-blue-900 font-bold text-center">
          {todayActivityRecorded 
            ? '✅ You\'ve used the platform today! Streak earned!' 
            : '⏳ Use any feature to record your learning activity today'}
        </p>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-3">📊 Activity Counts:</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-white rounded-lg p-4 border-2 border-orange-300 text-center">
            <p className="text-2xl mb-1">🎵</p>
            <p className="text-sm font-bold text-gray-700">Play Nature Sounds</p>
          </div>
          <div className="bg-white rounded-lg p-4 border-2 border-purple-300 text-center">
            <p className="text-2xl mb-1">💭</p>
            <p className="text-sm font-bold text-gray-700">Read Motivational Messages</p>
          </div>
          <div className="bg-white rounded-lg p-4 border-2 border-red-300 text-center">
            <p className="text-2xl mb-1">💢</p>
            <p className="text-sm font-bold text-gray-700">Use Stress Buster</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 text-center border-2 border-orange-200">
          <div className="text-2xl font-bold text-orange-600">{streak}</div>
          <div className="text-sm text-gray-600">Days</div>
        </div>
        <div className="bg-white rounded-lg p-4 text-center border-2 border-orange-200">
          <div className="text-2xl font-bold text-orange-600">{Math.ceil(streak / 7)}</div>
          <div className="text-sm text-gray-600">Weeks</div>
        </div>
        <div className="bg-white rounded-lg p-4 text-center border-2 border-orange-200">
          <div className="text-2xl font-bold text-orange-600">{todayActivityRecorded ? '✓' : '-'}</div>
          <div className="text-sm text-gray-600">Today</div>
        </div>
      </div>

      <button
        onClick={resetStreak}
        className="w-full p-4 rounded-xl font-bold text-lg bg-red-500 text-white hover:bg-red-600 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
      >
        🔄 Reset Streak
      </button>

      <div className="mt-6 p-4 bg-orange-100 rounded-lg border-l-4 border-orange-500">
        <p className="text-orange-900 font-semibold">💡 How to Earn Your Streak:</p>
        <p className="text-orange-800 text-sm mt-1">
          Simply use any learning feature: play nature sounds, read motivational messages, or use the stress buster. Each day you use at least one feature, your streak grows! Just maintain consistency – no streaks break until you miss a full day.
        </p>
      </div>
    </div>
  );
}
