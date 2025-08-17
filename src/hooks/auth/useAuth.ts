import { useState, useEffect } from 'react';
import { AuthUser, LoginCredentials, SignUpData } from '@/types/auth';
import { AuthService } from '@/services/supabase/auth';
import { supabase } from '@/services/supabase/client';

/**
 * Hook personalizado para gerenciamento de autenticação
 */
export const useAuth = () => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Verificar se há usuário logado ao carregar a aplicação
    const checkUser = async () => {
      try {
        const currentUser = await AuthService.getCurrentUser();
        setUser(currentUser);
      } catch (err) {
        console.error('Erro ao verificar usuário:', err);
      } finally {
        setLoading(false);
      }
    };

    checkUser();

    // Escutar mudanças no estado de autenticação
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_OUT' || !session) {
          setUser(null);
        } else if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
          try {
            const currentUser = await AuthService.getCurrentUser();
            setUser(currentUser);
          } catch (err) {
            console.error('Erro ao obter usuário:', err);
            setUser(null);
          }
        }
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    try {
      setLoading(true);
      setError(null);
      const authUser = await AuthService.login(credentials);
      setUser(authUser);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao fazer login';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      setError(null);
      await AuthService.logout();
      setUser(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao fazer logout';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (data: SignUpData) => {
    try {
      setLoading(true);
      setError(null);
      const authUser = await AuthService.signUp(data);
      setUser(authUser);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao criar conta';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    login,
    logout,
    signUp,
    loading,
    error,
    isAuthenticated: !!user,
    isAdmin: user?.user_type === 'admin',
    isClient: user?.user_type === 'client',
  };
};