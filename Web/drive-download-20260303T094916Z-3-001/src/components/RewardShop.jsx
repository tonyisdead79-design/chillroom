import React, { useState, useEffect } from 'react';
import { getStreakInfo } from '../utils/streakUtils';
import { getCoins, spendCoins } from '../utils/coinUtils';

export default function RewardShop() {
  const [streak, setStreak] = useState(0);
  const [rewards, setRewards] = useState([]);
  const [claimedRewards, setClaimedRewards] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');

  const availableRewards = [
    {
      id: 1,
      name: '🌟 Bronze Badge',
      description: 'Celebrate 7 days of consistency',
      cost: 7,
      icon: '🥉',
      category: 'badges',
      color: 'from-yellow-400 to-orange-400'
    },
    {
      id: 2,
      name: '🥈 Silver Badge',
      description: 'Celebrate 30 days of consistency',
      cost: 30,
      icon: '🥈',
      category: 'badges',
      color: 'from-gray-300 to-gray-400'
    },
    {
      id: 3,
      name: '🏆 Gold Badge',
      description: 'Celebrate 100 days of consistency',
      cost: 100,
      icon: '🥇',
      category: 'badges',
      color: 'from-yellow-300 to-yellow-500'
    },
    {
      id: 4,
      name: '💎 Diamond Medal',
      description: 'Ultimate achievement badge',
      cost: 365,
      icon: '💎',
      category: 'badges',
      color: 'from-blue-400 to-purple-400'
    },
    {
      id: 5,
      name: '🌺 Nature Sounds Pack',
      description: 'Unlock 10 nature sounds (includes all birds, streams, and more)',
      cost: 15,
      icon: '🎵',
      category: 'features',
      color: 'from-green-400 to-cyan-400'
    },
    {
      id: 6,
      name: '✨ Premium Messages',
      description: 'Unlock 50+ premium motivational messages',
      cost: 20,
      icon: '💭',
      category: 'features',
      color: 'from-purple-400 to-pink-400'
    },
    {
      id: 7,
      name: '🎨 Custom Themes',
      description: 'Unlock 5 beautiful custom background themes',
      cost: 25,
      icon: '🎨',
      category: 'features',
      color: 'from-pink-400 to-red-400'
    },
    {
      id: 8,
      name: '🔥 Streak Multiplier x2',
      description: 'Double your streak on next 7 study days!',
      cost: 50,
      icon: '⚡',
      category: 'boosters',
      color: 'from-red-400 to-orange-400'
    },
    {
      id: 9,
      name: '⭐ Lucky Strike (Skip 1 Day)',
      description: 'Skip 1 day without losing your streak!',
      cost: 40,
      icon: '✨',
      category: 'boosters',
      color: 'from-yellow-300 to-yellow-500'
    },
    {
      id: 10,
      name: '🎁 Mystery Box',
      description: 'Random reward! Could be anything!',
      cost: 10,
      icon: '🎁',
      category: 'special',
      color: 'from-indigo-400 to-purple-500'
    },
    {
      id: 11,
      name: '🎓 Study Certificate',
      description: 'Official digital certificate of your learning journey',
      cost: 75,
      icon: '📜',
      category: 'certificates',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 12,
      name: '👑 VIP Status (30 Days)',
      description: 'Get VIP access with exclusive features and priority support',
      cost: 150,
      icon: '👑',
      category: 'premium',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Rewards', icon: '🎯' },
    { id: 'badges', name: 'Badges', icon: '🏅' },
    { id: 'features', name: 'Features', icon: '✨' },
    { id: 'boosters', name: 'Boosters', icon: '⚡' },
    { id: 'certificates', name: 'Certificates', icon: '📜' },
    { id: 'premium', name: 'Premium', icon: '👑' },
    { id: 'special', name: 'Special', icon: '🎁' }
  ];

  useEffect(() => {
    const loadStreakAndRewards = () => {
      const streakInfo = getStreakInfo();
      setStreak(streakInfo.streak);

      const saved = localStorage.getItem('claimedRewards');
      if (saved) {
        setClaimedRewards(JSON.parse(saved));
      }
    };

    loadStreakAndRewards();

    // Poll every 2 seconds to update streak
    const interval = setInterval(loadStreakAndRewards, 2000);
    return () => clearInterval(interval);
  }, []);

  const [coins, setCoins] = useState(getCoins());

  // update coins periodically
  useEffect(() => {
    const interval = setInterval(() => setCoins(getCoins()), 2000);
    return () => clearInterval(interval);
  }, []);

  const filteredRewards = activeCategory === 'all' 
    ? availableRewards 
    : availableRewards.filter(r => r.category === activeCategory);

  const claimReward = (reward) => {
    if (claimedRewards.includes(reward.id)) {
      alert('✅ You already claimed this reward!');
      return;
    }

    // Try to spend coins first, otherwise use streak points
    if (coins >= reward.cost) {
      const remaining = spendCoins(reward.cost);
      setCoins(remaining);

      const updated = [...claimedRewards, reward.id];
      setClaimedRewards(updated);
      localStorage.setItem('claimedRewards', JSON.stringify(updated));

      alert(`🎉 Redeemed with coins!\n\n${reward.icon} ${reward.name}\n\nRemaining Coins: ${remaining}`);
      return;
    }

    if (streak >= reward.cost) {
      // Deduct points from streak
      const newStreak = streak - reward.cost;
      localStorage.setItem('studyStreak', newStreak.toString());

      const updated = [...claimedRewards, reward.id];
      setClaimedRewards(updated);
      localStorage.setItem('claimedRewards', JSON.stringify(updated));

      setStreak(newStreak);

      alert(`🎉 Congratulations!\n\n${reward.icon} ${reward.name}\n\nYou've redeemed this reward!\nRemaining Streak Points: ${newStreak}`);
      return;
    }

    alert(`❌ Not enough coins or streak points! Need ${reward.cost} but have ${coins} coins and ${streak} streak points.`);
  };

  const hasClaimedReward = (rewardId) => claimedRewards.includes(rewardId);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 shadow-lg">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="text-4xl">🎁</span> Reward Shop
      </h2>

      {/* Streak Points Display */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm opacity-90">Available Streak Points</p>
              <p className="text-5xl font-black">{streak}</p>
            </div>
            <div className="text-6xl">🔥</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-400 to-amber-500 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm opacity-90">Coins</p>
              <p className="text-5xl font-black">{coins}</p>
            </div>
            <div className="text-6xl">🪙</div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">📂 Filter by Category:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-2">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`p-3 rounded-lg font-semibold transition-all ${
                activeCategory === category.id
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-purple-200 hover:bg-purple-100'
              }`}
            >
              <div className="text-xl mb-1">{category.icon}</div>
              <div className="text-xs">{category.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredRewards.map(reward => (
          <div
            key={reward.id}
            className={`rounded-xl p-6 border-2 transition-all transform hover:scale-105 ${
              hasClaimedReward(reward.id)
                ? 'bg-gray-100 border-gray-400 opacity-60'
                : 'bg-white border-purple-300 hover:border-purple-500 shadow-md hover:shadow-lg'
            }`}
          >
            {/* Claimed Badge */}
            {hasClaimedReward(reward.id) && (
              <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                ✅ Claimed
              </div>
            )}

            {/* Reward Icon */}
            <div className="text-5xl mb-3 text-center">{reward.icon}</div>

            {/* Reward Name */}
            <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">
              {reward.name}
            </h3>

            {/* Reward Description */}
            <p className="text-sm text-gray-700 text-center mb-4">
              {reward.description}
            </p>

            {/* Cost & Claim Button */}
            <div className="space-y-3">
              <div className={`bg-gradient-to-r ${reward.color} rounded-lg p-4 text-center text-white`}>
                <p className="text-xs opacity-90">Cost</p>
                <p className="text-3xl font-black flex items-center justify-center gap-1">
                  {reward.cost} 🔥
                </p>
              </div>

              <button
                onClick={() => claimReward(reward)}
                disabled={streak < reward.cost || hasClaimedReward(reward.id)}
                className={`w-full py-2 rounded-lg font-bold transition-all ${
                  hasClaimedReward(reward.id)
                    ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                    : streak < reward.cost
                    ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                    : 'bg-purple-500 text-white hover:bg-purple-600 transform hover:scale-105'
                }`}
              >
                {hasClaimedReward(reward.id)
                  ? '✅ Already Claimed'
                  : streak < reward.cost
                  ? `❌ Need ${reward.cost - streak} more`
                  : '🎯 Claim Reward'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Rewards Info */}
      <div className="bg-purple-100 rounded-xl p-6 border-l-4 border-purple-500 space-y-3">
        <p className="font-semibold text-purple-900">💡 How Rewards Work:</p>
        <ul className="text-purple-800 text-sm space-y-2">
          <li>✓ Earn streak points by using any learning feature daily</li>
          <li>✓ 1 study day = 1 streak point (can be exchanged for rewards)</li>
          <li>✓ Different rewards cost different amounts of points</li>
          <li>✓ Once claimed, rewards are permanent in your account</li>
          <li>✓ Premium rewards unlock exclusive features and perks</li>
          <li>✓ Limited rewards can only be claimed once</li>
        </ul>
      </div>

      {/* Claimed Rewards Display */}
      {claimedRewards.length > 0 && (
        <div className="mt-8 bg-green-100 rounded-xl p-6 border-2 border-green-400">
          <p className="font-semibold text-green-900 mb-4">🏆 Your Claimed Rewards ({claimedRewards.length}):</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {availableRewards
              .filter(r => claimedRewards.includes(r.id))
              .map(reward => (
                <div key={reward.id} className="bg-white rounded-lg p-3 text-center border-2 border-green-300">
                  <div className="text-3xl mb-1">{reward.icon}</div>
                  <p className="text-xs font-bold text-gray-700">{reward.name.split(' ').slice(1).join(' ')}</p>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
