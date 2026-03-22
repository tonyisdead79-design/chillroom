import React, { useState, useEffect, useRef } from 'react';

// Sound files mapping
const soundFiles = [
  '/snaptt.me-22817643.m4a',
  '/TikVid.io_6836717400059170054.mp3',
  '/TikVid.io_7189850709167213850.mp3',
  '/TikVid.io_7232598029415566598.mp3',
  '/TikVid.io_7364653297036283153.mp3',
  '/TikVid.io_7421944576543378695.mp3',
  '/TikVid.io_7496053209572658439.mp3',
  '/TikVid.io_7523215694620658952.mp3',
  '/TikVid.io_7523423127188147457.mp3',
  '/TikVid.io_7546244962346618143.mp3'
];

const soundNames = ['🌧️ Rain', '🌊 Ocean Waves', '🌲 Forest', '🌿 Nature Blend', '🌬️ Wind', '⛈️ Storm', '🏞️ Mountain Stream', '🌾 Field', '🌀 Meditation', '🎧 Ambient'];

const sounds = Array.from({ length: 10 }).map((_, i) => ({
  id: `sound${i+1}`,
  label: soundNames[i],
  file: soundFiles[i]
}));

const beats = Array.from({ length: 10 }).map((_, i) => ({
  id: `beat${i+1}`,
  label: `Beat ${i+1}`,
  freq: 60 + i * 30
}));

const images = Array.from({ length: 10 }).map((_, i) => ({
  id: `img${i+1}`,
  label: `Image ${i+1}`,
  // use emoji placeholders for images
  emoji: ['🌊','🌲','🌧️','🌅','🌌','🍃','🌸','🏞️','🌠','🌺'][i]
}));

function playTone(freq = 440, volume = 0.5, duration = 400) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    g.gain.value = volume;
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    setTimeout(() => {
      o.stop();
      ctx.close();
    }, duration);
  } catch (e) {
    console.warn('Audio play failed', e);
  }
}

// Play audio file preview
function playAudioFile(filePath, volume = 0.5) {
  try {
    const audio = new Audio(filePath);
    audio.volume = Math.min(1, volume);
    audio.play().catch(err => console.warn('Audio play error:', err));
  } catch (e) {
    console.warn('Audio file play failed', e);
  }
}

