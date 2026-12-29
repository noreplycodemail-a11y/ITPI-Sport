import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { BusyProvider } from '../../context/BusyContext';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <BusyProvider>
      <div className="min-h-screen bg-slate-50 text-slate-800 flex font-sans">
        <Sidebar 
          isOpen={sidebarOpen} 
          isCollapsed={sidebarCollapsed}
          onToggleCollapsed={() => setSidebarCollapsed(!sidebarCollapsed)}
          onClose={() => setSidebarOpen(false)} 
        />

        {/* Main Wrapper */}
        <div className={`flex-1 flex flex-col min-w-0 ${sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'}`}>
          <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

          <main className="flex-1 p-3 sm:p-6 md:p-8 bg-slate-50 w-full overflow-x-hidden">
            <Outlet />
          </main>
        </div>
      </div>
    </BusyProvider>
  );
}
