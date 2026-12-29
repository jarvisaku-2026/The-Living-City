import React from 'react';

export const LandingPage = ({ onEnter }) => {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden bg-[#040705] text-white flex flex-col items-center justify-center px-6 py-12 m-0"
      style={{ fontFamily: "'Orbitron', sans-serif" }}
    >
      {/* 🏙️ Slightly zoomed-in Night City Background Image */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-80 scale-[1.18] pointer-events-none transition-transform duration-1000"
        style={{ backgroundImage: "url('/night-city.png')" }}
      />

      {/* 🎭 Lighter Dark Gradient & Vignette Overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#040705]/60 via-[#040705]/25 to-[#040705]/78 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#040705_100%)] pointer-events-none" />

      {/* 🟢 Ambient Neon Glow Orbs */}
      <div className="pointer-events-none fixed -top-32 -left-40 h-96 w-96 rounded-full bg-lime-500/15 blur-[120px]" />
      <div className="pointer-events-none fixed -bottom-32 -right-40 h-[28rem] w-[28rem] rounded-full bg-emerald-500/15 blur-[130px]" />
      <div className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-lime-400/10 blur-[100px]" />

      {/* Subtle Corner Telemetry Labels */}
      <div className="hidden md:flex flex-col gap-1.5 fixed top-10 left-10 text-[10px] font-medium tracking-[0.25em] uppercase text-white/40 z-10">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-pulse shadow-[0_0_8px_#a3e635]" />
          Live Telemetry
        </span>
        <span>Grid Systems</span>
        <span>District Ecology</span>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-4xl w-full flex flex-col items-center text-center">
        {/* 3 Liquid Glass Preview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl mb-12">
          {[
            {
              title: 'Live Telemetry',
              subtitle: 'Real-time polling across 4 city districts',
              tag: 'Active',
            },
            {
              title: 'Grid & Transit',
              subtitle: 'Add buses, plant trees, toggle power instantly',
              tag: 'Control',
            },
            {
              title: 'Event Engine',
              subtitle: 'Track outages, jams & city happiness trends',
              tag: 'System',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="group relative h-36 sm:h-40 rounded-3xl overflow-hidden p-5 flex flex-col justify-end text-left transition-all duration-300 hover:-translate-y-1.5 border border-white/25"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 45%, rgba(255,255,255,0.09) 100%)',
                backdropFilter: 'blur(22px) saturate(180%)',
                WebkitBackdropFilter: 'blur(22px) saturate(180%)',
                boxShadow:
                  'inset 0 1px 1px rgba(255,255,255,0.55), inset 0 -1px 1px rgba(255,255,255,0.12), inset 1px 0 12px rgba(255,255,255,0.08), 0 18px 40px rgba(0,0,0,0.45)',
              }}
            >
              {/* Glossy Top-Edge Specular Reflection */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-60 transition-opacity duration-300 group-hover:opacity-90"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 100%)',
                }}
              />

              {/* Subtle Diagonal Shine Sweep on Hover */}
              <div className="pointer-events-none absolute -inset-full rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent" />

              <div className="relative z-10 flex items-center justify-between mb-auto">
                <div className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_12px_#a3e635]" />
                <span className="text-[9px] uppercase tracking-wider font-bold text-lime-300 bg-lime-400/15 border border-lime-400/35 px-2 py-0.5 rounded-full backdrop-blur-sm">
                  {card.tag}
                </span>
              </div>

              <h3 className="relative z-10 text-base font-bold tracking-wide text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                {card.title}
              </h3>
              <p className="relative z-10 text-xs text-white/75 mt-1 leading-snug">
                {card.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[0.04em] uppercase leading-none drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
          <span className="text-lime-400">THE LIVING</span>{' '}
          <span className="text-white">CITY.</span>
        </h1>

        {/* Tagline */}
        <p className="mt-5 max-w-xl text-sm sm:text-base text-white/70 leading-relaxed">
          A real-time smart city command center. Monitor traffic, power grids,
          and pollution across every district—and take instant action to keep
          your citizens thriving.
        </p>

        {/* Glow Pill CTA Button */}
        <button
          onClick={onEnter}
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-lime-400 px-8 py-3.5 text-sm font-bold tracking-wider uppercase text-black shadow-[0_0_30px_rgba(163,230,53,0.4)] transition-all duration-200 hover:bg-lime-300 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span>Open Control Panel</span>
          <span className="text-base leading-none">↗</span>
        </button>
      </div>
    </div>
  );
};