export default function NatureSetup({ onComplete }) {
  const [step, setStep] = useState(0);

  // beats
  const [selectedBeat, setSelectedBeat] = useState(null);
  const [beatVolume, setBeatVolume] = useState(0);
  const [beatRandom, setBeatRandom] = useState(false);

  // sounds
  const [selectedSound, setSelectedSound] = useState(null);
  const [soundVolume, setSoundVolume] = useState(0);
  const [soundRandom, setSoundRandom] = useState(false);

  // images
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageRandom, setImageRandom] = useState(false);

  const previewRef = useRef(null);

  useEffect(() => {
    // reset random flags when user interacts
    if (beatRandom && selectedBeat) setBeatRandom(false);
  }, [selectedBeat]);

  useEffect(() => {
    if (soundRandom && selectedSound) setSoundRandom(false);
  }, [selectedSound]);

  useEffect(() => {
    if (imageRandom && selectedImage) setImageRandom(false);
  }, [selectedImage]);

  function handleBeatVolumeChange(id, value) {
    setSelectedBeat(id);
    setBeatVolume(value);
    if (value > 0) {
      const b = beats.find(b => b.id === id);
      playTone(b.freq, Math.min(1, value));
    }
  }

  function handleSoundVolumeChange(id, value) {
    setSelectedSound(id);
    setSoundVolume(value);
    if (value > 0) {
      const s = sounds.find(s => s.id === id);
      playAudioFile(s.file, Math.min(1, value));
    }
  }

  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function handleRandomForBeats() {
    const pick = pickRandom(beats);
    setSelectedBeat(pick.id);
    setBeatVolume(0.7);
    setBeatRandom(true);
    playTone(pick.freq, 0.7);
  }

  function handleRandomForSounds() {
    const pick = pickRandom(sounds);
    setSelectedSound(pick.id);
    setSoundVolume(0.7);
    setSoundRandom(true);
    playAudioFile(pick.file, 0.7);
  }

  function handleRandomForImages() {
    const pick = pickRandom(images);
    setSelectedImage(pick.id);
    setImageRandom(true);
  }

  function saveAndFinish() {
    localStorage.setItem('natureSetupDone', 'true');
    if (selectedBeat) localStorage.setItem('selectedBeat', selectedBeat);
    localStorage.setItem('selectedBeatVolume', String(beatVolume));
    if (selectedSound) localStorage.setItem('selectedSound', selectedSound);
    localStorage.setItem('selectedSoundVolume', String(soundVolume));
    if (selectedImage) localStorage.setItem('selectedImage', selectedImage);
    if (onComplete) onComplete();
  }

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg">
      <h3 className="text-2xl font-bold mb-4">Chọn không gian âm thanh của bạn</h3>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <div className="font-semibold">Bước {step+1} / 3</div>
          <div className="text-sm text-gray-500">{['Beats','Sounds','Images'][step]}</div>
        </div>

        {step === 0 && (
          <div>
            <div className="flex gap-2 mb-3">
              <button onClick={handleRandomForBeats} className="px-3 py-1 bg-blue-600 text-white rounded">Random Beat</button>
              <div className="text-sm text-gray-600 self-center">Kéo thanh để nghe/ chọn (mặc định 0)</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {beats.map(b => (
                <div key={b.id} className={`p-3 rounded border ${selectedBeat===b.id? 'border-blue-400 bg-blue-50': 'border-gray-200'}`}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="font-medium">{b.label}</div>
                    <div className="text-sm text-gray-500">{b.freq}Hz</div>
                  </div>
                  <input type="range" min="0" max="1" step="0.01" value={selectedBeat===b.id ? beatVolume : 0}
                    onChange={(e) => handleBeatVolumeChange(b.id, parseFloat(e.target.value))} />
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <div className="flex gap-2 mb-3">
              <button onClick={handleRandomForSounds} className="px-3 py-1 bg-blue-600 text-white rounded">Random Sound</button>
              <div className="text-sm text-gray-600 self-center">Kéo thanh để nghe/ chọn (mặc định 0)</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sounds.map(s => (
                <div key={s.id} className={`p-3 rounded border ${selectedSound===s.id? 'border-blue-400 bg-blue-50': 'border-gray-200'}`}>
                  <div className="font-medium mb-2">{s.label}</div>
                  <input type="range" min="0" max="1" step="0.01" value={selectedSound===s.id ? soundVolume : 0}
                    onChange={(e) => handleSoundVolumeChange(s.id, parseFloat(e.target.value))} />
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="flex gap-2 mb-3">
              <button onClick={handleRandomForImages} className="px-3 py-1 bg-blue-600 text-white rounded">Random Image</button>
              <div className="text-sm text-gray-600 self-center">Chọn ảnh nền cho không gian của bạn</div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {images.map(img => (
                <button key={img.id} onClick={() => setSelectedImage(img.id)} className={`p-4 rounded-lg text-2xl ${selectedImage===img.id ? 'ring-4 ring-blue-200' : 'bg-gray-100'}`}>
                  <div>{img.emoji}</div>
                  <div className="text-xs mt-1">{img.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between">
        <div>
          {step > 0 && <button onClick={() => setStep(s => s - 1)} className="px-4 py-2 rounded bg-gray-200 mr-2">Back</button>}
        </div>
        <div>
          {step < 2 && (
            <button onClick={() => {
              // require selection
              if (step === 0 && (!selectedBeat || beatVolume <= 0)) { alert('Vui lòng kéo thanh âm lượng của 1 Beat để chọn.'); return; }
              if (step === 1 && (!selectedSound || soundVolume <= 0)) { alert('Vui lòng kéo thanh âm lượng của 1 Sound để chọn.'); return; }
              setStep(s => s + 1);
            }} className="px-6 py-2 rounded bg-blue-600 text-white">Next</button>
          )}
          {step === 2 && (
            <button onClick={() => {
              if (!selectedImage) { alert('Vui lòng chọn 1 ảnh hoặc bấm Random.'); return; }
              saveAndFinish();
            }} className="px-6 py-2 rounded bg-green-600 text-white">Finish & Enter App</button>
          )}
        </div>
      </div>
    </div>
  );
}
