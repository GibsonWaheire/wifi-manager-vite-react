import React from 'react';
import Panel from '../common/Panel';

export default function OverviewPanel() {
  const cards = [
    { label: 'APs Online', value: 18, meta: '+2 today' },
    { label: 'Active Clients', value: 126, meta: 'peak 14:00' },
    { label: 'Throughput', value: '420 Mbps', meta: 'last 5m' },
    { label: 'Auth Success', value: '98.4%', meta: '24h' },
  ];
  return (
    <section>
      <h2 className="text-xl font-bold">Overview</h2>
      <div className="mt-3 grid grid-cols-2 gap-4 md:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">{c.label}</div>
            <div className="mt-1 text-2xl font-bold">{c.value}</div>
            <div className="text-xs text-slate-500">{c.meta}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Panel title="Top Sites by Load">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="py-2">Site</th>
                <th>Clients</th>
                <th>Utilization</th>
              </tr>
            </thead>
            <tbody>
              {['Westgate', 'CBD‑Annex', 'Kasuku Mall', 'Nyahururu Plaza'].map((s, i) => (
                <tr key={s} className="border-t">
                  <td className="py-2">{s}</td>
                  <td>{[56, 38, 22, 10][i]}</td>
                  <td>{['76%', '61%', '33%', '20%'][i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <Panel title="Recent Alerts">
          <ul className="space-y-2 text-sm">
            <li className="rounded-xl bg-amber-50 p-2">AP‑23 offline (Westgate 2F) • 5m</li>
            <li className="rounded-xl bg-rose-50 p-2">Radius acct lag &gt; 10s • 12m</li>
            <li className="rounded-xl bg-emerald-50 p-2">Firmware job succeeded • 1h</li>
          </ul>
        </Panel>
      </div>
    </section>
  );
}


