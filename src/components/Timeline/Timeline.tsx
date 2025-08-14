// src/components/Timeline/Timeline.tsx
/**
 * Componente de Timeline Visual Interativo
 * TOTALMENTE RESPONSIVO E PROFISSIONAL
 * Suporta 3 fases: Diagnóstico, Posicionamento e Tração
 * Design moderno com animações e transições suaves
 */

import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { timelineQueries } from '../../lib/supabase-queries';
import { TimelineCard } from './TimelineCard';
import { LoadingSpinner } from '../LoadingSpinner';
import { useNotification } from '../../contexts/NotificationContext';
import type { ProjetoTimeline, FaseNome } from '../../types';
import { ETAPAS_DIAGNOSTICO, ETAPAS_POSICIONAMENTO, ETAPAS_TRACAO } from '../../types';
// Descomente a linha abaixo quando criar o arquivo timeline.css
// import '../../styles/timeline.css';

interface TimelineProps {
  projetoId: string;
}

export const Timeline: React.FC<TimelineProps> = ({ projetoId }) => {
  const [timeline, setTimeline] = useState<ProjetoTimeline[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<FaseNome>('diagnostico');
  const [isMobile, setIsMobile] = useState(false);
  const [hasScrollLeft, setHasScrollLeft] = useState(false);
  const [hasScrollRight, setHasScrollRight] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const { isAdmin } = useAuth();
  const { showNotification } = useNotification();

  /**
   * Detecta se é mobile
   */
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  /**
   * Carrega timeline do projeto
   */
  const loadTimeline = async () => {
    try {
      setLoading(true);
      const data = await timelineQueries.listarPorProjeto(projetoId);
      setTimeline(data);
    } catch (error) {
      console.error('Erro ao carregar timeline:', error);
      showNotification('error', 'Erro ao carregar timeline');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTimeline();
  }, [projetoId]);

  /**
   * Verifica scroll das tabs no mobile
   */
  useEffect(() => {
    const checkScroll = () => {
      if (tabsRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = tabsRef.current;
        setHasScrollLeft(scrollLeft > 0);
        setHasScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
      }
    };

    const tabsElement = tabsRef.current;
    if (tabsElement) {
      tabsElement.addEventListener('scroll', checkScroll);
      checkScroll();
    }

    return () => {
      if (tabsElement) {
        tabsElement.removeEventListener('scroll', checkScroll);
      }
    };
  }, []);

  /**
   * Filtra timeline por fase
   */
  const getTimelineByFase = (fase: FaseNome) => {
    return timeline.filter(item => item.etapa?.fase?.nome === fase);
  };

  /**
   * Calcula progresso da fase
   */
  const calculateProgress = (items: ProjetoTimeline[]) => {
    if (items.length === 0) return 0;
    const completed = items.filter(item => item.status === 'concluido').length;
    return Math.round((completed / items.length) * 100);
  };

  /**
   * Obtém informações da fase
   */
  const getFaseInfo = (fase: FaseNome) => {
    const etapasCount = {
      diagnostico: ETAPAS_DIAGNOSTICO.length,
      posicionamento: ETAPAS_POSICIONAMENTO.length,
      tracao: ETAPAS_TRACAO.length
    };

    const faseData = {
      diagnostico: {
        nome: 'Diagnóstico',
        descricao: 'Análise completa da situação atual',
        icon: '🔍',
        etapas: etapasCount.diagnostico
      },
      posicionamento: {
        nome: 'Posicionamento',
        descricao: 'Estratégia e planejamento',
        icon: '🎯',
        etapas: etapasCount.posicionamento
      },
      tracao: {
        nome: 'Tração',
        descricao: 'Execução e resultados',
        icon: '🚀',
        etapas: etapasCount.tracao
      }
    };

    return faseData[fase];
  };

  const timelineData = getTimelineByFase(activeTab);
  const progress = calculateProgress(timelineData);
  const faseInfo = getFaseInfo(activeTab);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header com Tabs - Super Responsivo */}
      <div className="bg-white rounded-professional shadow-soft-sm border border-brand-lighter/50 overflow-hidden">
        {/* Tabs Navigation - Com scroll no mobile */}
        <div className={`relative ${hasScrollLeft || hasScrollRight ? 'timeline-tabs-scroll' : ''}`}>
          <nav 
            ref={tabsRef}
            className="flex overflow-x-auto timeline-tabs-container border-b border-brand-lighter"
          >
            {(['diagnostico', 'posicionamento', 'tracao'] as FaseNome[]).map((fase) => {
              const info = getFaseInfo(fase);
              return (
                <button
                  key={fase}
                  onClick={() => setActiveTab(fase)}
                  className={`
                    flex-shrink-0 px-4 sm:px-6 py-3 sm:py-4 
                    font-medium text-sm sm:text-base
                    border-b-2 transition-all duration-300 ease-professional
                    hover:bg-brand-lighter/50
                    flex items-center space-x-2
                    ${activeTab === fase
                      ? 'border-brand-blue text-brand-blue bg-blue-50/30'
                      : 'border-transparent text-brand-gray hover:text-brand-dark'
                    }
                  `}
                >
                  <span className="text-lg hidden sm:inline">{info.icon}</span>
                  <span>
                    <span className="hidden lg:inline">Fase </span>
                    {fase === 'diagnostico' ? '1' : fase === 'posicionamento' ? '2' : '3'}
                    <span className="hidden sm:inline"> - {info.nome}</span>
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-brand-lighter text-brand-gray">
                    {info.etapas}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Info da Fase - Card Informativo */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-brand-lighter/30 to-transparent">
          <div className="flex items-start space-x-4">
            <div className="text-3xl hidden sm:block animate-pulse-soft">{faseInfo.icon}</div>
            <div className="flex-1">
              <h3 className="font-bold text-lg sm:text-xl text-brand-dark flex items-center space-x-2">
                <span>Fase {activeTab === 'diagnostico' ? '1' : activeTab === 'posicionamento' ? '2' : '3'}: {faseInfo.nome}</span>
              </h3>
              <p className="text-sm sm:text-base text-brand-gray mt-1">
                {faseInfo.descricao}
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="badge bg-brand-lighter text-brand-gray">
                  {faseInfo.etapas} etapas
                </span>
                <span className="badge bg-blue-100 text-brand-blue">
                  {timelineData.filter(item => item.status === 'concluido').length} concluídas
                </span>
                <span className="badge bg-yellow-100 text-yellow-700">
                  {timelineData.filter(item => item.status === 'em_andamento').length} em andamento
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de Progresso - Animada e Profissional */}
      <div className="bg-white rounded-professional shadow-soft-sm border border-brand-lighter/50 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-brand-dark">
            Progresso da Fase
          </h3>
          <div className="flex items-center space-x-3">
            <span className="text-3xl font-bold gradient-text">{progress}%</span>
            <span className="text-sm text-brand-gray">
              ({timelineData.filter(item => item.status === 'concluido').length}/{timelineData.length} etapas)
            </span>
          </div>
        </div>
        <div className="timeline-progress-bar h-3 sm:h-4">
          <div
            className="timeline-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {/* Motivational message */}
        {progress > 0 && progress < 100 && (
          <p className="text-sm text-brand-gray mt-3 text-center animate-fade-in">
            {progress < 30 && '🌱 Ótimo começo! Continue avançando.'}
            {progress >= 30 && progress < 60 && '💪 Progresso sólido! Você está no caminho certo.'}
            {progress >= 60 && progress < 90 && '🎯 Quase lá! A linha de chegada está próxima.'}
            {progress >= 90 && '🏆 Excelente! Apenas mais alguns passos.'}
          </p>
        )}
      </div>

      {/* Timeline Visual - Grid Super Responsivo */}
      <div className="space-y-6">
        {/* Desktop: Linha horizontal de conexão */}
        {!isMobile && timelineData.length > 0 && (
          <div className="hidden lg:block relative h-16">
            <div className="timeline-connection-line" />
          </div>
        )}

        {/* Cards Grid - Totalmente Responsivo com Animações */}
        <div className={`
          timeline-grid
          ${timelineData.length > 8 ? 'many-items' : ''}
        `}>
          {timelineData.map((item, index) => (
            <div key={item.id} className="timeline-card timeline-card-hover">
              <TimelineCard
                data={item}
                index={index}
                isEditable={isAdmin}
                onUpdate={loadTimeline}
                totalItems={timelineData.length}
              />
            </div>
          ))}
        </div>

        {/* Empty state - Quando não há etapas */}
        {timelineData.length === 0 && (
          <div className="text-center py-12 px-4 bg-brand-lighter/30 rounded-professional animate-fade-in">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-lg font-semibold text-brand-dark mb-2">
              Nenhuma etapa encontrada
            </h3>
            <p className="text-sm text-brand-gray">
              As etapas desta fase ainda não foram configuradas.
            </p>
            {isAdmin && (
              <p className="text-sm text-brand-blue mt-4">
                Configure as etapas no banco de dados para começar.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Dica Mobile */}
      {isMobile && timelineData.length > 0 && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-professional animate-fade-in">
          <p className="text-xs sm:text-sm text-blue-800">
            <span className="font-semibold">💡 Dica:</span> Toque nos cards para expandir e ver mais detalhes. 
            {timelineData.length > 4 && ' Deslize para ver mais etapas.'}
          </p>
        </div>
      )}

      {/* Footer informativo */}
      <div className="text-center py-4 text-xs sm:text-sm text-brand-gray animate-fade-in">
        <p>
          {isAdmin 
            ? 'Como administrador, você pode atualizar o status das etapas e adicionar observações.'
            : 'Acompanhe o progresso do seu projeto em tempo real.'
          }
        </p>
      </div>
    </div>
  );
};