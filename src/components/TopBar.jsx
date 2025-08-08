import React from 'react';

export default function TopBar({ view, onSwitch }) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-500" />
          <div className="font-bold tracking-tight text-slate-800">SkyLink Wi‑Fi</div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">Demo</span>
        </div>
        <nav className="flex items-center gap-2">
          <button
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              view === 'portal'
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
            onClick={() => onSwitch('portal')}
          >
            Captive Portal
          </button>
          <button
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              view === 'admin'
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
            onClick={() => onSwitch('admin')}
          >
            Admin Dashboard
          </button>
        </nav>
      </div>
    </header>
  );
}


