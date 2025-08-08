import React from 'react';

export default function SettingsPanel() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">Settings</h2>
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="text-sm font-medium">Branding</div>
        <div className="mt-2 grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-sm">Company Name<input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" defaultValue="Gibson Net Services"/></label>
          <label className="text-sm">Primary Color<input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" defaultValue="#0f172a"/></label>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="text-sm font-medium">Payments</div>
        <div className="mt-2 grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-sm">M‑Pesa Shortcode<input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="123456"/></label>
          <label className="text-sm">Callback URL<input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="https://api.example/callback/mpesa"/></label>
        </div>
      </div>
    </section>
  );
}


