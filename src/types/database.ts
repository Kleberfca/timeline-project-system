// src/types/database.ts
/**
 * Tipos do banco de dados Supabase
 * Gerado baseado no schema SQL
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      clientes: {
        Row: {
          id: string
          nome: string
          email: string
          telefone: string | null
          empresa: string | null
          ativo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          nome: string
          email: string
          telefone?: string | null
          empresa?: string | null
          ativo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          nome?: string
          email?: string
          telefone?: string | null
          empresa?: string | null
          ativo?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      users: {
        Row: {
          id: string
          email: string
          nome: string
          role: 'admin' | 'cliente'
          telefone: string | null
          cliente_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          nome: string
          role: 'admin' | 'cliente'
          telefone?: string | null
          cliente_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          nome?: string
          role?: 'admin' | 'cliente'
          telefone?: string | null
          cliente_id?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      projetos: {
        Row: {
          id: string
          cliente_id: string
          nome: string
          descricao: string | null
          data_inicio: string
          data_fim_prevista: string | null
          ativo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          cliente_id: string
          nome: string
          descricao?: string | null
          data_inicio: string
          data_fim_prevista?: string | null
          ativo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          cliente_id?: string
          nome?: string
          descricao?: string | null
          data_inicio?: string
          data_fim_prevista?: string | null
          ativo?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      fases: {
        Row: {
          id: string
          nome: 'diagnostico' | 'posicionamento' | 'tracao'
          ordem: number
        }
        Insert: {
          id?: string
          nome: 'diagnostico' | 'posicionamento' | 'tracao'
          ordem: number
        }
        Update: {
          id?: string
          nome?: 'diagnostico' | 'posicionamento' | 'tracao'
          ordem?: number
        }
      }
      etapas: {
        Row: {
          id: string
          fase_id: string
          nome: string
          descricao: string | null
          ordem: number
        }
        Insert: {
          id?: string
          fase_id: string
          nome: string
          descricao?: string | null
          ordem: number
        }
        Update: {
          id?: string
          fase_id?: string
          nome?: string
          descricao?: string | null
          ordem?: number
        }
      }
      projeto_timeline: {
        Row: {
          id: string
          projeto_id: string
          etapa_id: string
          status: 'pendente' | 'em_andamento' | 'concluido'
          observacoes: string | null
          data_inicio: string | null
          data_conclusao: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          projeto_id: string
          etapa_id: string
          status?: 'pendente' | 'em_andamento' | 'concluido'
          observacoes?: string | null
          data_inicio?: string | null
          data_conclusao?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          projeto_id?: string
          etapa_id?: string
          status?: 'pendente' | 'em_andamento' | 'concluido'
          observacoes?: string | null
          data_inicio?: string | null
          data_conclusao?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      arquivos: {
        Row: {
          id: string
          projeto_timeline_id: string
          nome: string
          tipo: string
          tamanho: number | null
          storage_path: string | null
          storage_url: string | null
          bucket_name: string | null
          uploaded_by: string | null
          created_at: string
        }
        Insert: {
          id?: string
          projeto_timeline_id: string
          nome: string
          tipo: string
          tamanho?: number | null
          storage_path?: string | null
          storage_url?: string | null
          bucket_name?: string | null
          uploaded_by?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          projeto_timeline_id?: string
          nome?: string
          tipo?: string
          tamanho?: number | null
          storage_path?: string | null
          storage_url?: string | null
          bucket_name?: string | null
          uploaded_by?: string | null
          created_at?: string
        }
      }
      sistema_config: {
        Row: {
          id: string
          logo_url: string | null
          logo_storage_path: string | null
          favicon_url: string | null
          favicon_storage_path: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          id?: string
          logo_url?: string | null
          logo_storage_path?: string | null
          favicon_url?: string | null
          favicon_storage_path?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: string
          logo_url?: string | null
          logo_storage_path?: string | null
          favicon_url?: string | null
          favicon_storage_path?: string | null
          updated_at?: string
          updated_by?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}