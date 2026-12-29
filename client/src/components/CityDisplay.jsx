import React, { useState, useEffect, useMemo } from 'react';

const SUBTITLES = {
  residential: 'Housing & Transit',
  commercial: 'Downtown Core',
  industrial: 'Manufacturing Hub',
  green: 'Parks & Ecology',
};

const getSubtitle = (name = '') => {
  const lower = name.toLowerCase();
  if (lower.includes('res')) return SUBTITLES.residential;
  if (lower.includes('com')) return SUBTITLES.commercial;
  if (lower.includes('ind')) return SUBTITLES.industrial;
  if (lower.includes('green') || lower.includes('park')) return SUBTITLES.green;
  return 'Smart District';
};

const getDistrictType = (name = '') => {
  const lower = name.toLowerCase();
  if (lower.includes('res')) return 'residential';
  if (lower.includes('com')) return 'commercial';
  if (lower.includes('ind')) return 'industrial';
  if (lower.includes('green') || lower.includes('park')) return 'green';
  return 'residential';
};

const formatRelativeTime = (startedAt, now = Date.now()) => {
  if (!startedAt) return 'just now';
  const diffMs = Math.max(0, now - startedAt);
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const remSecs = diffSecs % 60;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours > 0) return `${diffHours}h ${diffMins % 60}m ago`;
  return diffMins > 0 ? `${diffMins}m ${remSecs}s ago` : `${diffSecs}s ago`;
};

const formatExactTime = (ts) => {
  if (!ts) return '--:--:--';
  return new Date(ts).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

/* --- Crisp Sci-Fi Line Icons (replaces cartoon emojis) --- */
const CarIcon = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 17h14v-5l-2-5H7l-2 5v5z" />
    <circle cx="7.5" cy="17" r="1.5" />
    <circle cx="16.5" cy="17" r="1.5" />
    <path d="M6.5 12h11" />
  </svg>
);

const BoltIcon = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const WindIcon = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.59 4.59A2 2 0 1 1 11 8H2" />
    <path d="M12.59 19.41A2 2 0 1 0 14 16H2" />
    <path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2" />
  </svg>
);

const SmileIcon = ({ className = 'h-4 w-4', happy = true }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <line x1="9" y1="9.5" x2="9.01" y2="9.5" />
    <line x1="15" y1="9.5" x2="15.01" y2="9.5" />
    {happy ? (
      <path d="M8.5 14.5a4 4 0 0 0 7 0" />
    ) : (
      <path d="M8.5 15.5a4 4 0 0 1 7 0" />
    )}
  </svg>
);

const AlertIcon = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 20h20L12 2z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const CheckIcon = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const TreeIcon = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l-5 7h3l-3 5h10l-3-5h3l-5-7z" />
    <line x1="12" y1="15" x2="12" y2="21" />
  </svg>
);

const HistoryIcon = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const Sparkline = ({ values = [], color = '#34d399', id = 'sp' }) => {
  const pts = values.length >= 2 ? values.slice(-14) : [42, 48, 45, 58, 52, 64, 59, 68];
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const range = max - min || 1;
  const w = 94;
  const h = 34;

  const coords = pts.map((v, i) => ({
    x: (i / (pts.length - 1)) * w,
    y: h - ((v - min) / range) * (h - 8) - 4,
  }));

  const line = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area = `0,${h} ${line} ${w},${h}`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible shrink-0">
      <defs>
        <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.4" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#grad-${id})`} />
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={line}
      />
    </svg>
  );
};

const HeaderLogo = () => (
  <svg viewBox="0 0 36 36" className="h-9 w-9 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M18 3 L31 10.5 V25.5 L18 33 L5 25.5 V10.5 Z" className="text-cyan-400/80" />
    <rect x="13" y="13" width="4" height="12" />
    <rect x="19" y="9" width="5" height="16" />
    <line x1="10" y1="25" x2="26" y2="25" />
  </svg>
);

