import { supabase } from './client';
import { LoginCredentials, SignUpData, AuthUser } from '@/types/auth';

/**
 * Serviços de autenticação com Supabase
 */
export class AuthService {
  /**
   * Realiza login do usuário
   */
  static async login(credentials: LoginCredentials): Promise<AuthUser> {
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    });

    if (authError) {
      throw new Error(authError.message);
    }

    if (!authData.user) {
      throw new Error('Usuário não encontrado');
    }

    // Buscar dados completos do usuário na tabela users
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', authData.user.id)
      .single();

    if (userError) {
      throw new Error('Erro ao buscar dados do usuário');
    }

    return {
      id: authData.user.id,
      email: authData.user.email!,
      name: userData.name,
      user_type: userData.user_type,
    };
  }

  /**
   * Realiza logout do usuário
   */
  static async logout(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  }

  /**
   * Cadastra novo usuário
   */
  static async signUp(data: SignUpData): Promise<AuthUser> {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    });

    if (authError) {
      throw new Error(authError.message);
    }

    if (!authData.user) {
      throw new Error('Erro ao criar usuário');
    }

    // Criar registro na tabela users
    const { error: userError } = await supabase
      .from('users')
      .insert({
        id: authData.user.id,
        email: data.email,
        name: data.name,
        user_type: data.user_type,
      });

    if (userError) {
      throw new Error('Erro ao salvar dados do usuário');
    }

    return {
      id: authData.user.id,
      email: data.email,
      name: data.name,
      user_type: data.user_type,
    };
  }

  /**
   * Obtém o usuário atual
   */
  static async getCurrentUser(): Promise<AuthUser | null> {
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
      return null;
    }

    // Buscar dados completos do usuário
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (userError || !userData) {
      return null;
    }

    return {
      id: user.id,
      email: user.email!,
      name: userData.name,
      user_type: userData.user_type,
    };
  }

  /**
   * Verifica se o usuário está autenticado
   */
  static async isAuthenticated(): Promise<boolean> {
    const { data: { session } } = await supabase.auth.getSession();
    return !!session;
  }

  /**
   * Obtém a sessão atual
   */
  static async getSession() {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  }
}