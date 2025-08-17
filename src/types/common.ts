/**
 * Tipos comuns utilizados em todo o sistema
 */

export interface BaseEntity {
  id: string;
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

export type UserType = 'admin' | 'client';

export type ProjectStatus = 'active' | 'completed' | 'paused';

export type TimelineStatus = 'pendente' | 'em_andamento' | 'concluido';