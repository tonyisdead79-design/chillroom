import React, { useState, useEffect, useRef } from 'react';
import { addCoins } from '../utils/coinUtils';
import { recordActivity } from '../utils/streakUtils';

export const soundOptions = [
  { id: 'sound1', name: '🌧️ Rain', type: 'noise', file: '/snaptt.me-22817643.m4a' },
  { id: 'sound2', name: '🌊 Ocean Waves', type: 'wave', freq: [45, 60, 65], file: '/TikVid.io_6836717400059170054.mp3' },
  { id: 'sound3', name: '🌲 Forest', type: 'mixed', freq: [50, 100, 150], file: '/TikVid.io_7189850709167213850.mp3' },
  { id: 'sound4', name: '🌿 Nature Blend', type: 'noise', file: '/TikVid.io_7232598029415566598.mp3' },
  { id: 'sound5', name: '🌬️ Wind', type: 'noise', file: '/TikVid.io_7364653297036283153.mp3' },
  { id: 'sound6', name: '⛈️ Storm', type: 'mixed', freq: [60, 100, 140], file: '/TikVid.io_7421944576543378695.mp3' },
  { id: 'sound7', name: '🏞️ Mountain Stream', type: 'wave', freq: [80, 120, 180], file: '/TikVid.io_7496053209572658439.mp3' },
  { id: 'sound8', name: '🌾 Field', type: 'noise', file: '/TikVid.io_7523215694620658952.mp3' },
  { id: 'sound9', name: '🌀 Meditation', type: 'wave', freq: [40, 60, 85], file: '/TikVid.io_7523423127188147457.mp3' },
  { id: 'sound10', name: '🎧 Ambient', type: 'mixed', freq: [35, 55, 75], file: '/TikVid.io_7546244962346618143.mp3' }
];

