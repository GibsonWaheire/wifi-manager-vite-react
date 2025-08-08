import React from 'react';

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white/70">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-slate-500 md:flex-row">
        <div>
          © {new Date().getFullYear()} SkyLink · Built with React + Tailwind · Demo UI
        </div>
        <nav className="flex items-center gap-3">
          <a className="hover:text-slate-700" href="#">Terms</a>
          <a className="hover:text-slate-700" href="#">Privacy</a>
          <a className="hover:text-slate-700" href="#">Status</a>
        </nav>
      </div>
    </footer>
  );
}


