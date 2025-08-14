// src/utils/constants.ts
/**
 * Constantes globais do sistema
 * Centraliza valores fixos utilizados em toda a aplicação
 */

// Re-exporta as constantes do types/index.ts
export {
  BRAND_COLORS,
  STATUS_COLORS,
  BREAKPOINTS,
  PAGINATION,
  TIMEOUTS,
  FILE_SIZES,
  ETAPAS_DIAGNOSTICO,
  ETAPAS_POSICIONAMENTO,
  ETAPAS_TRACAO
} from '../types';

// Status das etapas
export const ETAPA_STATUS = {
  PENDENTE: 'pendente',
  EM_ANDAMENTO: 'em_andamento',
  CONCLUIDO: 'concluido'
} as const;

// Tipos de usuário
export const USER_ROLES = {
  ADMIN: 'admin',
  CLIENTE: 'cliente'
} as const;

// Fases do projeto
export const FASES = {
  DIAGNOSTICO: 'diagnostico',
  POSICIONAMENTO: 'posicionamento',
  TRACAO: 'tracao'
} as const;

// Etapas por fase
export const ETAPAS_POR_FASE = {
  [FASES.DIAGNOSTICO]: [
    'Análise da situação atual',
    'Análise de mercado',
    'Diagnóstico do processo comercial',
    'Mapeamento da jornada do cliente',
    'Avaliação de canais ativos e funil atual',
    'Persona',
    'Matriz SWOT',
    'Benchmark com concorrentes'
  ],
  [FASES.POSICIONAMENTO]: [
    'Proposta de valor',
    'Visão de futuro',
    'Plano de ação',
    'Criação de linha editorial',
    'Posicionamento'
  ],
  [FASES.TRACAO]: [
    'Tráfego e Comercial - Construção do funil',
    'Tráfego e Comercial - Planejamento de campanha',
    'Gestor de tráfego - Anúncios com foco em performance',
    'Comercial - Implantação ou reestruturação de CRM',
    'Comercial - Script de prospecção',
    'Comercial - Estruturação de pitch comercial por persona',
    'Comercial - Diretrizes de argumentação de vendas',
    'Comercial - Treinamento de time comercial',
    'Comercial - CRM (trabalho de base/conversão)',
    'Comercial - Pesquisa com clientes'
  ]
} as const;

// Mensagens de erro padrão
export const ERROR_MESSAGES = {
  GENERIC: 'Ocorreu um erro inesperado. Por favor, tente novamente.',
  NETWORK: 'Erro de conexão. Verifique sua internet.',
  UNAUTHORIZED: 'Você não tem permissão para realizar esta ação.',
  NOT_FOUND: 'Recurso não encontrado.',
  VALIDATION: 'Por favor, verifique os dados informados.',
  LOGIN_REQUIRED: 'Faça login para continuar.',
  SESSION_EXPIRED: 'Sua sessão expirou. Faça login novamente.'
} as const;

// Mensagens de sucesso padrão
export const SUCCESS_MESSAGES = {
  SAVED: 'Salvo com sucesso!',
  UPDATED: 'Atualizado com sucesso!',
  DELETED: 'Excluído com sucesso!',
  CREATED: 'Criado com sucesso!',
  SENT: 'Enviado com sucesso!',
  COPIED: 'Copiado para a área de transferência!'
} as const;

// Rotas da aplicação
export const ROUTES = {
  // Públicas
  LOGIN: '/login',
  FORGOT_PASSWORD: '/esqueci-senha',
  
  // Admin
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_CLIENTES: '/admin/clientes',
  ADMIN_PROJETOS: '/admin/projetos',
  ADMIN_CONFIG: '/admin/config',
  
  // Cliente
  CLIENTE_DASHBOARD: '/cliente/dashboard',
  CLIENTE_PROJETOS: '/cliente/projetos',
  
  // Comuns
  PROFILE: '/perfil',
  CHANGE_PASSWORD: '/alterar-senha'
} as const;

// Configurações de validação
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 6,
  MAX_PASSWORD_LENGTH: 100,
  MIN_NAME_LENGTH: 3,
  MAX_NAME_LENGTH: 255,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[\d\s()+-]+$/
} as const;

// Formatos de data
export const DATE_FORMATS = {
  DISPLAY: 'DD/MM/YYYY',
  INPUT: 'YYYY-MM-DD',
  DATETIME: 'DD/MM/YYYY HH:mm',
  TIME: 'HH:mm',
  API: 'YYYY-MM-DDTHH:mm:ss.SSSZ'
} as const;