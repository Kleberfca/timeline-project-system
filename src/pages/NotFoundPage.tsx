import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

/**
 * Página 404 - Não encontrado
 */
export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-very-light py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <Card className="text-center">
          <Search className="mx-auto h-12 w-12 text-gray-light mb-4" />
          
          <h1 className="text-2xl font-bold text-gray-dark mb-2">
            404
          </h1>
          
          <h2 className="text-lg font-semibold text-gray-dark mb-2">
            Página não encontrada
          </h2>
          
          <p className="text-gray-medium mb-6">
            A página que você está procurando não existe ou foi movida.
          </p>
          
          <Button as={Link} to="/dashboard" fullWidth>
            <Home className="h-4 w-4 mr-2" />
            Voltar ao Dashboard
          </Button>
        </Card>
      </div>
    </div>
  );
};