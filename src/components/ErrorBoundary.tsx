// src/components/ErrorBoundary.tsx
/**
 * Error Boundary profissional para capturar erros React
 * Design moderno com opções de recuperação
 * Responsivo e user-friendly
 */

import React, { Component, ReactNode, ErrorInfo } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  errorCount: number;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorCount: 0
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // Incrementa contador de erros
    this.setState(prevState => ({
      errorInfo,
      errorCount: prevState.errorCount + 1
    }));

    // Callback opcional para logging externo
    this.props.onError?.(error, errorInfo);

    // Enviar erro para serviço de monitoramento (se configurado)
    if (typeof window !== 'undefined' && (window as any).errorReporter) {
      (window as any).errorReporter.log({
        error: error.toString(),
        errorInfo: errorInfo.componentStack,
        timestamp: new Date().toISOString()
      });
    }
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      // Se um fallback customizado foi fornecido
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Interface de erro padrão profissional
      return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
          <div className="max-w-md w-full">
            {/* Card principal */}
            <div className="bg-white rounded-professional shadow-2xl overflow-hidden animate-scale-in">
              {/* Header com gradiente */}
              <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 text-white">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold">
                      Ops! Algo deu errado
                    </h1>
                    <p className="text-red-100 text-sm mt-1">
                      Encontramos um erro inesperado
                    </p>
                  </div>
                </div>
              </div>

              {/* Conteúdo */}
              <div className="p-6">
                {/* Mensagem de erro */}
                <div className="mb-6">
                  <p className="text-brand-gray text-sm leading-relaxed">
                    Pedimos desculpas pelo inconveniente. Nossa equipe foi notificada e está trabalhando para resolver o problema.
                  </p>
                  
                  {/* Contador de erros (se múltiplos) */}
                  {this.state.errorCount > 1 && (
                    <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-professional">
                      <p className="text-yellow-800 text-xs">
                        ⚠️ Este erro ocorreu {this.state.errorCount} vezes. 
                        Considere recarregar a página completamente.
                      </p>
                    </div>
                  )}
                </div>

                {/* Detalhes técnicos (desenvolvimento) */}
                {process.env.NODE_ENV === 'development' && this.state.error && (
                  <details className="mb-6">
                    <summary className="cursor-pointer text-sm font-medium text-brand-dark hover:text-brand-blue transition-colors">
                      Ver detalhes técnicos
                    </summary>
                    <div className="mt-3 p-4 bg-gray-900 rounded-professional overflow-auto">
                      <pre className="text-xs text-gray-300 font-mono whitespace-pre-wrap">
                        <div className="text-red-400 font-semibold mb-2">
                          {this.state.error.toString()}
                        </div>
                        {this.state.errorInfo && (
                          <div className="text-gray-400">
                            {this.state.errorInfo.componentStack}
                          </div>
                        )}
                      </pre>
                    </div>
                  </details>
                )}

                {/* Ações */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={this.handleReset}
                    className="flex-1 px-4 py-2.5 bg-brand-blue text-white font-medium 
                             rounded-professional hover:bg-blue-700 
                             transition-all duration-300 transform hover:-translate-y-0.5
                             focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2"
                  >
                    Tentar Novamente
                  </button>
                  <button
                    onClick={this.handleReload}
                    className="flex-1 px-4 py-2.5 bg-white text-brand-gray font-medium 
                             border border-brand-light rounded-professional 
                             hover:bg-brand-lighter hover:border-brand-gray
                             transition-all duration-300 transform hover:-translate-y-0.5
                             focus:outline-none focus:ring-2 focus:ring-brand-light focus:ring-offset-2"
                  >
                    Recarregar Página
                  </button>
                </div>

                {/* Link para home */}
                <div className="mt-4 text-center">
                  <a
                    href="/"
                    className="text-sm text-brand-blue hover:text-blue-700 font-medium transition-colors"
                  >
                    ← Voltar ao início
                  </a>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-brand-lighter/30 px-6 py-4">
                <p className="text-xs text-center text-brand-gray">
                  Se o problema persistir, entre em contato com o suporte
                </p>
              </div>
            </div>

            {/* Informações adicionais */}
            <div className="mt-6 text-center">
              <p className="text-xs text-brand-gray">
                Error ID: {Date.now().toString(36).toUpperCase()}
              </p>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Componente de erro 404 - Página não encontrada
 */
export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-lighter to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center animate-fade-in">
        {/* Ilustração 404 */}
        <div className="text-9xl font-bold text-brand-blue/20 mb-4">
          404
        </div>

        {/* Conteúdo */}
        <h1 className="text-2xl font-bold text-brand-dark mb-2">
          Página não encontrada
        </h1>
        <p className="text-brand-gray mb-8">
          A página que você está procurando não existe ou foi movida.
        </p>

        {/* Ações */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => window.history.back()}
            className="px-6 py-2.5 bg-white text-brand-gray font-medium 
                     border border-brand-light rounded-professional 
                     hover:bg-brand-lighter hover:border-brand-gray
                     transition-all duration-300 transform hover:-translate-y-0.5"
          >
            ← Voltar
          </button>
          <a
            href="/"
            className="px-6 py-2.5 bg-brand-blue text-white font-medium 
                     rounded-professional hover:bg-blue-700 
                     transition-all duration-300 transform hover:-translate-y-0.5
                     inline-flex items-center justify-center"
          >
            Ir para o início
          </a>
        </div>
      </div>
    </div>
  );
};

/**
 * Componente de erro de rede/offline
 */
export const OfflineError: React.FC<{
  onRetry?: () => void;
}> = ({ onRetry }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        {/* Ícone */}
        <div className="mx-auto w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-6 animate-pulse">
          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m2.829 2.829l2.828 2.829M5.636 5.636a9 9 0 000 12.728m0 0l2.829-2.829m-2.829 2.829L3 21m2.464-12.536a5 5 0 000 7.072m0 0l2.829-2.829m-2.829 2.829L3 21" />
          </svg>
        </div>

        {/* Conteúdo */}
        <h1 className="text-2xl font-bold text-brand-dark mb-2">
          Você está offline
        </h1>
        <p className="text-brand-gray mb-8">
          Verifique sua conexão com a internet e tente novamente.
        </p>

        {/* Botão de retry */}
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-6 py-2.5 bg-brand-blue text-white font-medium 
                     rounded-professional hover:bg-blue-700 
                     transition-all duration-300 transform hover:-translate-y-0.5
                     inline-flex items-center justify-center mx-auto"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Tentar novamente
          </button>
        )}
      </div>
    </div>
  );
};