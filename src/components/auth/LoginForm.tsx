import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useAuthContext } from '@/contexts/AuthContext';
import { LoginCredentials } from '@/types/auth';

/**
 * Formulário de login responsivo
 */
export const LoginForm: React.FC = () => {
  const { login, loading, error, user } = useAuthContext();
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
  });
  const [formError, setFormError] = useState<string>('');

  // Se já estiver logado, redirecionar para dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!credentials.email || !credentials.password) {
      setFormError('Por favor, preencha todos os campos');
      return;
    }

    try {
      await login(credentials);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Erro ao fazer login');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-very-light py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Logo e título */}
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold text-gray-dark">
            Sistema Timeline
          </h2>
          <p className="mt-2 text-sm text-gray-medium">
            Faça login para acessar sua conta
          </p>
        </div>

        {/* Formulário */}
        <Card>
          <form className="space-y-6" onSubmit={handleSubmit}>
            {(error || formError) && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
                {formError || error}
              </div>
            )}

            <Input
              label="Email"
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleInputChange}
              required
              fullWidth
              placeholder="seu@email.com"
            />

            <Input
              label="Senha"
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleInputChange}
              required
              fullWidth
              placeholder="••••••••"
            />

            <Button
              type="submit"
              loading={loading}
              fullWidth
              size="lg"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>
        </Card>

        {/* Links adicionais */}
        <div className="text-center">
          <p className="text-sm text-gray-medium">
            Esqueceu sua senha?{' '}
            <button className="font-medium text-primary hover:text-blue-700">
              Recuperar senha
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};