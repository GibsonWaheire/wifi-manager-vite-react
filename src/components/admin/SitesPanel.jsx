import React from 'react';

export default function SitesPanel() {
  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Sites</h2>
        <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Add Site</button>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">Westgate L{i}</div>
                <div className="text-xs text-slate-500">Nairobi • 6 APs • 58 clients</div>
              </div>
              <button className="rounded-xl bg-slate-100 px-3 py-1 text-xs font-medium">Open</button>
            </div>
            <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
              <div className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600" style={{ width: `${20 * i}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


