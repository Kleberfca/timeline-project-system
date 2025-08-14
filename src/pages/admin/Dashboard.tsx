// src/pages/admin/Dashboard.tsx
/**
 * Dashboard administrativo profissional
 * Métricas visuais e responsivas
 * Design moderno com animações
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { dashboardQueries } from '../../lib/supabase-queries';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { useAuth } from '../../contexts/AuthContext';
import type { DashboardData, Projeto } from '../../types';

export const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    totalProjetos: 0,
    projetosAtivos: 0,
    etapasConcluidas: 0,
    etapasPendentes: 0,
    etapasEmAndamento: 0
  });
  const [recentProjects, setRecentProjects] = useState<Projeto[]>([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  /**
   * Carrega dados do dashboard
   */
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        const [data, projects] = await Promise.all([
          dashboardQueries.getDashboardData(),
          dashboardQueries.getRecentProjects(5)
        ]);
        setDashboardData(data);
        setRecentProjects(projects);
      } catch (error) {
        console.error('Erro ao carregar dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  /**
   * Calcula porcentagem de conclusão
   */
  const completionRate = dashboardData.totalProjetos > 0
    ? Math.round((dashboardData.etapasConcluidas / 
        (dashboardData.etapasConcluidas + dashboardData.etapasPendentes + dashboardData.etapasEmAndamento)) * 100)
    : 0;

  return (
    <div className="container-responsive py-8 animate-fade-in">
      {/* Header com saudação */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-brand-dark">
              {getGreeting()}, {user?.nome.split(' ')[0]}! 👋
            </h1>
            <p className="text-brand-gray mt-1">
              Aqui está o resumo do seu sistema hoje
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

      {/* Métricas Cards - Grid Responsivo */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <MetricCard
          title="Total de Projetos"
          value={dashboardData.totalProjetos}
          icon="📊"
          color="blue"
          trend={dashboardData.projetosAtivos > 0 ? 'up' : 'neutral'}
          subtitle={`${dashboardData.projetosAtivos} ativos`}
        />
        
        <MetricCard
          title="Etapas Concluídas"
          value={dashboardData.etapasConcluidas}
          icon="✅"
          color="green"
          trend="up"
          subtitle={`${completionRate}% do total`}
        />
        
        <MetricCard
          title="Em Andamento"
          value={dashboardData.etapasEmAndamento}
          icon="🔄"
          color="yellow"
          trend="neutral"
          subtitle="Em execução"
        />
        
        <MetricCard
          title="Pendentes"
          value={dashboardData.etapasPendentes}
          icon="⏳"
          color="gray"
          trend={dashboardData.etapasPendentes > 10 ? 'down' : 'neutral'}
          subtitle="Aguardando início"
        />
      </div>

      {/* Gráfico de Progresso Visual */}
      <div className="bg-white rounded-professional shadow-card p-6 mb-8">
        <h2 className="text-lg font-bold text-brand-dark mb-4">Progresso Geral</h2>
        <div className="space-y-4">
          <ProgressBar
            label="Concluídas"
            value={dashboardData.etapasConcluidas}
            total={dashboardData.etapasConcluidas + dashboardData.etapasEmAndamento + dashboardData.etapasPendentes}
            color="green"
          />
          <ProgressBar
            label="Em Andamento"
            value={dashboardData.etapasEmAndamento}
            total={dashboardData.etapasConcluidas + dashboardData.etapasEmAndamento + dashboardData.etapasPendentes}
            color="blue"
          />
          <ProgressBar
            label="Pendentes"
            value={dashboardData.etapasPendentes}
            total={dashboardData.etapasConcluidas + dashboardData.etapasEmAndamento + dashboardData.etapasPendentes}
            color="gray"
          />
        </div>
      </div>

      {/* Projetos Recentes - Tabela/Cards Responsivos */}
      <div className="bg-white rounded-professional shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-brand-lighter bg-gradient-to-r from-brand-lighter/30 to-transparent">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-brand-dark">Projetos Recentes</h2>
            <Link
              to="/admin/projetos"
              className="text-sm text-brand-blue hover:text-blue-700 font-medium transition-colors"
            >
              Ver todos →
            </Link>
          </div>
        </div>

        {recentProjects.length === 0 ? (
          <div className="p-12 text-center">
            <div className="text-6xl mb-4">📁</div>
            <p className="text-brand-gray mb-4">Nenhum projeto cadastrado ainda.</p>
            <Link
              to="/admin/projetos/novo"
              className="btn-primary inline-flex items-center"
            >
              <span className="mr-2">+</span>
              Criar Primeiro Projeto
            </Link>
          </div>
        ) : (
          <>
            {/* Desktop: Tabela */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-brand-lighter/30">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-brand-gray uppercase tracking-wider">
                      Projeto
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-brand-gray uppercase tracking-wider">
                      Cliente
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-brand-gray uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-brand-gray uppercase tracking-wider">
                      Progresso
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-brand-gray uppercase tracking-wider">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-lighter">
                  {recentProjects.map((project) => (
                    <tr
                      key={project.id}
                      className="hover:bg-brand-lighter/30 transition-colors cursor-pointer"
                      onClick={() => navigate(`/admin/projetos/${project.id}`)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-brand-dark">
                          {project.nome}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-brand-gray">
                          {project.cliente?.nome}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                          project.ativo
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {project.ativo ? 'Ativo' : 'Inativo'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="w-24">
                          <div className="h-2 bg-brand-lighter rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-brand-blue to-blue-600 rounded-full transition-all duration-500"
                              style={{ width: '45%' }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/admin/projetos/${project.id}`);
                          }}
                          className="text-brand-blue hover:text-blue-700 font-medium text-sm transition-colors"
                        >
                          Ver detalhes
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile: Cards */}
            <div className="sm:hidden divide-y divide-brand-lighter">
              {recentProjects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 hover:bg-brand-lighter/30 transition-colors"
                  onClick={() => navigate(`/admin/projetos/${project.id}`)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-brand-dark truncate">
                        {project.nome}
                      </h3>
                      <p className="text-xs text-brand-gray mt-1">
                        {project.cliente?.nome}
                      </p>
                    </div>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      project.ativo
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {project.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-brand-gray mb-1">
                      <span>Progresso</span>
                      <span>45%</span>
                    </div>
                    <div className="h-2 bg-brand-lighter rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-brand-blue to-blue-600 rounded-full transition-all duration-500"
                        style={{ width: '45%' }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Quick Actions - Ações Rápidas */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickAction
          icon="👥"
          title="Gerenciar Clientes"
          description="Adicionar ou editar clientes"
          to="/admin/clientes"
          color="blue"
        />
        <QuickAction
          icon="📁"
          title="Todos os Projetos"
          description="Ver lista completa"
          to="/admin/projetos"
          color="green"
        />
        <QuickAction
          icon="⚙️"
          title="Configurações"
          description="Personalizar sistema"
          to="/admin/config"
          color="gray"
        />
        <QuickAction
          icon="📊"
          title="Relatórios"
          description="Em breve"
          to="#"
          color="yellow"
          disabled
        />
      </div>
    </div>
  );
};

/**
 * Componente de Card de Métrica
 */
const MetricCard: React.FC<{
  title: string;
  value: number;
  icon: string;
  color: 'blue' | 'green' | 'yellow' | 'gray';
  trend?: 'up' | 'down' | 'neutral';
  subtitle?: string;
}> = ({ title, value, icon, color, trend = 'neutral', subtitle }) => {
  const colors = {
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    green: 'bg-green-50 text-green-700 border-green-200',
    yellow: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    gray: 'bg-gray-50 text-gray-700 border-gray-200'
  };

  return (
    <div className={`rounded-professional p-6 border-2 ${colors[color]} 
                   transition-all duration-300 hover:shadow-soft-md hover:-translate-y-1`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium opacity-80">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {subtitle && (
            <p className="text-xs mt-2 opacity-70">{subtitle}</p>
          )}
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
      {trend !== 'neutral' && (
        <div className="mt-3">
          {trend === 'up' && <span className="text-green-500 text-xs">↑ Crescendo</span>}
          {trend === 'down' && <span className="text-red-500 text-xs">↓ Atenção</span>}
        </div>
      )}
    </div>
  );
};

/**
 * Componente de Barra de Progresso
 */
const ProgressBar: React.FC<{
  label: string;
  value: number;
  total: number;
  color: 'green' | 'blue' | 'gray';
}> = ({ label, value, total, color }) => {
  const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
  const colors = {
    green: 'bg-green-500',
    blue: 'bg-blue-500',
    gray: 'bg-gray-400'
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-brand-dark">{label}</span>
        <span className="text-sm text-brand-gray">{value} ({percentage}%)</span>
      </div>
      <div className="h-3 bg-brand-lighter rounded-full overflow-hidden">
        <div
          className={`h-full ${colors[color]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

/**
 * Componente de Ação Rápida
 */
const QuickAction: React.FC<{
  icon: string;
  title: string;
  description: string;
  to: string;
  color: 'blue' | 'green' | 'yellow' | 'gray';
  disabled?: boolean;
}> = ({ icon, title, description, to, color, disabled = false }) => {
  const colors = {
    blue: 'hover:border-blue-300 hover:bg-blue-50',
    green: 'hover:border-green-300 hover:bg-green-50',
    yellow: 'hover:border-yellow-300 hover:bg-yellow-50',
    gray: 'hover:border-gray-300 hover:bg-gray-50'
  };

  const content = (
    <>
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-semibold text-brand-dark mb-1">{title}</h3>
      <p className="text-xs text-brand-gray">{description}</p>
      {disabled && (
        <span className="inline-block mt-2 px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
          Em breve
        </span>
      )}
    </>
  );

  if (disabled) {
    return (
      <div className={`p-4 rounded-professional border-2 border-brand-lighter 
                     bg-white opacity-60 cursor-not-allowed`}>
        {content}
      </div>
    );
  }

  return (
    <Link
      to={to}
      className={`block p-4 rounded-professional border-2 border-brand-lighter 
                bg-white transition-all duration-300 hover:shadow-soft-md 
                hover:-translate-y-1 ${colors[color]}`}
    >
      {content}
    </Link>
  );
};

/**
 * Função para obter saudação baseada no horário
 */
function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}