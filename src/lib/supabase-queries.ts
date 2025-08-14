// src/lib/supabase-queries.ts
/**
 * Queries reutilizáveis do Supabase
 * Centraliza todas as operações do banco de dados
 */

import { supabase, handleSupabaseError } from './supabase';
import { storageService } from '../services/storage';
import type { 
  Cliente, 
  Projeto, 
  ProjetoTimeline, 
  Arquivo,
  CreateArquivoData,
  StatusEtapa,
  SistemaConfig,
  DashboardData,
  Etapa,
  Fase
} from '../types';

// Queries para Clientes
export const clienteQueries = {
  /**
   * Lista todos os clientes (apenas admin)
   */
  async listarTodos() {
    const { data, error } = await supabase
      .from('clientes')
      .select('*')
      .order('nome');
    
    if (error) handleSupabaseError(error);
    return data as Cliente[];
  },

  /**
   * Busca cliente por ID
   */
  async buscarPorId(id: string) {
    const { data, error } = await supabase
      .from('clientes')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) handleSupabaseError(error);
    return data as Cliente;
  },

  /**
   * Cria novo cliente
   */
  async criar(cliente: Omit<Cliente, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('clientes')
      .insert(cliente)
      .select()
      .single();
    
    if (error) handleSupabaseError(error);
    return data as Cliente;
  },

  /**
   * Atualiza cliente
   */
  async atualizar(id: string, updates: Partial<Cliente>) {
    const { data, error } = await supabase
      .from('clientes')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) handleSupabaseError(error);
    return data as Cliente;
  },

  /**
   * Deleta cliente
   */
  async deletar(id: string) {
    const { error } = await supabase
      .from('clientes')
      .delete()
      .eq('id', id);
    
    if (error) handleSupabaseError(error);
  }
};

// Queries para Projetos
export const projetoQueries = {
  /**
   * Lista todos os projetos
   */
  async listarTodos() {
    const { data, error } = await supabase
      .from('projetos')
      .select(`
        *,
        cliente:clientes(*)
      `)
      .order('created_at', { ascending: false });
    
    if (error) handleSupabaseError(error);
    return data as Projeto[];
  },

  /**
   * Lista projetos por cliente
   */
  async listarPorCliente(clienteId: string) {
    const { data, error } = await supabase
      .from('projetos')
      .select(`
        *,
        cliente:clientes(*)
      `)
      .eq('cliente_id', clienteId)
      .order('created_at', { ascending: false });
    
    if (error) handleSupabaseError(error);
    return data as Projeto[];
  },

  /**
   * Busca projeto por ID
   */
  async buscarPorId(id: string) {
    const { data, error } = await supabase
      .from('projetos')
      .select(`
        *,
        cliente:clientes(*)
      `)
      .eq('id', id)
      .single();
    
    if (error) handleSupabaseError(error);
    return data as Projeto;
  },

  /**
   * Cria novo projeto
   */
  async criar(projeto: Omit<Projeto, 'id' | 'created_at' | 'updated_at' | 'cliente'>) {
    const { data, error } = await supabase
      .from('projetos')
      .insert(projeto)
      .select()
      .single();
    
    if (error) handleSupabaseError(error);
    return data as Projeto;
  },

  /**
   * Atualiza projeto
   */
  async atualizar(id: string, updates: Partial<Projeto>) {
    const { data, error } = await supabase
      .from('projetos')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) handleSupabaseError(error);
    return data as Projeto;
  }
};

