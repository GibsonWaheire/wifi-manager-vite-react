import React, { useState } from 'react';
import OverviewPanel from './OverviewPanel';
import SitesPanel from './SitesPanel';
import SSIDsPanel from './SSIDsPanel';
import VouchersPanel from './VouchersPanel';
import AnalyticsPanel from './AnalyticsPanel';
import SettingsPanel from './SettingsPanel';
import Modal from '../common/Modal';
import SSIDForm from './SSIDForm';

export default function AdminDashboard() {
  const [section, setSection] = useState('overview');
  const [showSSIDForm, setShowSSIDForm] = useState(false);

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-12 gap-6 px-4 py-8">
      {/* Sidebar */}
      <aside className="col-span-12 h-max rounded-3xl border border-slate-200 bg-white p-4 md:sticky md:top-24 md:col-span-3">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-500" />
          <div>
            <div className="text-xs font-medium text-slate-500">Tenant</div>
            <div className="font-semibold">Gibson Café</div>
          </div>
        </div>
        <nav className="mt-4 space-y-1">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'sites', label: 'Sites' },
            { id: 'ssids', label: 'SSIDs' },
            { id: 'vouchers', label: 'Vouchers' },
            { id: 'analytics', label: 'Analytics' },
            { id: 'settings', label: 'Settings' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              className={`w-full rounded-2xl px-3 py-2 text-left text-sm font-medium transition ${
                section === item.id ? 'bg-slate-900 text-white' : 'hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main className="col-span-12 space-y-6 md:col-span-9">
        {section === 'overview' && <OverviewPanel />}
        {section === 'sites' && <SitesPanel />}
        {section === 'ssids' && <SSIDsPanel onCreate={() => setShowSSIDForm(true)} />}
        {section === 'vouchers' && <VouchersPanel />}
        {section === 'analytics' && <AnalyticsPanel />}
        {section === 'settings' && <SettingsPanel />}
      </main>

      {/* Modal */}
      {showSSIDForm && (
        <Modal onClose={() => setShowSSIDForm(false)} title="Create SSID">
          <SSIDForm onCancel={() => setShowSSIDForm(false)} />
        </Modal>
      )}
    </div>
  );
}


