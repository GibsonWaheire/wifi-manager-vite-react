import React, { useMemo } from 'react';

export default function SSIDsPanel({ onCreate }) {
  const rows = useMemo(
    () => [
      { name: 'SkyLink‑Guest', vlan: 20, security: 'Open + Portal', rate: '10/5 Mbps', schedule: '6:00‑22:00' },
      { name: 'SkyLink‑Staff', vlan: 30, security: 'WPA2‑PSK', rate: 'No limit', schedule: '24/7' },
      { name: 'POS', vlan: 40, security: 'WPA2‑Enterprise', rate: '2/2 Mbps', schedule: '24/7' },
    ],
    []
  );

  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">SSIDs</h2>
        <button onClick={onCreate} className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">New SSID</button>
      </div>
      <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-500">
            <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">VLAN</th>
              <th className="px-4 py-2">Security</th>
              <th className="px-4 py-2">Rate Limit</th>
              <th className="px-4 py-2">Schedule</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-t">
                <td className="px-4 py-2 font-medium">{r.name}</td>
                <td className="px-4 py-2">{r.vlan}</td>
                <td className="px-4 py-2">{r.security}</td>
                <td className="px-4 py-2">{r.rate}</td>
                <td className="px-4 py-2">{r.schedule}</td>
                <td className="px-4 py-2">
                  <div className="flex gap-2">
                    <button className="rounded-lg bg-slate-100 px-2 py-1 text-xs">Edit</button>
                    <button className="rounded-lg bg-slate-100 px-2 py-1 text-xs">Disable</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}