// Queries para Timeline
export const timelineQueries = {
  /**
   * Lista timeline completa por projeto
   */
  async listarPorProjeto(projetoId: string) {
    const { data, error } = await supabase
      .from('projeto_timeline')
      .select(`
        *,
        etapa:etapas(
          *,
          fase:fases(*)
        )
      `)
      .eq('projeto_id', projetoId)
      .order('etapa(fase(ordem)), etapa(ordem)');
    
    if (error) handleSupabaseError(error);
    return data as ProjetoTimeline[];
  },

  /**
   * Busca timeline por projeto e fase
   */
  async buscarPorProjetoFase(projetoId: string, faseNome: string) {
    const { data, error } = await supabase
      .from('projeto_timeline')
      .select(`
        *,
        etapa:etapas!inner(
          *,
          fase:fases!inner(*)
        )
      `)
      .eq('projeto_id', projetoId)
      .eq('etapa.fase.nome', faseNome)
      .order('etapa(ordem)');
    
    if (error) handleSupabaseError(error);
    return data as ProjetoTimeline[];
  },

  /**
   * Atualiza status de uma etapa
   */
  async atualizarStatus(
    projetoTimelineId: string, 
    status: StatusEtapa,
    observacoes?: string
  ) {
    const updateData: any = { 
      status,
      observacoes,
      updated_at: new Date().toISOString()
    };

    // Adiciona datas baseadas no status
    if (status === 'em_andamento' && !updateData.data_inicio) {
      updateData.data_inicio = new Date().toISOString();
    } else if (status === 'concluido') {
      updateData.data_conclusao = new Date().toISOString();
    } else if (status === 'pendente') {
      updateData.data_inicio = null;
      updateData.data_conclusao = null;
    }

    const { data, error } = await supabase
      .from('projeto_timeline')
      .update(updateData)
      .eq('id', projetoTimelineId)
      .select()
      .single();
    
    if (error) handleSupabaseError(error);
    return data as ProjetoTimeline;
  },

  /**
   * Cria timeline inicial para projeto
   */
  async criarTimelineInicial(projetoId: string, etapas: Etapa[]) {
    const timelineItems = etapas.map(etapa => ({
      projeto_id: projetoId,
      etapa_id: etapa.id,
      status: 'pendente' as StatusEtapa
    }));

    const { error } = await supabase
      .from('projeto_timeline')
      .insert(timelineItems);
    
    if (error) handleSupabaseError(error);
  }
};

// Queries para Arquivos
export const arquivoQueries = {
  /**
   * Lista arquivos por timeline
   */
  async listarPorTimeline(projetoTimelineId: string) {
    const { data, error } = await supabase
      .from('arquivos')
      .select('*')
      .eq('projeto_timeline_id', projetoTimelineId)
      .order('created_at', { ascending: false });
    
    if (error) handleSupabaseError(error);
    return data as Arquivo[];
  },

  /**
   * Cria registro de arquivo
   */
  async criar(arquivo: CreateArquivoData) {
    const { data, error } = await supabase
      .from('arquivos')
      .insert(arquivo)
      .select()
      .single();
    
    if (error) handleSupabaseError(error);
    return data as Arquivo;
  },

  /**
   * Deleta arquivo
   */
  async deletar(id: string) {
    // Busca arquivo para obter path do storage
    const { data: arquivo, error: fetchError } = await supabase
      .from('arquivos')
      .select('storage_path, bucket_name')
      .eq('id', id)
      .single();
    
    if (fetchError) handleSupabaseError(fetchError);

    // Deleta do storage se existir
    if (arquivo?.storage_path && arquivo?.bucket_name) {
      try {
        await storageService.deleteFile(arquivo.bucket_name, arquivo.storage_path);
      } catch (error) {
        console.error('Erro ao deletar arquivo do storage:', error);
      }
    }

    // Deleta registro do banco
    const { error } = await supabase
      .from('arquivos')
      .delete()
      .eq('id', id);
    
    if (error) handleSupabaseError(error);
  }
};

