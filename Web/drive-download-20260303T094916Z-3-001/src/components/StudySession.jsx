import React, { useState, useEffect, useRef } from 'react';
import { soundOptions } from './NatureSound';
import { addCoins } from '../utils/coinUtils';
import { recordActivity } from '../utils/streakUtils';

export default function StudySession({ selectedImage, selectedImageFile, selectedSound, onFinish }) {
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour in seconds
  const [isBreak, setIsBreak] = useState(false);
  const [breakTimeLeft, setBreakTimeLeft] = useState(600); // 10 minutes
  const [showBreakNotification, setShowBreakNotification] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef(null);
  const intervalRef = useRef(null);
  const sessionStartTimeRef = useRef(Date.now());
  const breakTimeAccumulatedRef = useRef(0);

  // Get image and sound details
  const imageOptions = [
    { id: 'img1', name: '1', file: '/1.jpg' },
    { id: 'img2', name: '2', file: '/2.jpg' },
    { id: 'img3', name: '3', file: '/3.jpg' },
    { id: 'img4', name: '4', file: '/4.jpg' },
    { id: 'img5', name: '5', file: '/5..jpg' },
    { id: 'img6', name: '6', file: '/6.jpg' },
    { id: 'img7', name: 'Tải xuống', file: '/tải xuống.jpg' },
    { id: 'img8', name: 'Space', file: '/z7582027879754_13af7d89a4a5dd9c527c1b4df5b14c5b.jpg' }
  ];

  const selectedImageData = imageOptions.find(img => img.id === selectedImage);
  const selectedSoundData = soundOptions.find(snd => snd.id === selectedSound);
  const backgroundImage = selectedImageFile || selectedImageData?.file;
  // Start playing sound
  useEffect(() => {
    if (selectedSoundData && selectedSoundData.file) {
      // Create a fresh audio instance
      const audio = new Audio(selectedSoundData.file);
      audio.volume = volume;
      audio.loop = true;
      audio.play().catch(e => console.warn('Audio play error:', e));
      audioRef.current = audio;
      recordActivity();
      addCoins(5);
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSoundData]);

  // Sync volume changes to the playing audio
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Save study time to localStorage
  const saveStudyTime = () => {
    const totalElapsedSeconds = Math.floor((Date.now() - sessionStartTimeRef.current) / 1000);
    const actualStudySeconds = totalElapsedSeconds - breakTimeAccumulatedRef.current;
    const studyMinutes = Math.floor(actualStudySeconds / 60);

    if (studyMinutes > 0) {
      const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
      const existingStats = JSON.parse(localStorage.getItem('studyStats') || '{}');
      
      // Add today's study time (accumulate if already studied today)
      existingStats[today] = (existingStats[today] || 0) + studyMinutes;
      
      localStorage.setItem('studyStats', JSON.stringify(existingStats));
      console.log(`Saved ${studyMinutes} minutes for ${today}`);
    }
  };

  // Timer logic
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (isBreak) {
        setBreakTimeLeft(prev => {
          if (prev <= 1) {
            setIsBreak(false);
            setShowBreakNotification(false);
            breakTimeAccumulatedRef.current += 600; // Add 10 minutes to break time
            return 600;
          }
          return prev - 1;
        });
      } else {
        setTimeLeft(prev => {
          if (prev <= 1) {
            if (audioRef.current) {
              audioRef.current.pause();
            }
            saveStudyTime(); // Save before finishing
            onFinish?.();
            return 0;
          }

          // Check if 30 minutes have passed (1800 seconds)
          if (prev === 1800 && !showBreakNotification) {
            setShowBreakNotification(true);
            setIsBreak(true);
            setBreakTimeLeft(600);
          }

          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isBreak, showBreakNotification, onFinish]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatBreakTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-black/25" />

      <div className="relative z-10 w-full max-w-5xl px-4 py-8">
        {!isBreak ? (
          <>
            <h2 className="text-4xl font-bold text-white mb-8">🎓 Học Tập</h2>

            <div className="bg-black/30 rounded-3xl p-10 mb-8 border border-white/30">
              <p className="text-white text-lg mb-4">⏱️ Thời gian học</p>
              <div className="text-7xl font-bold text-white font-mono tracking-wider">
                {formatTime(timeLeft)}
              </div>
            </div>

            {/* Sound info */}
            {selectedSoundData && (
              <div className="text-white text-lg mb-6">
                <p>🎵 {selectedSoundData.name}</p>
              </div>
            )}

            {/* Volume control */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 mb-6 max-w-md mx-auto">
              <div className="flex items-center justify-between text-white mb-2">
                <span className="text-sm">Âm lượng</span>
                <span className="text-sm font-semibold">{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full h-2 bg-white/40 rounded-lg accent-white"
              />
            </div>

            {/* Progress */}
            <div className="text-white text-sm mt-8 opacity-90">
              <p>Bạn đã học: {(1800 - timeLeft) > 0 ? formatTime(1800 - timeLeft) : '0:00:00'}</p>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-5xl font-bold text-white mb-8 animate-bounce">☕ Nghỉ Ngơi</h2>

            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-12 mb-8 shadow-2xl">
              <p className="text-white text-lg mb-4">Hãy nghỉ ngơi 10 phút!</p>
              <div className="text-7xl font-bold text-white font-mono tracking-wider">
                {formatBreakTime(breakTimeLeft)}
              </div>
            </div>

            <p className="text-white text-lg mt-6">💪 Chuẩn bị tiếp tục học tập...</p>
          </>
        )}
      </div>

      {/* Close button */}
      <button
        onClick={() => {
          saveStudyTime();
          onFinish();
        }}
        className="absolute top-6 right-6 z-20 bg-white bg-opacity-20 hover:bg-opacity-40 text-white px-6 py-3 rounded-lg font-semibold transition-all"
      >
        ✕ Kết thúc
      </button>
    </div>
  );
}
