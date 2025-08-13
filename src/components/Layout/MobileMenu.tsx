// src/components/Layout/MobileMenu.tsx
/**
 * Menu mobile com slide-in profissional
 * Animações suaves e design moderno
 * Touch-friendly e acessível
 */

import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const { user, signOut, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  /**
   * Previne scroll do body quando menu está aberto
   */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  /**
   * Fecha menu ao clicar ESC
   */
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  /**
   * Handle logout
   */
  const handleLogout = async () => {
    try {
      await signOut();
      onClose();
      navigate('/login');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  /**
   * Verifica se link está ativo
   */
  const isActiveLink = (path: string) => {
    return location.pathname.startsWith(path);
  };

  if (!user) return null;

  /**
   * Links de navegação baseados no tipo de usuário
   */
  const navigationLinks = isAdmin ? [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/admin/clientes', label: 'Clientes', icon: '👥' },
    { path: '/admin/projetos', label: 'Projetos', icon: '📁' },
    { path: '/admin/config', label: 'Configurações', icon: '⚙️' },
  ] : [
    { path: '/cliente/dashboard', label: 'Início', icon: '🏠' },
    { path: '/cliente/projetos', label: 'Meus Projetos', icon: '📋' },
  ];

  return (
    <>
      {/* Overlay com blur */}
      <div
        className={`
          fixed inset-0 z-modal-backdrop 
          transition-all duration-300 ease-professional
          ${isOpen 
            ? 'opacity-100 pointer-events-auto backdrop-blur-soft bg-black/20' 
            : 'opacity-0 pointer-events-none'
          }
        `}
        onClick={onClose}
      />

      {/* Menu Slide-in - Design Profissional */}
      <div
        className={`
          fixed top-0 left-0 h-full w-80 max-w-[85vw] z-modal
          bg-white shadow-2xl
          transform transition-transform duration-300 ease-professional
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Header do Menu */}
        <div className="bg-gradient-to-r from-brand-blue to-blue-600 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold text-lg">Menu</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-professional bg-white/20 hover:bg-white/30
                       transition-all duration-300"
              aria-label="Fechar menu"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Info do usuário */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">
                {user.nome.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-white font-medium">{user.nome}</p>
              <p className="text-white/80 text-sm">
                {isAdmin ? 'Administrador' : 'Cliente'}
              </p>
            </div>
          </div>
        </div>

        {/* Navegação Principal */}
        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1">
            {navigationLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={onClose}
                  className={`
                    flex items-center space-x-3 px-4 py-3 rounded-professional
                    transition-all duration-300 ease-professional
                    ${isActiveLink(link.path)
                      ? 'bg-brand-blue text-white shadow-soft-sm'
                      : 'hover:bg-brand-lighter text-brand-dark'
                    }
                  `}
                >
                  <span className="text-xl">{link.icon}</span>
                  <span className="font-medium">{link.label}</span>
                  {isActiveLink(link.path) && (
                    <svg className="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" 
                            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" 
                            clipRule="evenodd" />
                    </svg>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Divider */}
          <div className="my-6 border-t border-brand-lighter"></div>

          {/* Links da conta */}
          <ul className="space-y-1">
            <li>
              <Link
                to="/perfil"
                onClick={onClose}
                className="flex items-center space-x-3 px-4 py-3 rounded-professional
                         hover:bg-brand-lighter text-brand-dark transition-all duration-300"
              >
                <span className="text-xl">👤</span>
                <span className="font-medium">Meu Perfil</span>
              </Link>
            </li>
            <li>
              <Link
                to="/alterar-senha"
                onClick={onClose}
                className="flex items-center space-x-3 px-4 py-3 rounded-professional
                         hover:bg-brand-lighter text-brand-dark transition-all duration-300"
              >
                <span className="text-xl">🔐</span>
                <span className="font-medium">Alterar Senha</span>
              </Link>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-professional
                         hover:bg-red-50 text-red-600 transition-all duration-300"
              >
                <span className="text-xl">🚪</span>
                <span className="font-medium">Sair</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Footer do menu */}
        <div className="p-4 border-t border-brand-lighter bg-brand-lighter/30">
          <div className="text-center">
            <p className="text-xs text-brand-gray">
              Timeline Project System
            </p>
            <p className="text-xs text-brand-light mt-1">
              Versão 1.0.0 • © 2025
            </p>
          </div>
        </div>
      </div>
    </>
  );
};