// Queries para Dashboard
export const dashboardQueries = {
  /**
   * Obtém dados gerais do dashboard
   */
  async getDashboardData(): Promise<DashboardData> {
    try {
      // Busca total de projetos
      const { count: totalProjetos } = await supabase
        .from('projetos')
        .select('*', { count: 'exact', head: true });

      // Busca projetos ativos
      const { count: projetosAtivos } = await supabase
        .from('projetos')
        .select('*', { count: 'exact', head: true })
        .eq('ativo', true);

      // Busca estatísticas de timeline
      const { data: timelineStats } = await supabase
        .from('projeto_timeline')
        .select('status');

      let etapasConcluidas = 0;
      let etapasPendentes = 0;
      let etapasEmAndamento = 0;

      if (timelineStats) {
        timelineStats.forEach(item => {
          switch (item.status) {
            case 'concluido':
              etapasConcluidas++;
              break;
            case 'pendente':
              etapasPendentes++;
              break;
            case 'em_andamento':
              etapasEmAndamento++;
              break;
          }
        });
      }

      return {
        totalProjetos: totalProjetos || 0,
        projetosAtivos: projetosAtivos || 0,
        etapasConcluidas,
        etapasPendentes,
        etapasEmAndamento
      };
    } catch (error) {
      console.error('Erro ao buscar dados do dashboard:', error);
      return {
        totalProjetos: 0,
        projetosAtivos: 0,
        etapasConcluidas: 0,
        etapasPendentes: 0,
        etapasEmAndamento: 0
      };
    }
  },

  /**
   * Busca projetos recentes
   */
  async getRecentProjects(limit: number = 5): Promise<Projeto[]> {
    const { data, error } = await supabase
      .from('projetos')
      .select(`
        *,
        cliente:clientes(*)
      `)
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) {
      console.error('Erro ao buscar projetos recentes:', error);
      return [];
    }
    
    return data as Projeto[];
  },

  /**
   * Busca estatísticas por cliente
   */
  async getClientStats(clienteId: string) {
    const { data: projetos } = await supabase
      .from('projetos')
      .select('id')
      .eq('cliente_id', clienteId);

    if (!projetos) return null;

    const projetoIds = projetos.map(p => p.id);

    const { data: timeline } = await supabase
      .from('projeto_timeline')
      .select('status')
      .in('projeto_id', projetoIds);

    let completed = 0;
    let pending = 0;
    let inProgress = 0;

    timeline?.forEach(item => {
      switch (item.status) {
        case 'concluido':
          completed++;
          break;
        case 'pendente':
          pending++;
          break;
        case 'em_andamento':
          inProgress++;
          break;
      }
    });

    return {
      totalProjects: projetos.length,
      completedSteps: completed,
      pendingSteps: pending,
      inProgressSteps: inProgress
    };
  }
};

// Queries para Sistema Config
export const sistemaConfigQueries = {
  /**
   * Busca configurações do sistema
   */
  async buscar(): Promise<SistemaConfig | null> {
    const { data, error } = await supabase
      .from('sistema_config')
      .select('*')
      .single();
    
    if (error) {
      console.error('Erro ao buscar configurações:', error);
      return null;
    }
    
    return data as SistemaConfig;
  },

  /**
   * Atualiza logo
   */
  async atualizarLogo(logoUrl: string, storagePath: string) {
    const { error } = await supabase
      .from('sistema_config')
      .update({
        logo_url: logoUrl,
        logo_storage_path: storagePath,
        updated_at: new Date().toISOString()
      })
      .eq('id', '00000000-0000-0000-0000-000000000000');
    
    if (error) handleSupabaseError(error);
  },

  /**
   * Atualiza favicon
   */
  async atualizarFavicon(faviconUrl: string, storagePath: string) {
    const { error } = await supabase
      .from('sistema_config')
      .update({
        favicon_url: faviconUrl,
        favicon_storage_path: storagePath,
        updated_at: new Date().toISOString()
      })
      .eq('id', '00000000-0000-0000-0000-000000000000');
    
    if (error) handleSupabaseError(error);
  }
};

// Queries para Fases e Etapas
export const faseQueries = {
  /**
   * Lista todas as fases
   */
  async listarTodas(): Promise<Fase[]> {
    const { data, error } = await supabase
      .from('fases')
      .select('*')
      .order('ordem');
    
    if (error) handleSupabaseError(error);
    return data as Fase[];
  },

  /**
   * Lista etapas por fase
   */
  async listarEtapasPorFase(faseNome: string): Promise<Etapa[]> {
    const { data, error } = await supabase
      .from('etapas')
      .select(`
        *,
        fase:fases!inner(*)
      `)
      .eq('fase.nome', faseNome)
      .order('ordem');
    
    if (error) handleSupabaseError(error);
    return data as Etapa[];
  },

  /**
   * Lista todas as etapas
   */
  async listarTodasEtapas(): Promise<Etapa[]> {
    const { data, error } = await supabase
      .from('etapas')
      .select(`
        *,
        fase:fases(*)
      `)
      .order('fase(ordem), ordem');
    
    if (error) handleSupabaseError(error);
    return data as Etapa[];
  }
};