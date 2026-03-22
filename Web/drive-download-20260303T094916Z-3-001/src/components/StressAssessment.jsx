import React, { useState, useEffect } from 'react';
import { addCoins } from '../utils/coinUtils';

export default function StressAssessment() {
  const [showQuiz, setShowQuiz] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({});
  const [results, setResults] = useState(null);
  const [hasCompleted, setHasCompleted] = useState(false);

  const questions = [
    {
      id: 'sleep',
      question: '😴 How is your sleep quality?',
      options: [
        { text: '✅ Excellent - 8+ hours', score: 1 },
        { text: '🙂 Good - 6-8 hours', score: 2 },
        { text: '😐 Fair - 4-6 hours', score: 3 },
        { text: '😫 Poor - Less than 4 hours', score: 4 }
      ]
    },
    {
      id: 'exercise',
      question: '🏃 How often do you exercise?',
      options: [
        { text: '⭐ Daily or most days', score: 1 },
        { text: '✌️ 3-4 times a week', score: 2 },
        { text: '😐 1-2 times a week', score: 3 },
        { text: '❌ Rarely or never', score: 4 }
      ]
    },
    {
      id: 'breaks',
      question: '☕ Do you take regular breaks while studying?',
      options: [
        { text: '✅ Yes, every 25 mins (Pomodoro)', score: 1 },
        { text: '🙂 Sometimes', score: 2 },
        { text: '😐 Rarely', score: 3 },
        { text: '❌ Never', score: 4 }
      ]
    },
    {
      id: 'stress',
      question: '😰 How stressed do you feel recently?',
      options: [
        { text: '😊 Very calm and relaxed', score: 1 },
        { text: '🙂 Slightly stressed', score: 2 },
        { text: '😟 Moderately stressed', score: 3 },
        { text: '😫 Very stressed', score: 4 }
      ]
    },
    {
      id: 'social',
      question: '👥 How often do you connect with friends/family?',
      options: [
        { text: '🌟 Daily or almost daily', score: 1 },
        { text: '💬 Few times a week', score: 2 },
        { text: '📞 Once a week', score: 3 },
        { text: '😔 Rarely', score: 4 }
      ]
    }
  ];

  const stressTips = {
    veryLow: {
      level: '✅ Low Stress Level',
      color: 'from-green-500 to-emerald-500',
      tips: [
        '🎯 Great job maintaining your well-being!',
        '🏃 Continue your healthy routine',
        '📚 Focus on consistent learning with the Pomodoro technique',
        '😊 Share your stress management tips with others'
      ]
    },
    low: {
      level: '🙂 Moderate Stress Level',
      color: 'from-blue-500 to-cyan-500',
      tips: [
        '📚 Use the Study Timer to maintain focus',
        '☕ Remember to take regular breaks',
        '🎵 Listen to nature sounds while studying',
        '💭 Read motivational messages when feeling overwhelmed'
      ]
    },
    moderate: {
      level: '😐 Elevated Stress Level',
      color: 'from-yellow-500 to-orange-500',
      tips: [
        '⏱️ Use the Study Timer (25 min study + 5 min break)',
        '🌊 Play ocean sounds to relax',
        '💢 Use the Stress Buster to release tension',
        '🧘 Take deep breathing breaks between study sessions'
      ]
    },
    high: {
      level: '😰 High Stress Level',
      color: 'from-orange-500 to-red-500',
      tips: [
        '🛑 Reduce study time and take more breaks',
        '🌲 Use forest sounds for deep relaxation',
        '💭 Read motivational messages regularly',
        '🎯 Break tasks into smaller chunks',
        '👥 Talk to friends or counselors',
        '💢 Use Stress Buster feature frequently'
      ]
    }
  };

  useEffect(() => {
    const completed = localStorage.getItem('stressAssessmentCompleted');
    if (completed === 'true') {
      const savedResults = localStorage.getItem('stressAssessmentResults');
      if (savedResults) {
        setResults(JSON.parse(savedResults));
        setShowQuiz(false);
        setHasCompleted(true);
      }
    }
  }, []);

  const handleSelectOption = (score) => {
    const question = questions[currentQuestion];
    setScores({
      ...scores,
      [question.id]: score
    });

    // Award coins for answering a question: base 5 + small bonus for lower stress score
    const bonus = Math.max(0, 4 - score); // 0..3
    addCoins(5 + bonus);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const calculateResults = () => {
    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    const avgScore = totalScore / questions.length;

    let resultType;
    if (avgScore <= 1.5) {
      resultType = stressTips.veryLow;
    } else if (avgScore <= 2.0) {
      resultType = stressTips.low;
    } else if (avgScore <= 2.75) {
      resultType = stressTips.moderate;
    } else {
      resultType = stressTips.high;
    }

    setResults(resultType);
    setShowQuiz(false);
    localStorage.setItem('stressAssessmentCompleted', 'true');
    localStorage.setItem('stressAssessmentResults', JSON.stringify(resultType));

    // Award completion bonus
    addCoins(10);
  };

  const retakeQuiz = () => {
    setCurrentQuestion(0);
    setScores({});
    setResults(null);
    setShowQuiz(true);
    localStorage.removeItem('stressAssessmentCompleted');
    localStorage.removeItem('stressAssessmentResults');
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="text-4xl">🧠</span> Stress Assessment
      </h2>

      {showQuiz && (
        <div>
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-700">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm font-semibold text-purple-600">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-300 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="bg-white rounded-xl p-8 mb-6 border-2 border-purple-300">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              {questions[currentQuestion].question}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(option.score)}
                  className="w-full p-4 text-left bg-gray-100 hover:bg-purple-100 border-2 border-gray-300 hover:border-purple-500 rounded-lg font-semibold text-gray-800 transition-all transform hover:scale-102"
                >
                  {option.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {!showQuiz && results && (
        <div>
          {/* Stress Level Display */}
          <div className={`bg-gradient-to-br ${results.color} rounded-2xl p-8 text-center text-white mb-8 shadow-lg`}>
            <div className="text-4xl font-black mb-2">{results.level}</div>
            <p className="text-lg opacity-90">Based on your responses</p>
          </div>

          {/* Recommended Tips */}
          <div className="bg-white rounded-xl p-6 border-2 border-purple-300 mb-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">💡 Personalized Tips for You:</h3>
            <ul className="space-y-3">
              {results.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-xl">→</span>
                  <span className="text-gray-800">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Feature Recommendations */}
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-6 mb-6 border-2 border-purple-300">
            <h3 className="text-xl font-bold text-gray-800 mb-4">🎯 Try These Features:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <p className="font-bold text-gray-800 mb-2">⏱️ Study Timer</p>
                <p className="text-sm text-gray-700">Use Pomodoro technique for focused study sessions</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <p className="font-bold text-gray-800 mb-2">🎵 Nature Sounds</p>
                <p className="text-sm text-gray-700">Play calming nature sounds while studying</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <p className="font-bold text-gray-800 mb-2">💭 Motivational Messages</p>
                <p className="text-sm text-gray-700">Get inspired with daily motivational quotes</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <p className="font-bold text-gray-800 mb-2">💢 Stress Buster</p>
                <p className="text-sm text-gray-700">Release stress with interactive punching game</p>
              </div>
            </div>
          </div>

          <button
            onClick={retakeQuiz}
            className="w-full p-4 bg-purple-500 text-white font-bold rounded-lg hover:bg-purple-600 transition-all transform hover:scale-105"
          >
            🔄 Retake Assessment
          </button>
        </div>
      )}

      {/* Initial State - Show Start Button */}
      {!showQuiz && !results && !hasCompleted && (
        <div className="text-center py-8">
          <p className="text-gray-700 mb-6 text-lg">
            Take a quick 5-question assessment to get personalized stress management tips!
          </p>
          <button
            onClick={() => setShowQuiz(true)}
            className="px-8 py-4 bg-purple-500 text-white font-bold rounded-lg hover:bg-purple-600 transition-all transform hover:scale-105 text-lg"
          >
            📝 Start Assessment
          </button>
        </div>
      )}
    </div>
  );
}