const DistrictBadgeIcon = ({ type }) => {
  if (type === 'commercial') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-200" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="4" y="8" width="6" height="12" />
        <rect x="11" y="4" width="9" height="16" />
        <path d="M14 8h3M14 12h3M14 16h3" />
      </svg>
    );
  }
  if (type === 'industrial') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-amber-200" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 20V11l6 3V11l6 3V7h3v13H3z" />
        <path d="M7 20v-3h2v3" />
      </svg>
    );
  }
  if (type === 'green') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="9" cy="9" r="4" />
        <path d="M9 13v7" />
        <circle cx="16" cy="11" r="3" />
        <path d="M16 14v6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-200" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 10.5L12 4l9 6.5" />
      <path d="M5 10v10h14V10" />
      <rect x="9.5" y="14" width="5" height="6" />
    </svg>
  );
};

const DistrictWireframe = ({ type }) => {
  if (type === 'residential') {
    return (
      <svg viewBox="0 0 120 70" className="h-14 w-28 text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.65)] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M18 42 L45 20 L72 42" />
        <rect x="24" y="42" width="42" height="22" />
        <rect x="38" y="50" width="12" height="14" />
        <path d="M62 34 L84 18 L104 34" />
        <rect x="66" y="34" width="32" height="30" />
      </svg>
    );
  }
  if (type === 'commercial') {
    return (
      <svg viewBox="0 0 120 70" className="h-14 w-28 text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.65)] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="20" y="24" width="22" height="40" />
        <rect x="46" y="10" width="28" height="54" />
        <line x1="60" y1="2" x2="60" y2="10" />
        <rect x="78" y="28" width="20" height="36" />
      </svg>
    );
  }
  if (type === 'industrial') {
    return (
      <svg viewBox="0 0 120 70" className="h-14 w-28 text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.65)] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M12 64 V38 L30 28 V38 L48 28 V64 Z" />
        <rect x="52" y="14" width="10" height="50" />
        <rect x="68" y="20" width="10" height="44" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 70" className="h-14 w-28 text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.7)] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="20" cy="36" r="12" />
      <line x1="20" y1="48" x2="20" y2="64" />
      <path d="M58 64 V42 L78 28 L98 42 V64 Z" />
    </svg>
  );
};

const CornerRivets = () => (
  <>
    <span className="pointer-events-none absolute top-2.5 left-2.5 h-2 w-2 rounded-full bg-white/35 ring-1 ring-black/70" />
    <span className="pointer-events-none absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-white/35 ring-1 ring-black/70" />
    <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-2 w-2 rounded-full bg-white/35 ring-1 ring-black/70" />
    <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-2 w-2 rounded-full bg-white/35 ring-1 ring-black/70" />
  </>
);

