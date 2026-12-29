import { useEffect, useState } from 'react';

const POLL_INTERVAL = 2000; // 2 seconds
const API_URL = 'http://localhost:4000/api/city';

export const useCityPoller = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;
    let retryCount = 0;

    const fetchCity = async () => {
      try {
        const res = await fetch(API_URL);

        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }

        const result = await res.json();
        if (isMounted) {
          setData(result);
          setIsLoading(false);
          setRetryCount(0);
        }
      } catch (err) {
        if (isMounted) {
          retryCount++;
          console.error(`Poll attempt ${retryCount} failed:`, err);
          setError(err.message);
          // Keep showing last known data, don't set isLoading to true
        }
      }
    };

    // Initial fetch
    fetchCity();

    // Set up interval for polling
    const intervalId = setInterval(fetchCity, POLL_INTERVAL);

    // Cleanup function
    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  return { data, isLoading, error };
};
