import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FolderOpen, 
  Calendar, 
  Settings, 
  X,
  FileText
} from 'lucide-react';
import { useAuthContext } from '@/contexts/AuthContext';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Componente Sidebar responsivo com navegação contextual
 */
export const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  const { user } = useAuthContext();
  const isAdmin = user?.user_type === 'admin';

  // Itens de navegação baseados no tipo de usuário
  const adminNavItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/clientes', icon: Users, label: 'Clientes' },
    { to: '/projetos', icon: FolderOpen, label: 'Projetos' },
    { to: '/templates', icon: FileText, label: 'Templates' },
    { to: '/sistema', icon: Settings, label: 'Sistema' },
  ];

  const clientNavItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/projetos', icon: FolderOpen, label: 'Meus Projetos' },
    { to: '/timeline', icon: Calendar, label: 'Timeline' },
  ];

  const navItems = isAdmin ? adminNavItems : clientNavItems;

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg border-r border-gray-very-light
    transform transition-transform duration-300 ease-in-out
    lg:relative lg:translate-x-0 lg:shadow-none
    ${open ? 'translate-x-0' : '-translate-x-full'}
  `;

  return (
    <>
      {/* Overlay para mobile */}
      {open && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={sidebarClasses}>
        <div className="flex flex-col h-full">
          {/* Header da sidebar - mobile */}
          <div className="flex items-center justify-between p-4 border-b border-gray-very-light lg:hidden">
            <h2 className="text-lg font-semibold text-gray-dark">Menu</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-md text-gray-medium hover:bg-gray-very-light"
              aria-label="Fechar menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navegação */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => onClose()}
                className={({ isActive }) => `
                  flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${isActive 
                    ? 'bg-primary text-white' 
                    : 'text-gray-medium hover:bg-gray-very-light hover:text-gray-dark'
                  }
                `}
              >
                <Icon className="h-5 w-5 mr-3" />
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Footer da sidebar */}
          <div className="p-4 border-t border-gray-very-light">
            <div className="text-xs text-gray-light">
              <p>Sistema Timeline v1.0</p>
              <p className="mt-1">
                {isAdmin ? 'Painel Administrativo' : 'Área do Cliente'}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};