export default function NatureSound({ onSoundChange }) {
  const [selectedSound, setSelectedSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const audioContextRef = useRef(null);
  const playingSourcesRef = useRef({});
  const audioElementsRef = useRef({});

  const stopAllSounds = () => {
    Object.keys(audioElementsRef.current).forEach(key => {
      const audio = audioElementsRef.current[key];
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (e) {}
      delete audioElementsRef.current[key];
    });

    Object.keys(playingSourcesRef.current).forEach(key => {
      const sources = playingSourcesRef.current[key];
      if (Array.isArray(sources)) {
        sources.forEach(s => {
          try { s.stop(); } catch(e) {}
        });
      } else {
        try { sources.stop(); } catch(e) {}
      }
      delete playingSourcesRef.current[key];
    });

    setIsPlaying(false);
    setSelectedSound(null);
  };

  useEffect(() => {
    return () => {
      stopAllSounds();
    };
  }, []);

  const initAudioContext = () => {
    if (!audioContextRef.current) {
      const context = new (window.AudioContext || window.webkitAudioContext)();
      audioContextRef.current = context;
    }
    return audioContextRef.current;
  };

  const createWhiteNoise = (context) => {
    const bufferSize = 2 * context.sampleRate;
    const noiseBuffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    return noiseBuffer;
  };

  const playNoiseSound = (soundId) => {
    const audioContext = initAudioContext();

    if (playingSourcesRef.current[soundId]) {
      try {
        playingSourcesRef.current[soundId].stop();
      } catch (e) {}
      delete playingSourcesRef.current[soundId];
      return;
    }

    recordActivity();
    addCoins(2);

    const noiseBuffer = createWhiteNoise(audioContext);
    const noiseSource = audioContext.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const gainNode = audioContext.createGain();
    gainNode.gain.value = volume * 0.4;

    const filter = audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 3000;

    noiseSource.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);

    noiseSource.start(0);
    playingSourcesRef.current[soundId] = noiseSource;
  };

  const playWaveSound = (soundId, frequencies) => {
    const audioContext = initAudioContext();

    if (playingSourcesRef.current[soundId]) {
      playingSourcesRef.current[soundId].forEach(o => {
        try { o.stop(); } catch(e) {}
      });
      delete playingSourcesRef.current[soundId];
      return;
    }

    recordActivity();
    addCoins(2);

    const oscillators = [];
    const masterGain = audioContext.createGain();
    masterGain.gain.value = volume * 0.3;
    masterGain.connect(audioContext.destination);

    frequencies.forEach((freq, index) => {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();

      osc.frequency.value = freq;
      osc.type = index % 2 === 0 ? 'sine' : 'triangle';
      
      const detune = Math.sin(index) * 5;
      osc.detune.value = detune;

      gain.gain.value = (1 - index * 0.2) * 0.5;

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start();

      oscillators.push(osc);
    });

    playingSourcesRef.current[soundId] = oscillators;
  };

  const playSound = (soundId) => {
    const sound = soundOptions.find(s => s.id === soundId);
    if (!sound) return;

    // toggle off if already playing same sound
    if (isPlaying && selectedSound === soundId) {
      stopAllSounds();
      if (typeof onSoundChange === 'function') onSoundChange(null);
      return;
    }

    // stop any existing playback before starting a new one
    if (isPlaying) {
      stopAllSounds();
    }

    // if file playback available, handle separately
    if (sound.file) {
      const audio = audioElementsRef.current[soundId] || new Audio(sound.file);
      audio.loop = true;
      audio.volume = volume;
      audio.play().catch(e => console.warn('audio play error', e));
      audioElementsRef.current[soundId] = audio;

      recordActivity();
      addCoins(2);
      setSelectedSound(soundId);
      if (typeof onSoundChange === 'function') onSoundChange(soundId);
      setIsPlaying(true);
      return;
    }

    // fallback to synthesis
    setSelectedSound(soundId);
    if (typeof onSoundChange === 'function') onSoundChange(soundId);
    setIsPlaying(true);

    if (sound.type === 'noise') {
      playNoiseSound(soundId);
    } else if (sound.freq) {
      playWaveSound(soundId, sound.freq);
    }
  };

  const stopSound = (soundId = selectedSound) => {
    // if no soundId passed or we want to ensure everything stops
    if (!soundId) {
      stopAllSounds();
      return;
    }

    // stop file if playing
    if (audioElementsRef.current[soundId]) {
      const audio = audioElementsRef.current[soundId];
      audio.pause();
      audio.currentTime = 0;
      delete audioElementsRef.current[soundId];
    }

    if (playingSourcesRef.current[soundId]) {
      const sources = playingSourcesRef.current[soundId];
      if (Array.isArray(sources)) {
        sources.forEach(s => {
          try { s.stop(); } catch(e) {}
        });
      } else {
        try { sources.stop(); } catch(e) {}
      }
      delete playingSourcesRef.current[soundId];
    }

    setIsPlaying(false);
    setSelectedSound(null);
  };

  const changeVolume = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    // update any HTMLAudioElements volume if playing
    Object.keys(audioElementsRef.current).forEach(key => {
      const a = audioElementsRef.current[key];
      try { if (a) a.volume = newVolume; } catch (e) {}
    });
  };

  return (
    <div className="bg-gradient-to-br from-green-400/80 to-blue-500/80 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/40">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">🎧 Chọn âm thanh cho phiên học</h2>
        <p className="text-white/90 text-lg drop-shadow-md">Hãy chọn 1 âm thanh mà bạn thích, hoặc bấm random bên trái</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {soundOptions.map(sound => (
          <button
            key={sound.id}
            onClick={() => playSound(sound.id)}
            className={`p-6 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 border-2 ${
              selectedSound === sound.id && isPlaying
                ? 'bg-white text-green-600 shadow-xl scale-105 animate-pulse border-white'
                : 'bg-white/20 text-white border-white/50 hover:bg-white/30 hover:border-white/80 backdrop-blur-sm'
            }`}
          >
            {sound.name}
          </button>
        ))}
      </div>

      {selectedSound && (
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-6 border border-white/30">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white font-semibold drop-shadow-md">Volume</span>
            <span className="text-yellow-300 font-bold drop-shadow-md">{Math.round(volume * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={changeVolume}
            className="w-full h-2 bg-white/30 rounded-lg appearance-none cursor-pointer accent-yellow-400"
          />
        </div>
      )}

      <div className="flex justify-between items-center">
        <button
          onClick={() => {
            const random = soundOptions[Math.floor(Math.random() * soundOptions.length)];
            if (random) playSound(random.id);
          }}
          className="text-sm text-yellow-300 hover:text-white font-semibold drop-shadow-md"
        >
          🎲 Random
        </button>

        <button
          onClick={() => stopSound(selectedSound)}
          className={`px-6 py-2 rounded-lg font-bold text-lg transition-all transform hover:scale-105 border-2 ${
            selectedSound && isPlaying
              ? 'bg-red-500 text-white hover:bg-red-600 border-red-400'
              : 'bg-white/20 text-white/70 cursor-not-allowed border-white/30'
          }`}
        >
          Stop
        </button>
      </div>
    </div>
  );
}
