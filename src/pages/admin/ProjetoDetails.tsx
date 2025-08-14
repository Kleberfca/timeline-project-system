// src/pages/admin/ProjetoDetails.tsx
/**
 * Página de detalhes do projeto
 * Visualização da timeline e gestão de etapas
 */

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { projetoQueries } from '../../lib/supabase-queries';
import { Timeline } from '../../components/Timeline/Timeline';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { useNotification } from '../../contexts/NotificationContext';
import type { Projeto } from '../../types';

export const ProjetoDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [projeto, setProjeto] = useState<Projeto | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  /**
   * Carrega dados do projeto
   */
  useEffect(() => {
    const loadProjeto = async () => {
      if (!id) {
        navigate('/admin/projetos');
        return;
      }

      try {
        setLoading(true);
        const data = await projetoQueries.buscarPorId(id);
        setProjeto(data);
      } catch (error) {
        console.error('Erro ao carregar projeto:', error);
        showNotification('error', 'Erro ao carregar projeto');
        navigate('/admin/projetos');
      } finally {
        setLoading(false);
      }
    };

    loadProjeto();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!projeto) {
    return (
      <div className="container-responsive py-8">
        <div className="bg-white rounded-professional shadow-card p-12 text-center">
          <div className="text-6xl mb-4">❌</div>
          <h3 className="text-lg font-semibold text-brand-dark mb-2">
            Projeto não encontrado
          </h3>
          <Link
            to="/admin/projetos"
            className="btn-primary inline-flex items-center mt-4"
          >
            Voltar para Projetos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-responsive py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              to="/admin/projetos"
              className="p-2 rounded-professional hover:bg-brand-lighter transition-all duration-300"
            >
              <svg className="w-6 h-6 text-brand-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-brand-dark">
                {projeto.nome}
              </h1>
              <p className="text-brand-gray mt-1">
                Cliente: {projeto.cliente?.nome || 'Não definido'}
              </p>
            </div>
          </div>
          
          <Link
            to={`/admin/projetos/${projeto.id}/editar`}
            className="btn-secondary inline-flex items-center"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Editar Projeto
          </Link>
        </div>
      </div>

      {/* Informações do Projeto */}
      <div className="bg-white rounded-professional shadow-card p-6 mb-8">
        <h2 className="text-lg font-bold text-brand-dark mb-4">Informações do Projeto</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Status */}
          <div>
            <p className="text-sm text-brand-gray mb-1">Status</p>
            <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full
                           ${projeto.ativo 
                             ? 'bg-green-100 text-green-700' 
                             : 'bg-gray-100 text-gray-700'}`}>
              {projeto.ativo ? 'Ativo' : 'Inativo'}
            </span>
          </div>

          {/* Data de Início */}
          <div>
            <p className="text-sm text-brand-gray mb-1">Data de Início</p>
            <p className="font-medium text-brand-dark">
              {new Date(projeto.data_inicio).toLocaleDateString('pt-BR')}
            </p>
          </div>

          {/* Previsão de Término */}
          {projeto.data_fim_prevista && (
            <div>
              <p className="text-sm text-brand-gray mb-1">Previsão de Término</p>
              <p className="font-medium text-brand-dark">
                {new Date(projeto.data_fim_prevista).toLocaleDateString('pt-BR')}
              </p>
            </div>
          )}

          {/* Cliente */}
          <div>
            <p className="text-sm text-brand-gray mb-1">Cliente</p>
            <p className="font-medium text-brand-dark">
              {projeto.cliente?.nome || 'Não definido'}
            </p>
            {projeto.cliente?.email && (
              <p className="text-xs text-brand-gray mt-1">
                {projeto.cliente.email}
              </p>
            )}
          </div>
        </div>

        {/* Descrição */}
        {projeto.descricao && (
          <div className="mt-6 pt-6 border-t border-brand-lighter">
            <p className="text-sm text-brand-gray mb-2">Descrição</p>
            <p className="text-brand-dark">{projeto.descricao}</p>
          </div>
        )}
      </div>

      {/* Timeline do Projeto */}
      <div className="bg-white rounded-professional shadow-card p-6">
        <h2 className="text-lg font-bold text-brand-dark mb-6">
          Timeline do Projeto
        </h2>
        
        <Timeline projetoId={projeto.id} />
      </div>

      {/* Ações Rápidas */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-professional p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">
          Ações Rápidas
        </h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-white text-blue-700 border border-blue-300 
                     rounded-professional hover:bg-blue-50 transition-all duration-300"
          >
            <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Imprimir Timeline
          </button>
          
          <button
            onClick={() => showNotification('info', 'Funcionalidade em desenvolvimento')}
            className="px-4 py-2 bg-white text-blue-700 border border-blue-300 
                     rounded-professional hover:bg-blue-50 transition-all duration-300"
          >
            <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Exportar Relatório
          </button>
          
          <button
            onClick={() => showNotification('info', 'Funcionalidade em desenvolvimento')}
            className="px-4 py-2 bg-white text-blue-700 border border-blue-300 
                     rounded-professional hover:bg-blue-50 transition-all duration-300"
          >
            <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m9.032 4.026a9.001 9.001 0 01-7.432 0m9.032-4.026A9.001 9.001 0 0112 3c-2.796 0-5.29 1.28-6.716 3.284m9.032 4.026a9.003 9.003 0 01-9.032 4.026A9.001 9.001 0 0112 21c2.796 0 5.29-1.28 6.716-3.284z" />
            </svg>
            Compartilhar com Cliente
          </button>
        </div>
      </div>
    </div>
  );
};