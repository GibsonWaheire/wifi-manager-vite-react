import React from 'react';

export default function BrandCard() {
  return (
    <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="size-10 rounded-2xl bg-slate-900" />
        <div>
          <div className="text-sm font-semibold tracking-tight">Brought to you by</div>
          <div className="text-lg font-bold">Gibson Net Services</div>
        </div>
      </div>
      <p className="mt-3 text-sm text-slate-600">Need help? Call +254 700 000 000 • support@skylink.example</p>
    </div>
  );
}


