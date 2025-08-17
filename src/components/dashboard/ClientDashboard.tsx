import React from 'react';
import { FolderOpen, Calendar, CheckCircle, Clock } from 'lucide-react';
import { StatsCard } from './StatsCard';
import { Card } from '@/components/ui/Card';

/**
 * Dashboard específico para clientes
 */
export const ClientDashboard: React.FC = () => {
  // Mock data - em implementação real, viria de APIs
  const stats = [
    {
      title: 'Meus Projetos',
      value: '3',
      icon: FolderOpen,
      description: 'Projetos ativos'
    },
    {
      title: 'Etapas Concluídas',
      value: '24',
      icon: CheckCircle,
      trend: { value: 15, isPositive: true },
      description: 'Este mês'
    },
    {
      title: 'Em Andamento',
      value: '8',
      icon: Clock,
      description: 'Etapas ativas'
    },
    {
      title: 'Próximas Entregas',
      value: '2',
      icon: Calendar,
      description: 'Próximos 7 dias'
    }
  ];

  const myProjects = [
    { 
      id: 1, 
      name: 'Diagnóstico Empresarial', 
      progress: 75, 
      status: 'Em andamento',
      nextDelivery: 'Análise de mercado - 3 dias'
    },
    { 
      id: 2, 
      name: 'Posicionamento Digital', 
      progress: 40, 
      status: 'Em andamento',
      nextDelivery: 'Proposta de valor - 1 semana'
    },
    { 
      id: 3, 
      name: 'Estratégia de Tração', 
      progress: 100, 
      status: 'Concluído',
      nextDelivery: 'Projeto finalizado'
    }
  ];

  const recentUpdates = [
    { id: 1, title: 'Análise SWOT concluída', project: 'Diagnóstico Empresarial', time: '2 horas atrás' },
    { id: 2, title: 'Novo arquivo disponível', project: 'Posicionamento Digital', time: '1 dia atrás' },
    { id: 3, title: 'Etapa de benchmarking iniciada', project: 'Diagnóstico Empresarial', time: '2 dias atrás' },
    { id: 4, title: 'Relatório final entregue', project: 'Estratégia de Tração', time: '1 semana atrás' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-dark">
          Meus Projetos
        </h1>
        <p className="mt-1 text-gray-medium">
          Acompanhe o progresso dos seus projetos e próximas entregas
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Meus Projetos */}
        <Card title="Projetos Ativos">
          <div className="space-y-4">
            {myProjects.map((project) => (
              <div key={project.id} className="p-4 border border-gray-very-light rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-gray-dark">{project.name}</h4>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    project.status === 'Concluído' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {project.status}
                  </span>
                </div>
                
                <div className="mb-3">
                  <div className="flex items-center justify-between text-sm text-gray-medium mb-1">
                    <span>Progresso</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-very-light rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <p className="text-sm text-gray-medium">
                  <strong>Próxima entrega:</strong> {project.nextDelivery}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Atualizações Recentes */}
        <Card title="Atualizações Recentes">
          <div className="space-y-4">
            {recentUpdates.map((update) => (
              <div key={update.id} className="flex items-start space-x-3 py-2 border-b border-gray-very-light last:border-b-0">
                <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-dark">
                    {update.title}
                  </p>
                  <p className="text-xs text-gray-medium">
                    {update.project}
                  </p>
                  <p className="text-xs text-gray-light mt-1">
                    {update.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Ações Rápidas">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-very-light rounded-lg hover:bg-gray-very-light transition-colors text-left">
            <Calendar className="h-6 w-6 text-primary mb-2" />
            <p className="font-medium text-gray-dark">Ver Timeline</p>
            <p className="text-sm text-gray-medium">Acompanhar progresso detalhado</p>
          </button>
          
          <button className="p-4 border border-gray-very-light rounded-lg hover:bg-gray-very-light transition-colors text-left">
            <FolderOpen className="h-6 w-6 text-primary mb-2" />
            <p className="font-medium text-gray-dark">Arquivos</p>
            <p className="text-sm text-gray-medium">Baixar documentos</p>
          </button>
          
          <button className="p-4 border border-gray-very-light rounded-lg hover:bg-gray-very-light transition-colors text-left">
            <CheckCircle className="h-6 w-6 text-primary mb-2" />
            <p className="font-medium text-gray-dark">Relatórios</p>
            <p className="text-sm text-gray-medium">Ver relatórios dos projetos</p>
          </button>
        </div>
      </Card>
    </div>
  );
};