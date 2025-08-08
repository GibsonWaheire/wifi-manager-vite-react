import React, { useState } from 'react';

import TopBar from './components/TopBar';
import CaptivePortal from './components/portal/CaptivePortal';
import AdminDashboard from './components/admin/AdminDashboard';
import SiteFooter from './components/common/SiteFooter';

/**
 * Wi‑Fi Manager Demo UI
 * - Captive Portal (guest)
 * - Admin Dashboard (multi-tenant)
 * TailwindCSS required.
 */

export default function App() {
  const [view, setView] = useState('portal');
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:ring-2 focus:ring-blue-600">Skip to main content</a>
      <TopBar view={view} onSwitch={setView} />
      <main id="main">
        {view === 'portal' ? <CaptivePortal /> : <AdminDashboard />}
      </main>
      <SiteFooter />
    </div>
  );
}