export const CityDisplay = ({ city, onBack }) => {
  const { timestamp, districts = [], summary = {} } = city || {};

  const [localDistricts, setLocalDistricts] = useState(districts);
  const [loading, setLoading] = useState({});
  const [highlight, setHighlight] = useState({});
  const [toasts, setToasts] = useState([]);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [pingMs, setPingMs] = useState(9);
  const [now, setNow] = useState(Date.now());

  // Event Log Drawer State
  const [showEventLog, setShowEventLog] = useState(false);
  const [eventHistory, setEventHistory] = useState(() => {
  try {
    const saved = localStorage.getItem('living_city_event_log');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
});

useEffect(() => {
  try {
    localStorage.setItem('living_city_event_log', JSON.stringify(eventHistory.slice(0, 100)));
  } catch {
    // Ignore storage quota errors
  }
}, [eventHistory]);

  const [historyData, setHistoryData] = useState({
    traffic: { values: [] },
    power: { values: [] },
    pollution: { values: [] },
    happiness: { values: [] },
  });

  // Live 1s ticker so "time since event occurred" stays accurate
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // Sync districts + capture active events into Event Log history
  useEffect(() => {
    setLocalDistricts(districts);

    setEventHistory((prev) => {
      const existingKeys = new Set(prev.map((e) => e.key));
      const newEntries = [];
      districts.forEach((d) => {
        if (d.activeEvent) {
          const ts = d.activeEvent.startedAt || d.activeEvent.timestamp || Date.now();
          const key = `${d.id}-${d.activeEvent.type}-${ts}`;
          if (!existingKeys.has(key)) {
            newEntries.push({
              key,
              districtName: d.name,
              type: d.activeEvent.type,
              kind: 'alert',
              timestamp: ts,
            });
          }
        }
      });
      if (!newEntries.length) return prev;
      return [...newEntries, ...prev].sort((a, b) => b.timestamp - a.timestamp).slice(0, 100);
    });
  }, [districts]);

  const addToast = (message, type) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  };

  useEffect(() => {
    let mounted = true;
    const fetchHistory = async () => {
      const start = performance.now();
      try {
        const res = await fetch('http://localhost:4000/api/city/history');
        if (!res.ok) return;
        const data = await res.json();
        if (mounted) {
          setHistoryData(data);
          setPingMs(Math.max(1, Math.round(performance.now() - start)));
        }
      } catch {
        // Keep last valid telemetry silently
      }
    };
    fetchHistory();
    const id = setInterval(fetchHistory, 2000);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (!highlight.districtId) return;
    const t = setTimeout(() => setHighlight({}), 900);
    return () => clearTimeout(t);
  }, [highlight.districtId]);

  const allStabilized = useMemo(() => {
    if (!localDistricts.length) return false;
    return localDistricts.every(
      (d) => d.powerOn !== false && !d.activeEvent && (d.traffic ?? 0) < 40 && (d.pollution ?? 0) < 40
    );
  }, [localDistricts]);

  useEffect(() => {
    if (!allStabilized) setBannerDismissed(false);
  }, [allStabilized]);

  const handleAction = async (districtId, action) => {
    const target = localDistricts.find((d) => d.id === districtId);
    const labelMap = {
      add_bus: 'DISPATCHED BUS',
      plant_trees: 'PLANTED TREES',
      toggle_power: target?.powerOn === false ? 'POWER RESTORED' : 'POWER TOGGLED',
    };

    // Optimistic 0ms update
    setLocalDistricts((prev) =>
      prev.map((d) => {
        if (d.id !== districtId) return d;
        if (action === 'toggle_power') {
          const nextPower = d.powerOn === false;
          return {
            ...d,
            powerOn: nextPower,
            power: nextPower ? Math.max(d.power ?? 0, 50) : 0,
            activeEvent: nextPower && d.activeEvent?.type === 'POWER_OUTAGE' ? null : d.activeEvent,
          };
        }
        if (action === 'add_bus') return { ...d, traffic: Math.max(0, (d.traffic ?? 0) - 10) };
        if (action === 'plant_trees') return { ...d, pollution: Math.max(0, (d.pollution ?? 0) - 10) };
        return d;
      })
    );

    // Log user action immediately
    const ts = Date.now();
    setEventHistory((prev) =>
      [
        {
          key: `action-${districtId}-${action}-${ts}`,
          districtName: target?.name || districtId,
          type: labelMap[action] || action.toUpperCase(),
          kind: 'action',
          timestamp: ts,
        },
        ...prev,
      ].slice(0, 100)
    );

    setLoading((prev) => ({ ...prev, [districtId]: true }));
    try {
      const res = await fetch(`http://localhost:4000/api/districts/${districtId}/action`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (!res.ok) {
        addToast(data.error || 'Action failed', 'error');
        setLocalDistricts(districts);
        return;
      }
      addToast(data.message || 'Action completed', 'success');
      setHighlight({ districtId });
    } catch {
      addToast('Network error or server unavailable', 'error');
      setLocalDistricts(districts);
    } finally {
      setLoading((prev) => {
        const next = { ...prev };
        delete next[districtId];
        return next;
      });
    }
  };

  const kpiCards = [
    {
      id: 'traffic',
      Icon: CarIcon,
      label: 'Avg Traffic',
      value: summary.avgTraffic ?? 0,
      history: historyData.traffic?.values,
      accent: (summary.avgTraffic ?? 0) >= 60 ? '#f97316' : (summary.avgTraffic ?? 0) >= 35 ? '#fbbf24' : '#34d399',
      bar: (summary.avgTraffic ?? 0) >= 60 ? 'from-orange-500 to-amber-300' : (summary.avgTraffic ?? 0) >= 35 ? 'from-amber-400 to-yellow-300' : 'from-emerald-400 to-cyan-400',
    },
    {
      id: 'power',
      Icon: BoltIcon,
      label: 'Avg Power',
      value: summary.avgPower ?? 0,
      history: historyData.power?.values,
      accent: '#fbbf24',
      bar: 'from-amber-500 to-yellow-300',
    },
    {
      id: 'pollution',
      Icon: WindIcon,
      label: 'Avg Pollution',
      value: summary.avgPollution ?? 0,
      history: historyData.pollution?.values,
      accent: (summary.avgPollution ?? 0) >= 60 ? '#f87171' : '#2dd4bf',
      bar: (summary.avgPollution ?? 0) >= 60 ? 'from-rose-500 to-orange-400' : 'from-emerald-400 to-teal-300',
    },
    {
      id: 'happiness',
      Icon: (props) => <SmileIcon {...props} happy={(summary.happiness ?? 0) >= 70} />,
      label: 'City Happiness',
      value: summary.happiness ?? 0,
      history: historyData.happiness?.values,
      accent: (summary.happiness ?? 0) >= 70 ? '#34d399' : '#f87171',
      bar: (summary.happiness ?? 0) >= 70 ? 'from-emerald-400 to-green-300' : 'from-rose-500 to-amber-400',
    },
  ];

  const getDistrictTheme = (d) => {
    if (d.powerOn === false) {
      return {
        label: 'OFFLINE',
        pill: 'border-rose-400/70 text-rose-200 bg-rose-500/20',
        border: 'border-rose-500/75 shadow-[0_0_26px_rgba(244,63,94,0.28)]',
        leftRail: 'bg-rose-400',
        rightRail: 'bg-rose-400',
      };
    }
    if (d.activeEvent || (d.traffic ?? 0) >= 85) {
      return {
        label: 'CRITICAL TRAFFIC',
        pill: 'border-rose-400/70 text-rose-200 bg-rose-500/20',
        border: 'border-rose-500/75 shadow-[0_0_26px_rgba(244,63,94,0.28)]',
        leftRail: 'bg-rose-400',
        rightRail: 'bg-emerald-400/75',
      };
    }
    if ((d.pollution ?? 0) >= 70) {
      return {
        label: 'HIGH EMISSIONS',
        pill: 'border-amber-400/70 text-amber-200 bg-amber-500/20',
        border: 'border-amber-400/70 shadow-[0_0_26px_rgba(251,191,36,0.25)]',
        leftRail: 'bg-amber-400',
        rightRail: 'bg-rose-400/80',
      };
    }
    if ((d.traffic ?? 0) >= 40) {
      return {
        label: 'CONGESTED',
        pill: 'border-amber-400/70 text-amber-200 bg-amber-500/20',
        border: 'border-cyan-400/70 shadow-[0_0_26px_rgba(34,211,238,0.25)]',
        leftRail: 'bg-cyan-400',
        rightRail: 'bg-cyan-300',
      };
    }
    return {
      label: allStabilized ? 'OPTIMAL' : 'STABLE',
      pill: 'border-emerald-400/70 text-emerald-200 bg-emerald-500/20',
      border: 'border-emerald-400/75 shadow-[0_0_26px_rgba(52,211,153,0.28)]',
      leftRail: 'bg-emerald-400',
      rightRail: 'bg-emerald-300',
    };
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#030a0c] text-white">
      {/* Clearer Night City Skyline Background */}
      <div
        className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat opacity-80"
        style={{ backgroundImage: "url('/night-city.png')" }}
      />
      {/* Subtle HUD Grid Overlay */}
      <div
        className="pointer-events-none fixed inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(45,212,191,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(45,212,191,0.2) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />
      {/* Lighter gradient so the city shines through */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#030a0c]/60 via-[#030a0c]/28 to-[#030a0c]/68" />

      {/* Header */}
      <header className="relative z-10 border-b border-emerald-400/25 bg-[#040d0f]/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <HeaderLogo />
            <div>
              <h1 className="text-xl font-extrabold tracking-[0.08em] uppercase leading-none">
                The Living City
              </h1>
              <p className="text-[10px] uppercase tracking-[0.22em] text-emerald-300/90 flex items-center gap-2 mt-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Telemetry • Control Panel
              </p>
            </div>

            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="ml-2 rounded-md border border-white/25 bg-white/[0.08] hover:bg-white/[0.16] px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase transition cursor-pointer"
              >
                ← Home
              </button>
            )}
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="hidden sm:inline text-white/95 font-semibold text-sm">
              {formatExactTime(timestamp)}
            </span>
            <span className="hidden md:inline text-emerald-300 font-semibold">{pingMs}ms</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold tracking-wider">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
              ONLINE
            </span>

            {/* Top-Right Event Log / History Button */}
            <button
              type="button"
              onClick={() => setShowEventLog((v) => !v)}
              className="rounded-md border border-cyan-400/40 bg-cyan-500/15 hover:bg-cyan-500/25 px-3.5 py-1.5 text-xs font-sans font-bold tracking-wider uppercase text-cyan-200 transition cursor-pointer inline-flex items-center gap-2"
            >
              <HistoryIcon className="h-3.5 w-3.5" />
              Event Log
              {eventHistory.length > 0 && (
                <span className="rounded bg-cyan-400/25 px-1.5 py-0.5 text-[10px] font-mono text-cyan-100">
                  {eventHistory.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-6">
        {/* Top KPI Strip (chamfered translucent HUD boxes) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map(({ id, Icon, label, value, history, accent, bar }) => (
            <div
              key={id}
              className="relative border border-white/25 bg-gradient-to-br from-[#0b1e24]/58 to-[#050f12]/48 backdrop-blur-[6px] p-4 shadow-[inset_0_0_24px_rgba(255,255,255,0.04),0_10px_28px_rgba(0,0,0,0.45)]"
              style={{
                clipPath:
                  'polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="h-11 w-11 rounded-lg border flex items-center justify-center shrink-0"
                    style={{ borderColor: `${accent}88`, backgroundColor: `${accent}1f`, color: accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-white/65 truncate font-semibold">
                      {label}
                    </p>
                    <p className="text-2xl font-extrabold leading-tight font-mono" style={{ color: accent }}>
                      {value}%
                    </p>
                  </div>
                </div>
                <Sparkline values={history} color={accent} id={id} />
              </div>
              <div className="mt-3 h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r transition-all duration-500 ${bar}`}
                  style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Slim Dismissible Stabilized Banner */}
        {allStabilized && !bannerDismissed && (
          <div className="mt-5 rounded-lg border border-cyan-300/75 bg-gradient-to-r from-cyan-950/85 via-emerald-950/85 to-cyan-950/85 backdrop-blur-xl px-5 py-3 shadow-[0_0_28px_rgba(34,211,238,0.32)] flex items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-black font-bold text-xs">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <span className="font-extrabold tracking-wide text-white uppercase">
                Perfect That Is Done!
              </span>
              <span className="font-semibold text-emerald-300 uppercase text-xs tracking-wider">
                All Districts Stabilized • System Nominal
              </span>
            </div>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              className="text-white/65 hover:text-white text-sm font-bold px-2 cursor-pointer"
              aria-label="Dismiss banner"
            >
              ✕
            </button>
          </div>
        )}

        {/* 2x2 District HUD Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {localDistricts.map((district) => {
            const isPowerOn = district.powerOn !== false;
            const isBusy = !!loading[district.id];
            const isHighlighted = highlight.districtId === district.id;
            const theme = getDistrictTheme(district);
            const type = getDistrictType(district.name);
            const hasAlert = Boolean(district.activeEvent);

            return (
              <div
                key={district.id}
                className={`relative rounded-xl border border-t-white/35 bg-gradient-to-br from-[#0b1e24]/50 via-[#061216]/38 to-[#040c0f]/58 backdrop-blur-[6px] p-6 transition-all duration-300 flex flex-col gap-4 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] ${theme.border} ${
                isHighlighted ? 'ring-2 ring-cyan-300' : ''
                }`}
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                <CornerRivets />
                <span className={`pointer-events-none absolute left-0 top-5 bottom-5 w-[3.5px] rounded-r-full ${theme.leftRail} shadow-[0_0_12px_currentColor]`} />
                <span className={`pointer-events-none absolute right-0 top-5 bottom-5 w-[3.5px] rounded-l-full ${theme.rightRail} shadow-[0_0_12px_currentColor]`} />

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="h-11 w-11 rounded-lg border border-white/25 bg-white/[0.08] flex items-center justify-center shrink-0">
                      <DistrictBadgeIcon type={type} />
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold tracking-[0.06em] uppercase text-white leading-tight">
                        {district.name}
                      </h3>
                      <p className="text-xs text-white/70 mt-0.5">{getSubtitle(district.name)}</p>
                    </div>
                  </div>
                  {allStabilized && <DistrictWireframe type={type} />}
                </div>

                {hasAlert ? (
                  <div className="rounded-md border border-rose-400/60 bg-rose-500/20 px-3.5 py-2.5 flex items-center justify-between text-xs">
                    <span className="font-bold tracking-wider text-rose-100 uppercase inline-flex items-center gap-2">
                      <AlertIcon className="h-3.5 w-3.5 text-rose-300" />
                      {district.activeEvent.type}
                    </span>
                    <span className="font-mono text-rose-200/90">
                      {formatRelativeTime(district.activeEvent.startedAt, now)}
                    </span>
                  </div>
                ) : (
                  <div className="rounded-md border border-emerald-400/60 bg-emerald-500/18 px-3.5 py-2.5 text-xs font-bold tracking-wider text-emerald-200 uppercase inline-flex items-center gap-2">
                    <CheckIcon className="h-3.5 w-3.5 text-emerald-300" />
                    Traffic Flowing • {allStabilized ? 'Nominal' : 'Stable'}
                  </div>
                )}

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { key: 'traffic', Icon: CarIcon, label: 'Traffic', value: district.traffic ?? 0 },
                    { key: 'power', Icon: BoltIcon, label: 'Power', value: district.power ?? 0 },
                    { key: 'pollution', Icon: WindIcon, label: 'Pollution', value: district.pollution ?? 0 },
                  ].map((m) => {
                    const barColor =
                      m.key === 'power'
                        ? 'from-amber-500 to-yellow-300'
                        : m.value >= 70
                        ? 'from-rose-500 to-orange-400'
                        : m.value >= 40
                        ? 'from-amber-400 to-yellow-300'
                        : m.key === 'pollution'
                        ? 'from-emerald-400 to-teal-300'
                        : 'from-emerald-400 to-cyan-400';

                    return (
                      <div key={m.key}>
                        <div className="flex items-center justify-between text-[11px] mb-1.5">
                          <span className="text-white/85 flex items-center gap-1.5 font-medium">
                            <m.Icon className="h-3.5 w-3.5 text-white/75" /> {m.label}
                          </span>
                          <span className="font-bold font-mono text-white">{m.value}%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r transition-all duration-500 ${barColor}`}
                            style={{ width: `${Math.min(100, Math.max(0, m.value))}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-auto pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAction(district.id, 'add_bus')}
                      disabled={isBusy}
                      className="rounded-md border border-white/25 bg-white/[0.08] hover:border-cyan-400/70 hover:bg-cyan-400/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide transition cursor-pointer disabled:opacity-50"
                    >
                      + Add Bus
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAction(district.id, 'plant_trees')}
                      disabled={isBusy}
                      className="rounded-md border border-white/25 bg-white/[0.08] hover:border-emerald-400/70 hover:bg-emerald-400/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide transition cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5"
                    >
                      <TreeIcon className="h-3.5 w-3.5 text-emerald-300" /> Plant Trees
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAction(district.id, 'toggle_power')}
                      disabled={isBusy}
                      className={`rounded-md border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide transition cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5 ${
                        isPowerOn
                          ? 'border-white/25 bg-white/[0.08] hover:border-amber-400/70 hover:bg-amber-400/15'
                          : 'border-rose-400/75 bg-rose-500/25 text-rose-100 hover:bg-rose-500/40'
                      }`}
                    >
                      <BoltIcon className="h-3.5 w-3.5" /> {isPowerOn ? 'Toggle Power' : 'Restore Power'}
                    </button>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 text-[10px] font-bold tracking-wider uppercase ${theme.pill}`}
                  >
                    {theme.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Slide-Over Event Log / History Drawer */}
      {showEventLog && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            onClick={() => setShowEventLog(false)}
          />
          <aside className="relative z-10 h-full w-full max-w-md border-l border-cyan-400/35 bg-[#051013]/95 backdrop-blur-xl shadow-2xl flex flex-col">
            <div className="px-5 py-4 border-b border-white/15 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-extrabold tracking-[0.14em] uppercase text-white flex items-center gap-2">
                  <HistoryIcon className="h-4 w-4 text-cyan-300" />
                  Event History Log
                </h2>
                <p className="text-[11px] text-white/55 mt-0.5">
                  All alerts & operator actions with live elapsed time
                </p>
              </div>
              <div className="flex items-center gap-2">
              <button
                type="button"
               onClick={() => setEventHistory([])}
              className="rounded-md border border-rose-400/35 bg-rose-500/10 hover:bg-rose-500/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-rose-200 cursor-pointer"
              >
              Clear
              </button>
              <button
              type="button"
              onClick={() => setShowEventLog(false)}
              className="rounded-md border border-white/20 bg-white/10 hover:bg-white/20 px-2.5 py-1 text-xs font-bold cursor-pointer"
            > 
                 ✕
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {eventHistory.length === 0 ? (
                <p className="text-xs text-white/50 text-center py-12">
                  No events recorded yet.
                </p>
              ) : (
                eventHistory.map((ev) => (
                  <div
                    key={ev.key}
                    className={`rounded-lg border px-3.5 py-2.5 text-xs ${
                      ev.kind === 'alert'
                        ? 'border-rose-400/40 bg-rose-500/12'
                        : 'border-cyan-400/35 bg-cyan-500/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold tracking-wider uppercase text-white">
                        {ev.districtName}
                      </span>
                      <span className="font-mono text-[10px] text-white/60">
                        {formatRelativeTime(ev.timestamp, now)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span
                        className={`font-semibold uppercase tracking-wide text-[11px] ${
                          ev.kind === 'alert' ? 'text-rose-300' : 'text-cyan-200'
                        }`}
                      >
                        {ev.type}
                      </span>
                      <span className="font-mono text-[10px] text-white/55">
                        {formatExactTime(ev.timestamp)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Toasts */}
      {toasts.length > 0 && (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`rounded-lg border px-4 py-2.5 text-xs font-semibold backdrop-blur-xl shadow-2xl ${
                t.type === 'success'
                  ? 'border-emerald-400/45 bg-emerald-950/90 text-emerald-200'
                  : 'border-rose-400/45 bg-rose-950/90 text-rose-200'
              }`}
            >
              {t.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};