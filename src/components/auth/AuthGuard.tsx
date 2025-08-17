import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from '@/contexts/AuthContext';
import { UserType } from '@/types/common';

interface AuthGuardProps {
  children: React.ReactNode;
  requiredUserType?: UserType;
  requireAuth?: boolean;
}

/**
 * Componente para controle de acesso baseado em autenticação e tipo de usuário
 */
export const AuthGuard: React.FC<AuthGuardProps> = ({
  children,
  requiredUserType,
  requireAuth = true,
}) => {
  const { user, loading } = useAuthContext();
  const location = useLocation();

  // Mostrar loading enquanto verifica autenticação
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-very-light">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-gray-medium">Carregando...</p>
        </div>
      </div>
    );
  }

  // Se não está autenticado e precisa estar
  if (requireAuth && !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Se está autenticado mas não deveria (página de login)
  if (!requireAuth && user) {
    return <Navigate to="/dashboard" replace />;
  }

  // Verificar tipo de usuário específico
  if (user && requiredUserType && user.user_type !== requiredUserType) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};