import React, { useState } from 'react';
import BrandCard from './BrandCard';
import Tabs from '../common/Tabs';
import TermsFooter from '../common/TermsFooter';

export default function CaptivePortal() {
  const [tab, setTab] = useState('plans');
  const [selectedPlan, setSelectedPlan] = useState(null);

  const plans = [
    { id: 'free', name: 'Free (Basic)', price: 0, unit: 'KES', speed: '2 Mbps', cap: '30 mins', badge: 'Ad‑supported' },
    { id: 'day', name: 'Day Pass', price: 100, unit: 'KES', speed: '10 Mbps', cap: '24 hrs', popular: true },
    { id: 'pro', name: 'Pro 10GB', price: 1000, unit: 'KES', speed: '20 Mbps', cap: '10 GB' },
  ];

  return (
    <main className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 pb-16 pt-10 md:grid-cols-5">
      {/* left brand */}
      <section className="md:col-span-2">
        <div className="rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 p-8 text-white shadow-xl">
          <h1 className="text-3xl font-bold leading-tight">Welcome to <span className="whitespace-nowrap">SkyLink @ Westgate</span></h1>
          <p className="mt-2 text-white/90">Fast, secure Wi‑Fi. Choose a plan or sign in below to get online.</p>

          <ul className="mt-6 space-y-3 text-sm text-white/90">
            <li className="flex items-center gap-2"><span className="inline-block size-1.5 rounded-full bg-white"/> WPA2 + Captive Portal</li>
            <li className="flex items-center gap-2"><span className="inline-block size-1.5 rounded-full bg-white"/> M‑Pesa, Vouchers, OTP Login</li>
            <li className="flex items-center gap-2"><span className="inline-block size-1.5 rounded-full bg-white"/> Fair‑Use, No P2P, Family‑safe DNS</li>
          </ul>
        </div>
        <BrandCard />
      </section>

      {/* right login area */}
      <section className="md:col-span-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <Tabs value={tab} onChange={setTab} tabs={[
            { id: 'plans', label: 'Buy a Plan' },
            { id: 'voucher', label: 'Voucher' },
            { id: 'otp', label: 'Phone OTP' },
          ]} />

          {tab === 'plans' && (
            <div>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {plans.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPlan(p.id)}
                    className={`group relative rounded-2xl border p-5 text-left transition hover:shadow-md ${
                      selectedPlan === p.id ? 'border-slate-900' : 'border-slate-200'
                    }`}
                  >
                    {p.popular && (
                      <span className="absolute -top-2 right-3 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">Popular</span>
                    )}
                    <div className="text-lg font-semibold">{p.name}</div>
                    <div className="mt-1 text-sm text-slate-600">{p.speed} • {p.cap}</div>
                    <div className="mt-4 text-2xl font-bold">{p.unit} {p.price}</div>
                    {p.badge && <div className="mt-2 inline-block rounded-full bg-white px-2 py-0.5 text-xs text-slate-700 ring-1 ring-slate-200">{p.badge}</div>}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                <div className="text-sm text-slate-600">Selected: <span className="font-semibold text-slate-900">{selectedPlan ?? 'None'}</span></div>
                <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50" disabled={!selectedPlan}>
                  Pay with M‑Pesa (STK Push)
                </button>
              </div>
            </div>
          )}

          {tab === 'voucher' && (
            <form className="mt-6 space-y-4" onSubmit={(e)=>e.preventDefault()}>
              <label className="block text-sm font-medium">Voucher Code</label>
              <input className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="E.g., NYAHURURU-9K7P-2FQ" />
              <button type="submit" className="w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Connect</button>
            </form>
          )}

          {tab === 'otp' && (
            <form className="mt-6 space-y-4" onSubmit={(e)=>e.preventDefault()}>
              <label className="block text-sm font-medium">Phone Number</label>
              <input className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="07xx xxx xxx" />
              <button type="submit" className="w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Send OTP</button>
            </form>
          )}
        </div>

        <TermsFooter />
      </section>
    </main>
  );
}


