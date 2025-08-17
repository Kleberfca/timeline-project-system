import React from 'react';
import { Menu, User, LogOut } from 'lucide-react';
import { useAuthContext } from '@/contexts/AuthContext';

interface HeaderProps {
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
}

/**
 * Componente Header responsivo com navegação
 */
export const Header: React.FC<HeaderProps> = ({ onToggleSidebar, sidebarOpen }) => {
  const { user, logout } = useAuthContext();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-very-light">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo e Menu Hamburger */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-md text-gray-medium hover:bg-gray-very-light lg:hidden"
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          
          <div className="flex items-center">
            <h1 className="text-xl font-semibold text-gray-dark hidden sm:block">
              Sistema Timeline
            </h1>
            <h1 className="text-lg font-semibold text-gray-dark sm:hidden">
              Timeline
            </h1>
          </div>
        </div>

        {/* Desktop - Menu completo */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-md text-gray-medium hover:bg-gray-very-light"
            aria-label="Toggle sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {/* Perfil do usuário */}
        {user && (
          <div className="flex items-center space-x-3">
            {/* Informações do usuário - oculta em mobile muito pequeno */}
            <div className="hidden mobile-small:flex flex-col items-end">
              <span className="text-sm font-medium text-gray-dark">
                {user.name}
              </span>
              <span className="text-xs text-gray-medium capitalize">
                {user.user_type === 'admin' ? 'Administrador' : 'Cliente'}
              </span>
            </div>

            {/* Avatar */}
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              
              {/* Botão de logout */}
              <button
                onClick={handleLogout}
                className="p-2 rounded-md text-gray-medium hover:bg-gray-very-light hover:text-red-600 transition-colors"
                aria-label="Logout"
                title="Sair"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};