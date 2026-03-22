import React, { useState, useRef, useEffect } from 'react';
import { soundOptions } from './NatureSound';
import { addCoins } from '../utils/coinUtils';

export default function SoundSelector({ onSoundSelected }) {
  const [selectedSound, setSelectedSound] = useState(null);
  const audioRef = useRef(null);
  const [volume, setVolume] = useState(0.5);

  useEffect(() => {
    return () => {
      // Cleanup: stop audio when component unmounts
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const playSound = (soundId) => {
    const sound = soundOptions.find(s => s.id === soundId);
    if (!sound || !sound.file) return;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio(sound.file);
    audio.volume = volume;
    audio.loop = true;
    audio.play().catch(e => console.warn('Audio play error:', e));
    audioRef.current = audio;
  };

  const handleSelect = (soundId) => {
    setSelectedSound(soundId);
    addCoins(2);
    playSound(soundId);
  };

  const handleRandom = () => {
    const random = soundOptions[Math.floor(Math.random() * soundOptions.length)];
    if (random) {
      setSelectedSound(random.id);
      addCoins(2);
      playSound(random.id);
    }
  };

  const handleNext = () => {
    if (!selectedSound) return;
    // Stop the preview audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    onSoundSelected(selectedSound);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 overflow-y-auto touch-pan-y py-10"
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      <div className="bg-white rounded-3xl p-12 shadow-2xl max-w-3xl w-full mx-4 max-h-[calc(100vh-6rem)] overflow-y-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            🎧 Chọn âm thanh cho phiên học
          </h2>
          <p className="text-gray-600 text-lg">
            Hãy chọn 1 âm thanh mà bạn thích, hoặc bấm random bên trái
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {soundOptions.map(sound => (
            <button
              key={sound.id}
              onClick={() => handleSelect(sound.id)}
              className={`p-6 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                selectedSound === sound.id
                  ? 'bg-blue-600 text-white shadow-xl scale-105 animate-pulse'
                  : 'bg-white text-gray-700 border-2 border-blue-200 hover:border-blue-400'
              }`}
            >
              {sound.name}
            </button>
          ))}
        </div>

        {selectedSound && (
          <div className="bg-gray-100 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700 font-semibold">Volume</span>
              <span className="text-blue-600 font-bold">{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        )}

        <div className="flex justify-between items-center">
          <button
            onClick={handleRandom}
            className="text-sm text-gray-600 hover:text-gray-800"
          >
            🎲 Random
          </button>

          <button
            onClick={handleNext}
            disabled={!selectedSound}
            className={`px-8 py-3 rounded-lg font-bold text-lg transition-all transform hover:scale-105 ${
              selectedSound
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg active:scale-95'
                : 'bg-gray-300 text-gray-600 cursor-not-allowed'
            }`}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
