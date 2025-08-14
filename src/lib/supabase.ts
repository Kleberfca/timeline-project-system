// src/lib/supabase.ts
/**
 * Cliente Supabase e funções auxiliares
 * Configuração centralizada do Supabase
 */

import { createClient } from '@supabase/supabase-js';

// Variáveis de ambiente
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validação das variáveis
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

// Cliente Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  },
  global: {
    headers: {
      'x-application-name': 'timeline-project-system'
    }
  }
});

/**
 * Tipo de erro do Supabase
 */
export interface SupabaseError {
  message: string;
  details?: string;
  hint?: string;
  code?: string;
}

/**
 * Handler de erro padronizado
 */
export function handleSupabaseError(error: any): never {
  console.error('Supabase error:', error);
  
  let message = 'Ocorreu um erro inesperado';
  
  if (error?.message) {
    message = error.message;
  }
  
  // Tradução de erros comuns
  if (message.includes('Invalid login credentials')) {
    message = 'Email ou senha inválidos';
  } else if (message.includes('Email not confirmed')) {
    message = 'Email não confirmado. Verifique sua caixa de entrada';
  } else if (message.includes('User already registered')) {
    message = 'Usuário já cadastrado';
  } else if (message.includes('Password should be at least')) {
    message = 'A senha deve ter pelo menos 6 caracteres';
  } else if (message.includes('Network request failed')) {
    message = 'Erro de conexão. Verifique sua internet';
  } else if (message.includes('duplicate key')) {
    message = 'Registro duplicado';
  } else if (message.includes('violates foreign key')) {
    message = 'Não é possível excluir este registro pois existem dados relacionados';
  } else if (message.includes('permission denied')) {
    message = 'Você não tem permissão para realizar esta ação';
  }
  
  throw new Error(message);
}

/**
 * Verifica se usuário está autenticado
 */
export async function checkAuth() {
  const { data: { session }, error } = await supabase.auth.getSession();
  
  if (error) {
    handleSupabaseError(error);
  }
  
  return session;
}

/**
 * Obtém usuário atual
 */
export async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error) {
    handleSupabaseError(error);
  }
  
  return user;
}

/**
 * Helper para upload de arquivos
 */
export async function uploadFile(
  bucket: string,
  path: string,
  file: File,
  options?: {
    cacheControl?: string;
    contentType?: string;
    upsert?: boolean;
  }
) {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: options?.cacheControl || '3600',
      contentType: options?.contentType,
      upsert: options?.upsert || false
    });

  if (error) {
    handleSupabaseError(error);
  }

  return data;
}

/**
 * Helper para download de arquivos
 */
export async function downloadFile(bucket: string, path: string) {
  const { data, error } = await supabase.storage
    .from(bucket)
    .download(path);

  if (error) {
    handleSupabaseError(error);
  }

  return data;
}

/**
 * Helper para obter URL pública
 */
export function getPublicUrl(bucket: string, path: string) {
  const { data } = supabase.storage
    .from(bucket)
    .getPublicUrl(path);

  return data.publicUrl;
}

/**
 * Helper para criar URL assinada
 */
export async function createSignedUrl(
  bucket: string,
  path: string,
  expiresIn: number = 3600
) {
  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(path, expiresIn);

  if (error) {
    handleSupabaseError(error);
  }

  return data.signedUrl;
}

/**
 * Realtime subscription helper
 */
export function subscribeToTable(
  table: string,
  callback: (payload: any) => void,
  filter?: { column: string; value: string }
) {
  const channel = filter
    ? supabase
        .channel(`${table}_changes`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table,
            filter: `${filter.column}=eq.${filter.value}`
          },
          callback
        )
    : supabase
        .channel(`${table}_changes`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table
          },
          callback
        );

  channel.subscribe();

  return channel;
}

/**
 * Função para desinscrever do realtime
 */
export async function unsubscribe(channel: any) {
  await supabase.removeChannel(channel);
}