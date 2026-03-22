import React, { useState } from 'react';
import { addCoins } from '../utils/coinUtils';

export default function MoodSelector({ onMoodSelected }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const moods = [
    { id: 'happy', emoji: '😊', label: 'Happy', color: 'from-yellow-400 to-yellow-500' },
    { id: 'excited', emoji: '🤩', label: 'Excited', color: 'from-pink-400 to-pink-500' },
    { id: 'calm', emoji: '😌', label: 'Calm', color: 'from-blue-400 to-blue-500' },
    { id: 'tired', emoji: '😴', label: 'Tired', color: 'from-purple-400 to-purple-500' },
    { id: 'stressed', emoji: '😰', label: 'Stressed', color: 'from-orange-400 to-orange-500' },
    { id: 'motivated', emoji: '💪', label: 'Motivated', color: 'from-green-400 to-green-500' },
    { id: 'neutral', emoji: '😐', label: 'Neutral', color: 'from-gray-400 to-gray-500' },
    { id: 'confused', emoji: '🤔', label: 'Confused', color: 'from-indigo-400 to-indigo-500' }
  ];

  const moodMessages = {
    happy: {
      title: '😊 Tuyệt vời!',
      message: '✨ Tiếng cười của bạn là năng lượng tốt nhất để học tập!'
    },
    excited: {
      title: '🤩 Tuyệt diệu!',
      message: '⚡ Năng lượng của bạn thật tuyệt vời - hãy khai thác nó!'
    },
    calm: {
      title: '😌 Bình yên',
      message: '🧘 Trạng thái yên bình này tuyệt vời cho tập trung!'
    },
    tired: {
      title: '😴 Mệt mỏi',
      message: '💤 Hãy lắng nghe cơ thể bạn - được phép nghỉ ngơi!'
    },
    stressed: {
      title: '😰 Căng thẳng',
      message: '🫂 Bạn không đơn độc - hãy thở sâu và bình tĩnh!'
    },
    motivated: {
      title: '💪 Quyết tâm',
      message: '🔥 Sự quyết tâm của bạn là điều tuyệt vời nhất!'
    },
    neutral: {
      title: '😐 Bình thường',
      message: '☀️ Những ngày bình thường cũng là cơ hội tốt để học!'
    },
    confused: {
      title: '🤔 Bối rối',
      message: '💡 Bối rối là bước đầu tiên của hiểu biết!'
    }
  };

  const handleMoodSelect = (moodId) => {
    setSelectedMood(moodId);
  };

  const handleNext = () => {
    if (!selectedMood) {
      alert('Please select your mood! 🎯');
      return;
    }

    // Award coins for selecting mood
    addCoins(5);

    // Mark as shown and pass mood to parent
    setIsAnimating(true);
    setTimeout(() => {
      onMoodSelected(selectedMood);
    }, 500);
  };

  const currentMoodMessages = selectedMood ? moodMessages[selectedMood] : null;

  return (
    <div
      className={`fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 overflow-y-auto touch-pan-y py-10 transition-opacity duration-500 ${
        isAnimating ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      <div className={`bg-white rounded-3xl p-12 shadow-2xl max-w-3xl w-full mx-4 max-h-[calc(100vh-6rem)] overflow-y-auto transform transition-all duration-500 ${
        isAnimating ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
      }`}>
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            ☁️ Chill Room
          </h1>
          <h2 className="text-3xl font-bold text-gray-800">
            Hôm nay bạn thế nào? 😊
          </h2>
          <p className="text-gray-600 text-lg mt-3">
            Chọn cảm xúc của bạn để bắt đầu hành trình học tập
          </p>
        </div>

        {/* Mood Selection Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {moods.map(mood => (
            <button
              key={mood.id}
              onClick={() => handleMoodSelect(mood.id)}
              className={`group relative p-6 rounded-2xl transition-all transform hover:scale-110 ${
                selectedMood === mood.id
                  ? `bg-gradient-to-br ${mood.color} text-white shadow-lg scale-110`
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
              }`}
            >
              <div className="text-5xl mb-2 group-hover:scale-125 transition-transform">
                {mood.emoji}
              </div>
              <p className="text-sm font-semibold">{mood.label}</p>
              
              {/* Selected checkmark */}
              {selectedMood === mood.id && (
                <div className="absolute top-2 right-2 bg-white rounded-full p-1">
                  <div className="text-green-500 text-xl">✓</div>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Selection Display with Comfort Message */}
        {selectedMood && currentMoodMessages && (
          <div className={`bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 mb-8 border-2 border-blue-200 animate-pulse`}>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {currentMoodMessages.title}
              </h3>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <p className="text-gray-700 font-medium text-lg">{currentMoodMessages.message}</p>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-600">
            <p>💡 Hãy bắt đầu hành trình học tập của bạn!</p>
          </div>
          
          <button
            onClick={handleNext}
            disabled={!selectedMood}
            className={`px-8 py-3 rounded-lg font-bold text-lg transition-all transform hover:scale-105 ${
              selectedMood
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg active:scale-95'
                : 'bg-gray-300 text-gray-600 cursor-not-allowed'
            }`}
          >
            Next →
          </button>
        </div>

        {/* Info */}
        <p className="text-center text-gray-500 text-sm mt-6">
          ✨ Bạn sẽ nhận 5 coins để đổi lấy phần thưởng
        </p>
      </div>
    </div>
  );
}
