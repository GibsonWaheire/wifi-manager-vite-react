import React from 'react';

export default function VouchersPanel() {
  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Vouchers</h2>
        <div className="flex gap-2">
          <button className="rounded-xl bg-white px-4 py-2 text-sm font-medium ring-1 ring-slate-200">Export CSV</button>
          <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Generate</button>
        </div>
      </div>
      <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-500">
            <tr>
              <th className="px-4 py-2">Code</th>
              <th className="px-4 py-2">Plan</th>
              <th className="px-4 py-2">State</th>
              <th className="px-4 py-2">Expires</th>
            </tr>
          </thead>
          <tbody>
            {[1,2,3,4,5].map((i)=> (
              <tr key={i} className="border-t">
                <td className="px-4 py-2 font-mono">NYAHURURU‑{1000+i}</td>
                <td className="px-4 py-2">Day Pass</td>
                <td className="px-4 py-2"><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700">unused</span></td>
                <td className="px-4 py-2">2025‑12‑31</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}


