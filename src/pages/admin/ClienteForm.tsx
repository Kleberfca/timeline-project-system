// src/pages/admin/ClienteForm.tsx
/**
 * Formulário de cliente - STUB
 * Substitua com implementação completa
 */

import React from 'react';
import { Link } from 'react-router-dom';

export const ClienteForm: React.FC = () => {
  return (
    <div className="container-responsive py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-brand-dark">Novo Cliente</h1>
          <Link
            to="/admin/clientes"
            className="btn-secondary"
          >
            Voltar
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-professional shadow-card p-8">
        <p className="text-brand-gray text-center">Formulário de cliente em desenvolvimento</p>
      </div>
    </div>
  );
};