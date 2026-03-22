import React, { useState, useEffect } from 'react';
import NatureSound from './components/NatureSound';
import NatureSetup from './components/NatureSetup';
import StreakTracker from './components/StreakTracker';
import StressBuster from './components/StressBuster';
import MoodSelector from './components/MoodSelector';
import SoundSelector from './components/SoundSelector';
import ImageSelector from './components/ImageSelector';
import StudySession from './components/StudySession';
import StudyStats from './components/StudyStats';
import './App.css';

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  const [moodSelected, setMoodSelected] = useState(false);
  const [selectedMood, setSelectedMood] = useState(null);
  const [showSoundSelector, setShowSoundSelector] = useState(false);
  const [selectedSound, setSelectedSound] = useState(null);
  const [showImageSelector, setShowImageSelector] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImageFile, setSelectedImageFile] = useState(null);
  const [isStudySessionActive, setIsStudySessionActive] = useState(false);

  // Check if mood has been selected today on mount
  useEffect(() => {
    const today = new Date().toDateString();
    const lastMoodDate = localStorage.getItem('lastMoodDate');
    const savedMood = localStorage.getItem('selectedMood');

    if (lastMoodDate === today && savedMood) {
      setSelectedMood(savedMood);
      setMoodSelected(true);
    } else {
      setMoodSelected(false);
    }

    const savedSound = localStorage.getItem('selectedSound');
    if (savedSound) setSelectedSound(savedSound);

    const savedImage = localStorage.getItem('selectedImage');
    if (savedImage) setSelectedImage(savedImage);

    const savedImageFile = localStorage.getItem('selectedImageFile');
    if (savedImageFile) setSelectedImageFile(savedImageFile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const progress = scrollHeight > 0 ? (scrolled / scrollHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMoodSelected = (mood) => {
    setSelectedMood(mood);
    setMoodSelected(true);
    localStorage.setItem('selectedMood', mood);
    localStorage.setItem('lastMoodDate', new Date().toDateString());
    // show sound selector before taking user to homepage
    setShowSoundSelector(true);
  };


  // Show intro before mood selector
  if (!introDone) {
    return (
      <div className="fixed inset-0 w-full h-full min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-100 flex items-center justify-center z-50">
        <div className="w-full h-full flex flex-col items-center justify-center">
          <div className="bg-white/95 rounded-[2.5rem] shadow-2xl w-full max-w-full px-2 md:px-12 py-10 md:py-16 flex flex-col items-center justify-center mx-auto border-2 border-blue-100 animate-fade-in" style={{minHeight:'70vh'}}>
            {/* Logo + Chill Room ngang */}
            <div className="flex items-center gap-4 mb-8 justify-center">
              <span className="text-4xl md:text-5xl font-black text-blue-700">☁️ Chill Room</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-blue-700 drop-shadow-lg text-center">Chào mừng đến với Chill Room!</h2>
            <p className="text-2xl md:text-3xl text-gray-700 mb-10 font-medium max-w-2xl mx-auto text-center">🌿 Chill Room là website giúp bạn học tập hiệu quả hơn với các tính năng:</p>
            <ul className="text-left mx-auto mb-10 text-2xl md:text-2xl text-blue-700 list-disc list-inside w-full max-w-3xl space-y-3 font-semibold">
              <li>🎧 Âm thanh thiên nhiên giúp tập trung</li>
              <li>🔥 Theo dõi streak học tập mỗi ngày</li>
              <li>💬 Tin nhắn động lực mỗi ngày</li>
              <li>💢 Stress Buster <span className='font-normal'>(cần streak để mở khoá)</span></li>
            </ul>
            <span className="block mt-2 text-blue-600 font-bold text-2xl md:text-2xl mb-10 text-center">Hãy duy trì streak mỗi ngày để mở khoá Stress Buster và nhận nhiều phần thưởng!</span>
            <button
              className="mt-4 px-12 py-5 bg-blue-600 text-white font-extrabold rounded-2xl shadow-xl hover:bg-blue-700 hover:scale-105 transition-all text-2xl md:text-2xl tracking-wide drop-shadow-lg"
              onClick={() => {
                localStorage.removeItem('selectedMood');
                localStorage.removeItem('lastMoodDate');
                setMoodSelected(false);
                setSelectedMood(null);
                setIntroDone(true);
              }}
            >
              Tiếp tục →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Luôn luôn show MoodSelector sau intro (bỏ kiểm tra localStorage)
  if (!moodSelected) {
    return <MoodSelector onMoodSelected={handleMoodSelected} />;
  }

  // after mood chosen, prompt for sound
  if (showSoundSelector) {
    return <SoundSelector onSoundSelected={(sound) => {
      setSelectedSound(sound);
      localStorage.setItem('selectedSound', sound);
      setShowSoundSelector(false);
      setShowImageSelector(true);
    }} />;
  }

  // after sound chosen, prompt for image
  if (showImageSelector) {
    return <ImageSelector onImageSelected={(image) => {
      if (!image || !image.file) {
        return;
      }
      setSelectedImage(image.id);
      setSelectedImageFile(image.file);
      localStorage.setItem('selectedImage', image.id);
      localStorage.setItem('selectedImageFile', image.file);
      setShowImageSelector(false);
      setCurrentSection('home');
    }} />;
  }

  // Study session active is shown on top of homepage UI

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-50 via-white to-cyan-100 overflow-hidden">
      {/* Decorative background blobs */}
      {/* Decorative background blobs (ẩn hoặc đổi màu nhạt xanh) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-gradient-to-br from-blue-200/30 via-cyan-100/20 to-white/10 rounded-full blur-3xl animate-blob" />
        <div className="absolute -bottom-28 -right-28 w-96 h-96 bg-gradient-to-tr from-cyan-200/30 via-blue-100/20 to-white/10 rounded-full blur-3xl animate-blob animation-delay-2000" />
      </div>

      {/* Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 z-50 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navigation */}
      <nav className="sticky top-0 bg-gradient-to-r from-purple-600/90 via-pink-600/90 to-red-600/90 backdrop-blur-md shadow-2xl border-b border-white/30 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white drop-shadow-lg">
            ☁️ Chill Room
          </h1>
          <div className="flex gap-4">
            <button
              onClick={() => setCurrentSection('home')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                currentSection === 'home'
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setCurrentSection('features')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                currentSection === 'features'
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              Features
            </button>
            <button
              onClick={() => setCurrentSection('nature')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                currentSection === 'nature'
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              Nature Sounds
            </button>
            <button
              onClick={() => {
                localStorage.removeItem('selectedMood');
                localStorage.removeItem('lastMoodDate');
                localStorage.removeItem('selectedSound');
                localStorage.removeItem('selectedImage');
                setMoodSelected(false);
                setSelectedSound(null);
                setSelectedImage(null);
              }}
              className="px-4 py-2 rounded-lg font-semibold text-yellow-300 hover:bg-yellow-300/20 border border-yellow-300/50"
            >
              Reset Mood
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {currentSection === 'home' && (
          <div className="space-y-12">
            {/* Hero Section */}
            <section className="relative text-center py-16 overflow-hidden bg-white/90 rounded-3xl border border-blue-100 shadow-2xl">
              <div className="relative z-10">
                <h2 className="text-5xl font-black text-blue-700 mb-6 drop-shadow-lg">
                  Learn Without Feeling Alone
                </h2>
                <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed mb-8">
                  Chill Room supports your learning journey with calming nature sounds, motivational messages, daily habit tracking, and fun rewards.
                </p>
                <button
                  onClick={() => {
                    console.log('Button clicked! selectedImage:', selectedImage, 'selectedSound:', selectedSound);
                    if (selectedImage && selectedSound) {
                      console.log('Starting study session...');
                      setIsStudySessionActive(true);
                      return;
                    }

                    if (!moodSelected) {
                      setMoodSelected(false);
                      return;
                    }

                    if (!selectedSound) {
                      setShowSoundSelector(true);
                      return;
                    }

                    if (!selectedImage) {
                      setShowImageSelector(true);
                      return;
                    }
                  }}
                  className="inline-block px-8 py-4 bg-blue-600 text-white font-bold text-lg rounded-full shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-200 border-2 border-blue-200"
                >
                  {selectedImage && selectedSound ? '🎓 Bắt Đầu Học Ngay' : '🎓 Bắt Đầu: Chọn mood/âm thanh/hình ảnh'}
                </button>
              </div>
            </section>

            {/* Three Pillars */}


            {/* Study Statistics */}
            <section>
              <StudyStats />
            </section>

            {/* Features Components */}
            <section className="space-y-8">
              <h3 className="text-4xl font-bold text-white text-center mb-12 drop-shadow-lg bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                Your Learning Tools
              </h3>
              
              <StreakTracker />
              <StressBuster />
            </section>

            {/* Tips Section */}
            <section className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-3xl p-8 text-white text-center shadow-2xl border border-white/30">
              <h3 className="text-2xl font-bold mb-4 drop-shadow-lg">Tips for Success 💡</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                  <p className="font-bold mb-2 text-yellow-200">🎵 Create Atmosphere</p>
                  <p className="text-sm text-white/90">
                    <button
                      onClick={() => setCurrentSection('nature')}
                      className="underline text-yellow-200 hover:text-white font-semibold"
                    >
                      Choose a nature sound that matches your study session
                    </button>
                  </p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                  <p className="font-bold mb-2 text-pink-200">💭 Stay Motivated</p>
                  <p className="text-sm text-white/90">Read motivational messages whenever you need a boost</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                  <p className="font-bold mb-2 text-orange-200">🔥 Build Consistency</p>
                  <p className="text-sm text-white/90">Keep your streak alive by studying every day</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentSection === 'nature' && (
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-white mb-8 drop-shadow-lg bg-gradient-to-r from-green-300 to-blue-300 bg-clip-text text-transparent">Nature Sounds</h2>
            <NatureSound
              onSoundChange={(soundId) => {
                setSelectedSound(soundId);
                if (soundId) {
                  localStorage.setItem('selectedSound', soundId);
                } else {
                  localStorage.removeItem('selectedSound');
                }
              }}
            />
          </div>
        )}

        {currentSection === 'features' && (
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-white mb-8 drop-shadow-lg bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">Complete Features Overview</h2>

            <div className="bg-gradient-to-br from-blue-500/80 to-cyan-500/80 backdrop-blur-md rounded-2xl p-8 border border-white/40 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-200">
              <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-lg">🎵 Nature Sound Player</h3>
              <ul className="space-y-3 text-white/90">
                <li>✓ Rain sound - calming white noise effect</li>
                <li>✓ Forest sound - natural ambient environment</li>
                <li>✓ Ocean sound - soothing waves</li>
                <li>✓ Volume control - customize audio levels</li>
                <li>✓ Seamless switching - change sounds without interruption</li>
              </ul>
            </div>

            

            <div className="bg-gradient-to-br from-orange-500/80 to-red-500/80 backdrop-blur-md rounded-2xl p-8 border border-white/40 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-200">
              <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-lg">🔥 Daily Streak Tracker</h3>
              <ul className="space-y-3 text-white/90">
                <li>✓ Track consecutive study days</li>
                <li>✓ One record per day system</li>
                <li>✓ Milestone celebrations (7, 30, 100 days)</li>
                <li>✓ Progress statistics (days, weeks)</li>
                <li>✓ LocalStorage persistence - data saves automatically</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-red-500/80 to-pink-500/80 backdrop-blur-md rounded-2xl p-8 border border-white/40 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-200">
              <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-lg">💢 Stress Buster</h3>
              <ul className="space-y-3 text-white/90">
                <li>✓ Upload any image you want to punch</li>
                <li>✓ Interactive punching bag game</li>
                <li>✓ Track punch count and feedback</li>
                <li>✓ Release stress in a fun, playful way</li>
                <li>✓ Perfect for study breaks and stress relief</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-500/80 to-teal-500/80 backdrop-blur-md rounded-2xl p-8 border border-white/40 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-200">
              <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-lg">⏱️ Study Timer</h3>
              <ul className="space-y-3 text-white/90">
                <li>✓ Pomodoro technique (25 min study + 5 min break)</li>
                <li>✓ Automatic break reminders with notifications</li>
                <li>✓ Track study sessions completed</li>
                <li>✓ Minutes studied counter</li>
                <li>✓ Perfect for maintaining focus and avoiding burnout</li>
              </ul>
            </div>

            
          </div>
        )}
      </main>

      {isStudySessionActive && (
        <StudySession
          selectedImage={selectedImage}
          selectedImageFile={selectedImageFile}
          selectedSound={selectedSound}
          onFinish={() => {
            setIsStudySessionActive(false);
            setCurrentSection('home');
          }}
        />
      )}

      {/* Footer */}
      <footer className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-900 text-white/90 text-center py-10 mt-16">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.4),transparent_60%)]" />
        <div className="relative space-y-3">
          <p className="mb-2">💖 Made with love to help students thrive</p>
          <p className="text-white text-sm">Chill Room © 2026 | Supporting mental health in education</p>
          <p className="text-gray-300 text-sm">
            💬 <span className="font-semibold">Đóng góp ý kiến:</span> <a className="text-blue-200 underline hover:text-white" href="https://www.facebook.com/share/173fNh25z2/?mibextid=wwXIfr" target="_blank" rel="noreferrer">Click vào đây để gửi phản hồi</a>
          </p>
          <p className="text-gray-300 text-sm">
            🌐 Muốn có tên miền riêng (chillroom) & truy cập không cần đăng nhập? Hãy triển khai lên hosting (Vercel/Netlify) và thêm tên miền "chillroom" vào cài đặt.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
