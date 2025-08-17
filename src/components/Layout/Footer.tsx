import React from 'react';

/**
 * Componente Footer clean e minimalista
 */
export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-very-light mt-auto">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          <div className="text-sm text-gray-light">
            © 2024 Sistema Timeline de Projetos. Todos os direitos reservados.
          </div>
          
          <div className="flex space-x-4 text-sm text-gray-light">
            <span>v1.0.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};