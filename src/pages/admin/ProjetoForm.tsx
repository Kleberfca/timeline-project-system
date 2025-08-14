// src/pages/admin/ProjetoForm.tsx
/**
 * Formulário de projeto - STUB
 * Substitua com implementação completa
 */

import React from 'react';
import { Link } from 'react-router-dom';

export const ProjetoForm: React.FC = () => {
  return (
    <div className="container-responsive py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-brand-dark">Novo Projeto</h1>
          <Link
            to="/admin/projetos"
            className="btn-secondary"
          >
            Voltar
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-professional shadow-card p-8">
        <p className="text-brand-gray text-center">Formulário de projeto em desenvolvimento</p>
      </div>
    </div>
  );
};