import React from 'react';

export default function SSIDForm({ onCancel }) {
  return (
    <form className="space-y-3" onSubmit={(e)=>e.preventDefault()}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <label className="text-sm">Name<input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="SkyLink‑Guest" /></label>
        <label className="text-sm">VLAN<input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="20" /></label>
        <label className="text-sm">Security<select className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2"><option>Open + Portal</option><option>WPA2‑PSK</option><option>WPA2‑Enterprise</option></select></label>
        <label className="text-sm">Rate Limit (Down/Up)<input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="10/5 Mbps" /></label>
        <label className="text-sm md:col-span-2">Schedule<input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="Mon‑Sun 06:00‑22:00" /></label>
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="rounded-xl bg-white px-4 py-2 text-sm font-medium ring-1 ring-slate-200">Cancel</button>
        <button type="submit" className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Create</button>
      </div>
    </form>
  );
}


