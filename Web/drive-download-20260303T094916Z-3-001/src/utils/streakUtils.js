// Utility functions for streak tracking
// Streak increments when user USES any feature: plays sound, reads messages, or uses dummy
// Now using Vietnam timezone (UTC+7) for consistent day calculation

const getVietnamDate = () => {
  const now = new Date();
  const vnTime = new Date(now.getTime() + (7 * 60 * 60 * 1000)); // Add 7 hours for UTC+7
  return vnTime.toISOString().split('T')[0]; // YYYY-MM-DD format
};

export const recordActivity = () => {
  const today = getVietnamDate();
  const lastActivityDate = localStorage.getItem('lastActivityDate');
  
  console.log('recordActivity called. Today (VN):', today, 'Last activity date:', lastActivityDate);
  
  // If activity already recorded today, don't increment streak again
  if (lastActivityDate === today) {
    console.log('Activity already recorded today. No streak increment.');
    return;
  }

  // Save today's activity date
  localStorage.setItem('lastActivityDate', today);
  console.log('Activity date saved for today (VN).');

  // Get current streak
  let savedStreak = localStorage.getItem('studyStreak');
  let savedLastDate = localStorage.getItem('lastStudyDate');
  let newStreak = 1;

  console.log('Current saved streak:', savedStreak, 'Last study date:', savedLastDate);

  if (savedStreak && savedLastDate) {
    const lastDate = new Date(savedLastDate);
    const todayDate = new Date(today + 'T00:00:00'); // Parse as midnight VN time
    const daysDiff = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));

    console.log('Days difference:', daysDiff);

    if (daysDiff === 0) {
      // Same day - don't increment, keep current streak
      console.log('Same day, no increment.');
      return;
    } else if (daysDiff === 1) {
      // Consecutive day - increment streak
      newStreak = parseInt(savedStreak) + 1;
      console.log('Consecutive day, streak incremented to:', newStreak);
    } else {
      // Streak broken - reset to 1
      newStreak = 1;
      console.log('Streak broken (days diff > 1), reset to 1');
    }
  } else {
    console.log('No previous streak data, starting new streak at 1');
  }

  // Save the new streak
  localStorage.setItem('studyStreak', newStreak.toString());
  localStorage.setItem('lastStudyDate', today + 'T00:00:00'); // Save as ISO string for consistency
  console.log('New streak saved:', newStreak, 'Last study date updated to:', today);

  // Trigger milestone notification
  return newStreak;
};

export const getStreakInfo = () => {
  const savedStreak = localStorage.getItem('studyStreak') || '0';
  const lastActivityDate = localStorage.getItem('lastActivityDate');
  const today = new Date().toDateString();
  
  return {
    streak: parseInt(savedStreak),
    activityTodayRecorded: lastActivityDate === today
  };
};

export const resetStreak = () => {
  localStorage.removeItem('studyStreak');
  localStorage.removeItem('lastStudyDate');
  localStorage.removeItem('lastActivityDate');
};
