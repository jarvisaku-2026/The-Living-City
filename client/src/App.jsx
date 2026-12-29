import React, { useState, useEffect } from 'react';
import { CityProvider, useCity } from './context/CityContext';
import { useCityPoller } from './hooks/useCityPoller';
import { CityDisplay } from './components/CityDisplay';
import { ConnectionBanner } from './components/ConnectionBanner';
import { EventLog } from './components/EventLog';
import { LandingPage } from './components/LandingPage';

function App() {
  const { data, isLoading, error, refresh } = useCityPoller();
  const city = useCity();
  const [lastEventTimestamp, setLastEventTimestamp] = useState(0);
  const [showDashboard, setShowDashboard] = useState(false);

useEffect(() => {
  // Initialize last event timestamp from the first city fetch
  if (data && data.districts) {
    const activeEvents = data.districts
      .map((d) => d.activeEvent)
      .filter(Boolean); // removes null / undefined safely

    const latestEvent = activeEvents
      .sort((a, b) => (b.timestamp || b.startedAt || 0) - (a.timestamp || a.startedAt || 0))[0];

    if (latestEvent) {
      setLastEventTimestamp(latestEvent.timestamp || latestEvent.startedAt);
    }
  }
}, [data]);
  if (!showDashboard) {
  return <LandingPage onEnter={() => setShowDashboard(true)} />;
}

  return (
    <div className="min-h-screen bg-[#040909]">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          The Living City
        </h1>
      </header>

      <main>
        {isLoading && (
          <div className="flex justify-center py-12">
            <div className="spinner border-4 border-gray-300 border-t-4 rounded-full w-16 h-16 animate-spin"></div>
          </div>
        )}

        { data ? (
          <>
            <CityDisplay city={data} onBack={() => setShowDashboard(false)} />
          </>
        ) : (
          <ConnectionBanner />
        )}
      </main>
    </div>
  );
}

export default App;
