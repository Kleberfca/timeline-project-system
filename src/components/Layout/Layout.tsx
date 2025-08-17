import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { useAuthContext } from '@/contexts/AuthContext';

/**
 * Layout principal da aplicação com grid flexível e adaptável
 */
export const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuthContext();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  if (!user) {
    return null; // AuthGuard irá redirecionar para login
  }

  return (
    <div className="min-h-screen bg-gray-very-light flex flex-col">
      {/* Header */}
      <Header 
        onToggleSidebar={toggleSidebar} 
        sidebarOpen={sidebarOpen} 
      />

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar 
          open={sidebarOpen} 
          onClose={closeSidebar} 
        />

        {/* Conteúdo principal */}
        <main className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 p-4 lg:p-6">
            <div className="max-w-7xl mx-auto">
              <Outlet />
            </div>
          </div>
          
          {/* Footer */}
          <Footer />
        </main>
      </div>
    </div>
  );
};