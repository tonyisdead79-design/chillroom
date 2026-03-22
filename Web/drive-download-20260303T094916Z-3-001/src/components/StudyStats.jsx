import React, { useState, useEffect } from 'react';

export default function StudyStats() {
  const [stats, setStats] = useState({});
  const [totalMinutes, setTotalMinutes] = useState(0);
  const [todayMinutes, setTodayMinutes] = useState(0);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    const studyStats = JSON.parse(localStorage.getItem('studyStats') || '{}');
    setStats(studyStats);

    // Calculate totals
    const total = Object.values(studyStats).reduce((sum, minutes) => sum + minutes, 0);
    setTotalMinutes(total);

    // Get today's study time
    const today = new Date().toISOString().split('T')[0];
    setTodayMinutes(studyStats[today] || 0);
  };

  const formatMinutesDisplay = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  // Get last 7 days of data
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      days.push({
        date: dateStr,
        displayDate: date.toLocaleDateString('vi-VN', { weekday: 'short', month: 'short', day: 'numeric' }),
        minutes: stats[dateStr] || 0
      });
    }
    return days;
  };

  const last7Days = getLast7Days();
  const maxMinutes = Math.max(...last7Days.map(d => d.minutes), 1);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg border-2 border-blue-100">
      {/* Header */}
      <h3 className="text-3xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-8">
        📊 Thống Kê Học Tập
      </h3>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {/* Today's Study */}
        <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <p className="text-sm opacity-90 mb-2">Hôm Nay</p>
          <p className="text-3xl font-bold">{formatMinutesDisplay(todayMinutes)}</p>
        </div>

        {/* Total Study */}
        <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <p className="text-sm opacity-90 mb-2">Tổng Cộng</p>
          <p className="text-3xl font-bold">{formatMinutesDisplay(totalMinutes)}</p>
        </div>
      </div>

      {/* Daily Chart */}
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-gray-700 mb-4">📈 7 Ngày Gần Nhất</h4>
        <div className="space-y-3">
          {last7Days.map((day, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-600 w-24">{day.displayDate}</span>
              
              {/* Bar */}
              <div className="flex-1 bg-gray-200 rounded-full h-8 overflow-hidden">
                {day.minutes > 0 ? (
                  <div
                    className="h-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-end pr-3 transition-all"
                    style={{
                      width: `${(day.minutes / maxMinutes) * 100}%`,
                      minWidth: day.minutes > 0 ? '40px' : '0'
                    }}
                  >
                    <span className="text-white text-sm font-bold">{formatMinutesDisplay(day.minutes)}</span>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <span className="text-xs text-gray-400">Chưa học</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Summary */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-purple-600">{Object.keys(stats).length}</p>
            <p className="text-sm text-gray-600">Ngày Đã Học</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-600">
              {totalMinutes > 0 ? Math.round(totalMinutes / Object.keys(stats).length) : 0}
            </p>
            <p className="text-sm text-gray-600">Trung Bình/Ngày</p>
          </div>
        </div>
      </div>

      {/* Refresh Button */}
      <button
        onClick={loadStats}
        className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
      >
        🔄 Làm Mới
      </button>
    </div>
  );
}
