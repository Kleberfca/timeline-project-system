// src/components/Timeline/TimelineCard.tsx
/**
 * Card individual de etapa na timeline
 * TOTALMENTE RESPONSIVO - conteúdo NUNCA vaza
 * Design profissional com animações suaves
 * Touch-friendly para mobile
 */

import React, { useState } from 'react';
import { timelineQueries } from '../../lib/supabase-queries';
import { useNotification } from '../../contexts/NotificationContext';
import { FileUpload } from '../FileUpload/FileUpload';
import { FileList } from '../FileUpload/FileList';
import type { ProjetoTimeline, StatusEtapa } from '../../types';

interface TimelineCardProps {
  data: ProjetoTimeline;
  index: number;
  isEditable: boolean;
  onUpdate: () => void;
  totalItems: number;
}

export const TimelineCard: React.FC<TimelineCardProps> = ({
  data,
  index,
  isEditable,
  onUpdate,
  totalItems
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [observacoes, setObservacoes] = useState(data.observacoes || '');
  const [showFileUpload, setShowFileUpload] = useState(false);
  const { showNotification } = useNotification();

  /**
   * Cores e estilos baseados no status - Design profissional
   */
  const getStatusStyles = (status: StatusEtapa) => {
    switch (status) {
      case 'pendente':
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          text: 'text-gray-600',
          icon: '⏳',
          iconBg: 'bg-gray-100',
          label: 'Pendente',
          dot: 'bg-gray-400'
        };
      case 'em_andamento':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-700',
          icon: '🔄',
          iconBg: 'bg-blue-100',
          label: 'Em Andamento',
          dot: 'bg-blue-500 animate-pulse'
        };
      case 'concluido':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-700',
          icon: '✅',
          iconBg: 'bg-green-100',
          label: 'Concluída',
          dot: 'bg-green-500'
        };
    }
  };

  const statusStyle = getStatusStyles(data.status);

  /**
   * Atualiza status da etapa com animação
   */
  const handleStatusUpdate = async (newStatus: StatusEtapa) => {
    if (!isEditable || isUpdating) return;

    try {
      setIsUpdating(true);
      await timelineQueries.atualizarStatus(data.id, newStatus, observacoes);
      showNotification('success', '✨ Status atualizado com sucesso!');
      onUpdate();
    } catch (error: any) {
      console.error('Erro ao atualizar status:', error);
      showNotification('error', '❌ Erro ao atualizar status');
    } finally {
      setIsUpdating(false);
    }
  };

  /**
   * Salva observações
   */
  const handleSaveObservacoes = async () => {
    if (!isEditable || isUpdating || observacoes === data.observacoes) return;

    try {
      setIsUpdating(true);
      await timelineQueries.atualizarStatus(data.id, data.status, observacoes);
      showNotification('success', '💾 Observações salvas!');
      onUpdate();
    } catch (error: any) {
      console.error('Erro ao salvar observações:', error);
      showNotification('error', '❌ Erro ao salvar observações');
    } finally {
      setIsUpdating(false);
    }
  };

  /**
   * Formata data para exibição
   */
  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="relative group h-full">
      {/* Indicador de posição desktop - Design moderno */}
      <div className="hidden lg:block absolute -top-10 left-1/2 transform -translate-x-1/2">
        <div className="relative">
          <div className={`w-4 h-4 rounded-full transition-all duration-300 ${statusStyle.dot}`} />
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-0.5 h-6 bg-gradient-to-b from-brand-light to-transparent" />
        </div>
      </div>

      {/* Card Principal - Design Profissional com Garantia de No-Overflow */}
      <div
        className={`
          h-full bg-white rounded-professional shadow-card
          transition-all duration-300 ease-professional
          border-2 hover:shadow-card-hover
          ${statusStyle.border} ${statusStyle.bg}
          ${isExpanded ? 'ring-2 ring-brand-blue ring-opacity-20' : ''}
          overflow-hidden
        `}
      >
        {/* Header do Card - Clicável e Touch-friendly */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full p-4 sm:p-5 text-left hover:bg-white/50 
                   transition-all duration-300 focus:outline-none 
                   focus:bg-white/50 min-h-[80px] sm:min-h-[100px]"
          aria-expanded={isExpanded}
        >
          <div className="flex items-start justify-between gap-3">
            {/* Conteúdo Principal - Com truncate para evitar overflow */}
            <div className="flex-1 min-w-0">
              {/* Badge de Status - Compacto e elegante */}
              <div className="flex items-center gap-2 mb-2">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle.iconBg} ${statusStyle.text}`}>
                  <span className="mr-1">{statusStyle.icon}</span>
                  {statusStyle.label}
                </span>
                {data.status === 'em_andamento' && (
                  <span className="inline-flex items-center">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                  </span>
                )}
              </div>

              {/* Título - Com line-clamp para evitar overflow */}
              <h3 className={`font-semibold ${statusStyle.text} mb-1 line-clamp-2`}>
                {data.etapa?.nome || 'Etapa sem nome'}
              </h3>

              {/* Descrição - Oculta no mobile pequeno, com truncate */}
              {data.etapa?.descricao && (
                <p className="hidden sm:block text-xs text-brand-gray line-clamp-2">
                  {data.etapa.descricao}
                </p>
              )}

              {/* Data - Compacta e informativa */}
              <div className="flex items-center gap-2 mt-2 text-xs text-brand-gray">
                {data.status === 'concluido' && data.data_conclusao ? (
                  <>
                    <span className="text-green-600">✓</span>
                    <span>{formatDate(data.data_conclusao)}</span>
                  </>
                ) : data.status === 'em_andamento' && data.data_inicio ? (
                  <>
                    <span className="text-blue-600">→</span>
                    <span>Iniciada {formatDate(data.data_inicio)}</span>
                  </>
                ) : (
                  <>
                    <span className="text-gray-400">○</span>
                    <span>Não iniciada</span>
                  </>
                )}
              </div>
            </div>
            
            {/* Ícone de expansão - Animado */}
            <div className="flex-shrink-0 mt-1">
              <svg
                className={`w-5 h-5 text-brand-gray transition-transform duration-300 
                         ${isExpanded ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </button>

        {/* Conteúdo Expandido - Responsivo e Sem Overflow */}
        {isExpanded && (
          <div className="border-t border-brand-lighter animate-expand-in">
            <div className="p-4 sm:p-5 space-y-4 max-h-[600px] overflow-y-auto scrollbar-hide">
              {/* Botões de Status - Grid Responsivo */}
              {isEditable && (
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-3">
                    Alterar Status
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <StatusButton
                      status="pendente"
                      currentStatus={data.status}
                      isUpdating={isUpdating}
                      onClick={() => handleStatusUpdate('pendente')}
                    />
                    <StatusButton
                      status="em_andamento"
                      currentStatus={data.status}
                      isUpdating={isUpdating}
                      onClick={() => handleStatusUpdate('em_andamento')}
                    />
                    <StatusButton
                      status="concluido"
                      currentStatus={data.status}
                      isUpdating={isUpdating}
                      onClick={() => handleStatusUpdate('concluido')}
                    />
                  </div>
                </div>
              )}

              {/* Observações - Textarea responsiva */}
              <div>
                <label className="block text-sm font-medium text-brand-dark mb-2">
                  Observações
                </label>
                {isEditable ? (
                  <div className="space-y-2">
                    <textarea
                      value={observacoes}
                      onChange={(e) => setObservacoes(e.target.value)}
                      placeholder="Adicione observações sobre esta etapa..."
                      className="w-full px-3 py-2 text-sm border border-brand-light 
                               rounded-professional focus:ring-2 focus:ring-brand-blue 
                               focus:border-transparent resize-none
                               transition-all duration-300"
                      rows={3}
                      maxLength={500}
                    />
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-brand-gray">
                        {observacoes.length}/500 caracteres
                      </span>
                      <button
                        onClick={handleSaveObservacoes}
                        disabled={isUpdating || observacoes === data.observacoes}
                        className="px-4 py-1.5 text-sm font-medium text-white 
                                 bg-brand-blue rounded-professional hover:bg-blue-700 
                                 disabled:opacity-50 disabled:cursor-not-allowed
                                 transition-all duration-300 transform hover:-translate-y-0.5"
                      >
                        Salvar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-brand-lighter/50 rounded-professional p-3">
                    <p className="text-sm text-brand-gray">
                      {observacoes || 'Nenhuma observação registrada.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Arquivos - Seção compacta e funcional */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium text-brand-dark">Arquivos</h4>
                  {isEditable && (
                    <button
                      onClick={() => setShowFileUpload(!showFileUpload)}
                      className="text-xs text-brand-blue hover:text-blue-700 font-medium
                               transition-colors duration-300"
                    >
                      {showFileUpload ? '✕ Cancelar' : '+ Adicionar'}
                    </button>
                  )}
                </div>

                {/* Upload de arquivos - Com animação */}
                {showFileUpload && isEditable && (
                  <div className="mb-3 animate-fade-in">
                    <FileUpload
                      projetoTimelineId={data.id}
                      onUploadComplete={() => {
                        setShowFileUpload(false);
                        onUpdate();
                      }}
                    />
                  </div>
                )}

                {/* Lista de arquivos - Compacta */}
                <FileList
                  projetoTimelineId={data.id}
                  canDelete={isEditable}
                  onDelete={onUpdate}
                  compact={true}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Indicador de progresso mobile - Sutil */}
      <div className="lg:hidden mt-2 text-center">
        <div className="inline-flex items-center space-x-1">
          {[...Array(totalItems)].map((_, i) => (
            <span
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 
                       ${i === index ? 'bg-brand-blue w-4' : 'bg-brand-lighter'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * Componente de botão de status - Reutilizável
 */
const StatusButton: React.FC<{
  status: StatusEtapa;
  currentStatus: StatusEtapa;
  isUpdating: boolean;
  onClick: () => void;
}> = ({ status, currentStatus, isUpdating, onClick }) => {
  const labels = {
    pendente: { text: 'Pendente', icon: '⏳', color: 'gray' },
    em_andamento: { text: 'Em Andamento', icon: '🔄', color: 'blue' },
    concluido: { text: 'Concluído', icon: '✅', color: 'green' }
  };

  const label = labels[status];
  const isActive = currentStatus === status;

  return (
    <button
      onClick={onClick}
      disabled={isUpdating || isActive}
      className={`
        px-3 py-2 text-sm font-medium rounded-professional
        transition-all duration-300 transform
        flex items-center justify-center space-x-2
        ${isActive
          ? `bg-${label.color}-100 text-${label.color}-700 cursor-not-allowed opacity-60`
          : `bg-white border border-brand-light text-brand-gray 
             hover:border-${label.color}-300 hover:bg-${label.color}-50 
             hover:-translate-y-0.5 hover:shadow-soft-sm`
        }
        ${isUpdating ? 'opacity-50 cursor-wait' : ''}
      `}
    >
      <span>{label.icon}</span>
      <span className="hidden sm:inline">{label.text}</span>
    </button>
  );
};