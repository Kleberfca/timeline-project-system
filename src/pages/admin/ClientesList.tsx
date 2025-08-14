// src/pages/admin/ClientesList.tsx
/**
 * Página de listagem de clientes - STUB
 * Substitua com implementação completa
 */

import React from 'react';
import { Link } from 'react-router-dom';

export const ClientesList: React.FC = () => {
  return (
    <div className="container-responsive py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-brand-dark">Clientes</h1>
            <p className="text-brand-gray mt-1">Gerencie os clientes do sistema</p>
          </div>
          <Link
            to="/admin/clientes/novo"
            className="btn-primary"
          >
            + Novo Cliente
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-professional shadow-card p-8 text-center">
        <p className="text-brand-gray">Lista de clientes em desenvolvimento</p>
      </div>
    </div>
  );
};