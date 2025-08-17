import React from 'react';
import { Users, FolderOpen, Calendar, CheckCircle } from 'lucide-react';
import { StatsCard } from './StatsCard';
import { Card } from '@/components/ui/Card';

/**
 * Dashboard específico para administradores
 */
export const AdminDashboard: React.FC = () => {
  // Mock data - em implementação real, viria de APIs
  const stats = [
    {
      title: 'Total de Clientes',
      value: '24',
      icon: Users,
      trend: { value: 12, isPositive: true },
      description: 'Últimos 30 dias'
    },
    {
      title: 'Projetos Ativos',
      value: '18',
      icon: FolderOpen,
      trend: { value: 8, isPositive: true },
      description: 'Em andamento'
    },
    {
      title: 'Etapas Concluídas',
      value: '156',
      icon: CheckCircle,
      trend: { value: 23, isPositive: true },
      description: 'Este mês'
    },
    {
      title: 'Próximos Prazos',
      value: '7',
      icon: Calendar,
      description: 'Próximos 7 dias'
    }
  ];

  const recentActivities = [
    { id: 1, action: 'Novo cliente cadastrado', client: 'Empresa ABC', time: '2 horas atrás' },
    { id: 2, action: 'Projeto concluído', client: 'Startup XYZ', time: '4 horas atrás' },
    { id: 3, action: 'Etapa atualizada', client: 'Consultoria DEF', time: '6 horas atrás' },
    { id: 4, action: 'Template criado', client: 'Sistema', time: '1 dia atrás' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-dark">
          Dashboard Administrativo
        </h1>
        <p className="mt-1 text-gray-medium">
          Visão geral do sistema e métricas principais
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
        {/* Atividades Recentes */}
        <Card title="Atividades Recentes">
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between py-2 border-b border-gray-very-light last:border-b-0">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-dark">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-medium">
                    {activity.client}
                  </p>
                </div>
                <span className="text-xs text-gray-light">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Projetos por Status */}
        <Card title="Projetos por Status">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-medium">Ativos</span>
              <div className="flex items-center">
                <div className="w-32 bg-gray-very-light rounded-full h-2 mr-3">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <span className="text-sm font-medium text-gray-dark">18</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-medium">Concluídos</span>
              <div className="flex items-center">
                <div className="w-32 bg-gray-very-light rounded-full h-2 mr-3">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
                <span className="text-sm font-medium text-gray-dark">12</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-medium">Pausados</span>
              <div className="flex items-center">
                <div className="w-32 bg-gray-very-light rounded-full h-2 mr-3">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                </div>
                <span className="text-sm font-medium text-gray-dark">3</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Ações Rápidas">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="p-4 border border-gray-very-light rounded-lg hover:bg-gray-very-light transition-colors text-left">
            <Users className="h-6 w-6 text-primary mb-2" />
            <p className="font-medium text-gray-dark">Novo Cliente</p>
            <p className="text-sm text-gray-medium">Cadastrar cliente</p>
          </button>
          
          <button className="p-4 border border-gray-very-light rounded-lg hover:bg-gray-very-light transition-colors text-left">
            <FolderOpen className="h-6 w-6 text-primary mb-2" />
            <p className="font-medium text-gray-dark">Novo Projeto</p>
            <p className="text-sm text-gray-medium">Criar projeto</p>
          </button>
          
          <button className="p-4 border border-gray-very-light rounded-lg hover:bg-gray-very-light transition-colors text-left">
            <Calendar className="h-6 w-6 text-primary mb-2" />
            <p className="font-medium text-gray-dark">Ver Timeline</p>
            <p className="text-sm text-gray-medium">Acompanhar progresso</p>
          </button>
          
          <button className="p-4 border border-gray-very-light rounded-lg hover:bg-gray-very-light transition-colors text-left">
            <CheckCircle className="h-6 w-6 text-primary mb-2" />
            <p className="font-medium text-gray-dark">Relatórios</p>
            <p className="text-sm text-gray-medium">Gerar relatórios</p>
          </button>
        </div>
      </Card>
    </div>
  );
};