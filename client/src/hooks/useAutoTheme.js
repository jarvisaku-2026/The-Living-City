import { useState, useEffect } from 'react';

export function useAutoTheme() {
const getIsNight = () => {
  return false; // Temporarily force Day Mode for testing
  // const hour = new Date().getHours();
  // return hour >= 18 || hour < 6;
};

  const [isNight, setIsNight] = useState(getIsNight);

  useEffect(() => {
    // Re-check every minute so it switches automatically while the tab is open
    const interval = setInterval(() => {
      setIsNight(getIsNight());
    }, 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return isNight;
}