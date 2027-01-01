import React from 'react';
import { useAutoTheme } from '../hooks/useAutoTheme';

export const LandingPage = ({ onEnter }) => {
  const isNight = useAutoTheme();

  return (
    <div
      className={`relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center px-6 py-12 m-0 transition-colors duration-700 ${
        isNight ? 'bg-[#040705] text-white' : 'bg-[#0f172a] text-white'
      }`}
      style={{ fontFamily: "'Rajdhani', sans-serif" }}
    >
      {/* 🏙️ Dynamic Day / Night Skyline Background */}
      <div
        className={`fixed inset-0 bg-cover bg-center bg-no-repeat scale-[1.12] pointer-events-none transition-all duration-1000 ${
          isNight ? 'opacity-80' : 'opacity-95'
        }`}
        style={{
          backgroundImage: isNight
            ? "url('/night-city.png')"
            : "url('/day-city.png')",
        }}
      />

      {/* 🎭 Adaptive Gradient & Vignette Overlay */}
      <div
        className={`fixed inset-0 pointer-events-none transition-all duration-700 ${
          isNight
            ? 'bg-gradient-to-b from-[#040705]/60 via-[#040705]/25 to-[#040705]/78'
            : 'bg-gradient-to-b from-slate-900/20 via-transparent to-slate-900/40'
        }`}
      />
      <div
        className={`fixed inset-0 pointer-events-none transition-all duration-700 ${
          isNight
            ? 'bg-[radial-gradient(circle_at_center,transparent_40%,#040705_100%)]'
            : 'bg-[radial-gradient(circle_at_center,transparent_50%,rgba(15,23,42,0.32)_100%)]'
        }`}
      />

      {/* 🟢 Ambient Neon Glow Orbs */}
      <div className="pointer-events-none fixed -top-32 -left-40 h-96 w-96 rounded-full bg-lime-500/15 blur-[120px]" />
      <div className="pointer-events-none fixed -bottom-32 -right-40 h-[28rem] w-[28rem] rounded-full bg-emerald-500/15 blur-[130px]" />
      <div className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-lime-400/10 blur-[100px]" />

      {/* Subtle Corner Telemetry Labels */}
      <div
        className={`hidden md:flex flex-col gap-1.5 fixed top-10 left-10 text-[10px] font-medium tracking-[0.25em] uppercase z-10 transition-colors duration-700 ${
          isNight ? 'text-white/40' : 'text-white/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]'
        }`}
      >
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
              className={`group relative h-36 sm:h-40 rounded-3xl overflow-hidden p-5 flex flex-col justify-end text-left transition-all duration-300 hover:-translate-y-1.5 border ${
                isNight ? 'border-white/25' : 'border-white/80'
              }`}
              style={{
                background: isNight
                  ? 'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 45%, rgba(255,255,255,0.09) 100%)'
                  : 'linear-gradient(135deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.45) 45%, rgba(255,255,255,0.65) 100%)',
                backdropFilter: 'blur(22px) saturate(180%)',
                WebkitBackdropFilter: 'blur(22px) saturate(180%)',
                boxShadow: isNight
                  ? 'inset 0 1px 1px rgba(255,255,255,0.55), inset 0 -1px 1px rgba(255,255,255,0.12), inset 1px 0 12px rgba(255,255,255,0.08), 0 18px 40px rgba(0,0,0,0.45)'
                  : 'inset 0 1px 1px rgba(255,255,255,0.9), 0 12px 30px rgba(15,23,42,0.18)',
              }}
            >
              {/* Glossy Top-Edge Specular Reflection */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-60 transition-opacity duration-300 group-hover:opacity-90"
                style={{
                  background: isNight
                    ? 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 100%)'
                    : 'linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 100%)',
                }}
              />

              {/* Subtle Diagonal Shine Sweep on Hover */}
              <div className="pointer-events-none absolute -inset-full rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />

              <div className="relative z-10 flex items-center justify-between mb-auto">
                <div className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_12px_#a3e635]" />
                <span
                  className={`text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full backdrop-blur-sm border ${
                    isNight
                      ? 'text-lime-300 bg-lime-400/15 border-lime-400/35'
                      : 'text-emerald-700 bg-emerald-500/15 border-emerald-500/30'
                  }`}
                >
                  {card.tag}
                </span>
              </div>

              <h3
                className={`relative z-10 text-base font-bold tracking-wide ${
                  isNight
                    ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]'
                    : 'text-slate-900'
                }`}
              >
                {card.title}
              </h3>
              <p
                className={`relative z-10 text-xs mt-1 leading-snug ${
                  isNight ? 'text-white/75' : 'text-slate-700'
                }`}
              >
                {card.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Headline */}
        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[0.04em] uppercase leading-none">
          <span className="text-lime-400 [text-shadow:0_2px_12px_rgba(0,0,0,0.85),0_4px_24px_rgba(0,0,0,0.7)]">
            THE LIVING
          </span>{' '}
          <span className="text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_4px_30px_rgba(0,0,0,0.85)]">
            CITY.
          </span>
        </h1>

        {/* Tagline */}
        <p className="mt-5 max-w-xl text-sm sm:text-base font-medium leading-relaxed text-white/95 px-4 py-2 rounded-2xl bg-slate-950/35 backdrop-blur-sm border border-white/15 shadow-lg">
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