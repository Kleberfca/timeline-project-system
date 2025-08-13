// src/components/Layout/Header.tsx
/**
 * Header principal do sistema
 * TOTALMENTE RESPONSIVO E PROFISSIONAL
 * Design moderno com transições suaves
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useSystemConfig } from '../../hooks/useSystemConfig';
import { MobileMenu } from './MobileMenu';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, signOut, isAdmin } = useAuth();
  const { logo } = useSystemConfig();
  const location = useLocation();
  const navigate = useNavigate();

  /**
   * Monitora scroll para adicionar sombra ao header
   */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /**
   * Fecha menus ao mudar de rota
   */
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileMenuOpen(false);
  }, [location]);

  /**
   * Verifica se link está ativo
   */
  const isActiveLink = (path: string) => {
    return location.pathname.startsWith(path);
  };

  /**
   * Handle logout
   */
  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  return (
    <>
      {/* Header Principal - Responsivo e com Glass Effect */}
      <header 
        className={`
          sticky top-0 z-sticky bg-white
          transition-all duration-300 ease-professional
          ${isScrolled 
            ? 'shadow-soft-md backdrop-blur-soft bg-opacity-95' 
            : 'border-b border-brand-lighter'
          }
        `}
      >
        <div className="container-responsive">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Lado Esquerdo - Logo e Nav Desktop */}
            <div className="flex items-center flex-1">
              {/* Mobile: Menu Hamburger (esquerda) */}
              {user && (
                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="lg:hidden p-2 rounded-professional hover:bg-brand-lighter 
                           transition-all duration-300 mr-3"
                  aria-label="Menu"
                >
                  <svg className="w-6 h-6 text-brand-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              )}
              
              {/* Logo - Responsivo */}
              <Link 
                to={user ? (isAdmin ? '/admin/dashboard' : '/cliente/dashboard') : '/'}
                className="flex items-center space-x-3 hover-lift rounded-professional p-1"
              >
                {logo ? (
                  <img 
                    src={logo} 
                    alt="Timeline Project System" 
                    className="h-10 w-auto object-contain"
                  />
                ) : (
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-brand-blue to-blue-600 
                                  rounded-professional flex items-center justify-center 
                                  shadow-soft-sm">
                      <span className="text-white font-bold text-xl">T</span>
                    </div>
                    <span className="hidden sm:block text-xl font-bold gradient-text">
                      Timeline
                    </span>
                  </div>
                )}
              </Link>
              
              {/* Desktop: Navegação principal com animações */}
              {user && (
                <nav className="hidden lg:flex items-center space-x-1 ml-10">
                  {isAdmin ? (
                    <>
                      <NavLink 
                        to="/admin/dashboard" 
                        active={isActiveLink('/admin/dashboard')}
                        icon="📊"
                      >
                        Dashboard
                      </NavLink>
                      <NavLink 
                        to="/admin/clientes" 
                        active={isActiveLink('/admin/clientes')}
                        icon="👥"
                      >
                        Clientes
                      </NavLink>
                      <NavLink 
                        to="/admin/projetos" 
                        active={isActiveLink('/admin/projetos')}
                        icon="📁"
                      >
                        Projetos
                      </NavLink>
                      <NavLink 
                        to="/admin/config" 
                        active={isActiveLink('/admin/config')}
                        icon="⚙️"
                      >
                        Configurações
                      </NavLink>
                    </>
                  ) : (
                    <>
                      <NavLink 
                        to="/cliente/dashboard" 
                        active={isActiveLink('/cliente/dashboard')}
                        icon="🏠"
                      >
                        Início
                      </NavLink>
                      <NavLink 
                        to="/cliente/projetos" 
                        active={isActiveLink('/cliente/projetos')}
                        icon="📋"
                      >
                        Meus Projetos
                      </NavLink>
                    </>
                  )}
                </nav>
              )}
            </div>

            {/* Lado Direito - Perfil e Ações */}
            {/* Desktop: Dropdown de perfil profissional */}
            {user && (
              <div className="hidden lg:block relative">
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center space-x-3 px-4 py-2 rounded-professional
                           hover:bg-brand-lighter transition-all duration-300
                           border border-transparent hover:border-brand-light"
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-right hidden xl:block">
                      <p className="text-sm font-medium text-brand-dark">
                        {user.nome}
                      </p>
                      <p className="text-xs text-brand-gray">
                        {isAdmin ? 'Administrador' : 'Cliente'}
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-br from-brand-blue to-blue-600 
                                  rounded-full flex items-center justify-center shadow-soft-sm">
                      <span className="text-white font-semibold">
                        {user.nome.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <svg 
                      className={`w-4 h-4 text-brand-gray transition-transform duration-300 
                                ${isProfileMenuOpen ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* Dropdown Menu - Animado */}
                {isProfileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-professional 
                                shadow-soft-xl border border-brand-lighter
                                animate-scale-in origin-top-right">
                    <div className="p-4 border-b border-brand-lighter">
                      <p className="text-sm font-medium text-brand-dark">{user.nome}</p>
                      <p className="text-xs text-brand-gray mt-1">{user.email}</p>
                    </div>
                    <div className="p-2">
                      <DropdownLink to="/perfil" icon="👤">
                        Meu Perfil
                      </DropdownLink>
                      <DropdownLink to="/alterar-senha" icon="🔐">
                        Alterar Senha
                      </DropdownLink>
                      <div className="my-2 border-t border-brand-lighter"></div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-3 py-2 
                                 text-sm text-red-600 rounded-soft
                                 hover:bg-red-50 transition-all duration-300"
                      >
                        <span>🚪</span>
                        <span>Sair</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile: Avatar/Logout (direita) - Design aprimorado */}
            {user && (
              <div className="lg:hidden flex items-center space-x-2">
                <Link
                  to="/perfil"
                  className="p-2 rounded-professional hover:bg-brand-lighter 
                           transition-all duration-300"
                >
                  <div className="w-9 h-9 bg-gradient-to-br from-brand-blue to-blue-600 
                                rounded-full flex items-center justify-center shadow-soft-sm">
                    <span className="text-white font-semibold text-sm">
                      {user.nome.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-professional hover:bg-brand-lighter 
                           transition-all duration-300"
                  aria-label="Sair"
                >
                  <svg className="w-5 h-5 text-brand-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Menu - Slide-in profissional */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />

      {/* Overlay para fechar dropdown - Com blur */}
      {isProfileMenuOpen && (
        <div 
          className="fixed inset-0 z-dropdown backdrop-blur-soft bg-black bg-opacity-10
                   animate-fade-in" 
          onClick={() => setIsProfileMenuOpen(false)}
        />
      )}
    </>
  );
};

/**
 * Componente NavLink para navegação desktop
 */
const NavLink: React.FC<{
  to: string;
  active: boolean;
  icon: string;
  children: React.ReactNode;
}> = ({ to, active, icon, children }) => (
  <Link
    to={to}
    className={`
      px-4 py-2 rounded-professional text-sm font-medium 
      transition-all duration-300 ease-professional
      flex items-center space-x-2
      ${active
        ? 'bg-brand-blue text-white shadow-soft-sm'
        : 'text-brand-gray hover:text-brand-dark hover:bg-brand-lighter'
      }
    `}
  >
    <span className="text-base">{icon}</span>
    <span>{children}</span>
  </Link>
);

/**
 * Componente DropdownLink para menu dropdown
 */
const DropdownLink: React.FC<{
  to: string;
  icon: string;
  children: React.ReactNode;
}> = ({ to, icon, children }) => (
  <Link
    to={to}
    className="flex items-center space-x-3 px-3 py-2 text-sm text-brand-dark 
             rounded-soft hover:bg-brand-lighter transition-all duration-300"
  >
    <span>{icon}</span>
    <span>{children}</span>
  </Link>
);