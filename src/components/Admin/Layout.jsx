// frontend/src/components/Admin/Layout.jsx
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="mt-16 min-h-screen bg-gray-50 flex">
      {/* Sidebar: pass mobile state so it can close after navigation */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main area */}
      <main className="flex-1 p-4 md:p-6">
        {/* Top bar for small screens */}
        <div className="md:hidden mb-4 flex items-center justify-between">
          <button
            onClick={() => setMobileOpen(prev => !prev)}
            className="p-2 rounded-md bg-white shadow"
            aria-label="Toggle sidebar"
          >
            {/* hamburger */}
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="text-lg font-semibold">Admin</div>
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center">A</div>
        </div>

        {/* Outlet renders the nested admin routes (Overview, Products, etc.) */}
        <div className="space-y-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
