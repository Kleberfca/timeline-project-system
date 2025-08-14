// src/pages/admin/ProjetosList.tsx
/**
 * Página de listagem de projetos
 * Interface administrativa para gerenciar projetos
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { projetoQueries } from '../../lib/supabase-queries';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { useNotification } from '../../contexts/NotificationContext';
import type { Projeto } from '../../types';

export const ProjetosList: React.FC = () => {
  const [projetos, setProjetos] = useState<Projeto[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showNotification } = useNotification();

  // Filtro por cliente se vier da página de clientes
  const clienteId = searchParams.get('cliente');

  /**
   * Carrega lista de projetos
   */
  useEffect(() => {
    const loadProjetos = async () => {
      try {
        setLoading(true);
        const data = clienteId 
          ? await projetoQueries.listarPorCliente(clienteId)
          : await projetoQueries.listarTodos();
        setProjetos(data);
      } catch (error) {
        console.error('Erro ao carregar projetos:', error);
        showNotification('error', 'Erro ao carregar projetos');
      } finally {
        setLoading(false);
      }
    };

    loadProjetos();
  }, [clienteId]);

  /**
   * Filtra projetos baseado em busca e status
   */
  const filteredProjetos = projetos.filter(projeto => {
    const matchesSearch = projeto.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          projeto.cliente?.nome.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' ||
                         (filterStatus === 'active' && projeto.ativo) ||
                         (filterStatus === 'inactive' && !projeto.ativo);
    
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="container-responsive py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-brand-dark">
              Projetos
              {clienteId && projetos[0]?.cliente && (
                <span className="text-brand-gray text-xl ml-2">
                  - {projetos[0].cliente.nome}
                </span>
              )}
            </h1>
            <p className="text-brand-gray mt-1">
              Gerencie todos os projetos do sistema
            </p>
          </div>
          
          <Link
            to="/admin/projetos/novo"
            className="btn-primary inline-flex items-center justify-center"
          >
            <span className="mr-2">+</span>
            Novo Projeto
          </Link>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-professional shadow-card p-4 sm:p-6 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Busca */}
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar por nome do projeto ou cliente..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-brand-light rounded-professional
                         focus:ring-2 focus:ring-brand-blue focus:border-transparent"
              />
              <svg className="absolute left-3 top-2.5 w-5 h-5 text-brand-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Filtro de status */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-professional text-sm font-medium transition-all
                       ${filterStatus === 'all' 
                         ? 'bg-brand-blue text-white' 
                         : 'bg-white border border-brand-light text-brand-gray hover:bg-brand-lighter'}`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilterStatus('active')}
              className={`px-4 py-2 rounded-professional text-sm font-medium transition-all
                       ${filterStatus === 'active' 
                         ? 'bg-green-600 text-white' 
                         : 'bg-white border border-brand-light text-brand-gray hover:bg-green-50'}`}
            >
              Ativos
            </button>
            <button
              onClick={() => setFilterStatus('inactive')}
              className={`px-4 py-2 rounded-professional text-sm font-medium transition-all
                       ${filterStatus === 'inactive' 
                         ? 'bg-red-600 text-white' 
                         : 'bg-white border border-brand-light text-brand-gray hover:bg-red-50'}`}
            >
              Inativos
            </button>
          </div>
        </div>

        {/* Contador de resultados */}
        <div className="mt-4 text-sm text-brand-gray">
          {filteredProjetos.length} {filteredProjetos.length === 1 ? 'projeto encontrado' : 'projetos encontrados'}
        </div>
      </div>

      {/* Lista de Projetos */}
      {filteredProjetos.length === 0 ? (
        <div className="bg-white rounded-professional shadow-card p-12 text-center">
          <div className="text-6xl mb-4">📁</div>
          <h3 className="text-lg font-semibold text-brand-dark mb-2">
            Nenhum projeto encontrado
          </h3>
          <p className="text-brand-gray mb-6">
            {searchTerm 
              ? 'Tente ajustar seus filtros de busca'
              : 'Comece criando seu primeiro projeto'}
          </p>
          {!searchTerm && (
            <Link
              to="/admin/projetos/novo"
              className="btn-primary inline-flex items-center"
            >
              <span className="mr-2">+</span>
              Criar Primeiro Projeto
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredProjetos.map((projeto) => (
            <div
              key={projeto.id}
              className="bg-white rounded-professional shadow-card hover:shadow-card-hover
                       border border-brand-lighter hover:border-brand-blue
                       transition-all duration-300 transform hover:-translate-y-1
                       cursor-pointer overflow-hidden"
              onClick={() => navigate(`/admin/projetos/${projeto.id}`)}
            >
              {/* Header do Card */}
              <div className={`h-2 ${projeto.ativo ? 'bg-green-500' : 'bg-gray-400'}`} />
              
              {/* Conteúdo */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-brand-dark line-clamp-1">
                    {projeto.nome}
                  </h3>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full
                                 ${projeto.ativo 
                                   ? 'bg-green-100 text-green-700' 
                                   : 'bg-gray-100 text-gray-700'}`}>
                    {projeto.ativo ? 'Ativo' : 'Inativo'}
                  </span>
                </div>

                {/* Cliente */}
                <div className="flex items-center text-sm text-brand-gray mb-2">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="truncate">{projeto.cliente?.nome || 'Sem cliente'}</span>
                </div>

                {/* Datas */}
                <div className="flex items-center text-sm text-brand-gray mb-4">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>
                    {new Date(projeto.data_inicio).toLocaleDateString('pt-BR')}
                    {projeto.data_fim_prevista && (
                      <> até {new Date(projeto.data_fim_prevista).toLocaleDateString('pt-BR')}</>
                    )}
                  </span>
                </div>

                {/* Descrição */}
                {projeto.descricao && (
                  <p className="text-sm text-brand-gray line-clamp-2 mb-4">
                    {projeto.descricao}
                  </p>
                )}

                {/* Progress placeholder */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-brand-gray mb-1">
                    <span>Progresso</span>
                    <span>45%</span>
                  </div>
                  <div className="h-2 bg-brand-lighter rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-brand-blue to-blue-600 rounded-full"
                         style={{ width: '45%' }} />
                  </div>
                </div>

                {/* Ações */}
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/admin/projetos/${projeto.id}`);
                    }}
                    className="flex-1 btn-primary text-sm py-2"
                  >
                    Ver Timeline
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/admin/projetos/${projeto.id}/editar`);
                    }}
                    className="flex-1 btn-secondary text-sm py-2"
                  >
                    Editar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};