import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

/**
 * Página de acesso não autorizado
 */
export const UnauthorizedPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-very-light py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <Card className="text-center">
          <AlertTriangle className="mx-auto h-12 w-12 text-red-500 mb-4" />
          
          <h1 className="text-xl font-semibold text-gray-dark mb-2">
            Acesso Não Autorizado
          </h1>
          
          <p className="text-gray-medium mb-6">
            Você não tem permissão para acessar esta página.
            Entre em contato com o administrador se acredita que isso é um erro.
          </p>
          
          <div className="space-y-3">
            <Button as={Link} to="/dashboard" fullWidth>
              Voltar ao Dashboard
            </Button>
            
            <Button 
              as={Link} 
              to="/login" 
              variant="secondary" 
              fullWidth
            >
              Fazer Login Novamente
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};