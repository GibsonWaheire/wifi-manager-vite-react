import React from 'react';

export default function Tabs({ value, onChange, tabs }) {
  return (
    <div className="flex gap-2">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
            value === t.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}


