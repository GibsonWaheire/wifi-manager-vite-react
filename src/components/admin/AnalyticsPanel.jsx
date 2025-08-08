import React from 'react';

export default function AnalyticsPanel() {
  return (
    <section>
      <h2 className="text-xl font-bold">Analytics</h2>
      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
        {['Sessions (24h)', 'Top Talkers', 'Revenue (KES)']?.map((title) => (
          <div key={title} className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-sm text-slate-500">{title}</div>
            <div className="mt-2 h-32 w-full rounded-xl bg-gradient-to-br from-slate-100 to-slate-200" />
            <div className="mt-2 text-xs text-slate-500">Demo chart placeholder</div>
          </div>
        ))}
      </div>
    </section>
  );
}


