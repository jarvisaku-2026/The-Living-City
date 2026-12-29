import React, { useState, useEffect } from 'react';

const formatRelativeTime = (startedAt) => {
  const diffMs = Date.now() - startedAt;
  const diffMins = Math.floor(diffMs / 60000);
  const diffSecs = Math.floor((diffMs % 60000) / 1000);

  if (diffMins > 0) {
    return `${diffMins}m ${diffSecs}s ago`;
  }
  return `${diffSecs}s ago`;
};

const typeColors = {
  TRAFFIC_JAM: 'rose',
  POWER_OUTAGE: 'rose',
  ACTION: 'blue',
  RESOLVED: 'emerald',
  EVENT: 'slate',
};

const typeLabels = {
  TRAFFIC_JAM: 'Traffic Jam',
  POWER_OUTAGE: 'Power Outage',
  ACTION: 'Action',
  RESOLVED: 'Resolved',
  EVENT: 'Event',
};

export const EventLog = ({ since = 0 }) => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const fetchEvents = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/events?since=${since}`);

        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }

        const result = await res.json();
        if (mounted) {
          setEvents(result);
          setIsLoading(false);
        }
      } catch (err) {
        if (mounted) {
          console.error('Event log fetch error:', err);
          setIsLoading(false);
        }
      }
    };

    fetchEvents();

    // Poll every 5 seconds for new events
    const intervalId = setInterval(fetchEvents, 5000);

    return () => {
      mounted = false;
      clearInterval(intervalId);
    };
  }, [since]);

  if (isLoading) {
    return <div className="text-sm text-gray-500">Loading events...</div>;
  }

  // Sort by timestamp descending (newest first), limit to 20
  const sortedEvents = events
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 20);

  if (sortedEvents.length === 0) {
    return <div className="text-sm text-gray-500">No events</div>;
  }

  return (
    <div className="rounded-2xl white bg-white p-4 max-h-80 overflow-y-auto">
      <h5 className="font-medium text-gray-700 mb-2">Event Log</h5>
      <div className="space-y-2 max-h-80 overflow-y-auto">
        {sortedEvents.map((event) => {
          const colorPrefix = typeColors[event.type] || 'slate';
          const style = `${colorPrefix}-100 ${colorPrefix}-800`;
          const label = typeLabels[event.type] || event.type;
          const relativeTime = formatRelativeTime(event.timestamp);

          return (
            <div
              key={event.id}
              className={`p-3 rounded border-l-4 ${style}`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs text-gray-500">{relativeTime}</span>
                <span className="text-xs font-medium">
                  {label}
                </span>
              </div>
              <p className="text-sm text-gray-600 truncate">{event.message}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};