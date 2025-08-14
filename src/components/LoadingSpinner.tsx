// src/components/LoadingSpinner.tsx
/**
 * Componente de Loading Spinner profissional
 * Múltiplos estilos e tamanhos
 * Animações suaves e modernas
 */

import React from 'react';

interface LoadingSpinnerProps {
  /**
   * Tamanho do spinner
   */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /**
   * Cor do spinner
   */
  color?: 'blue' | 'white' | 'gray' | 'green';
  /**
   * Texto a ser exibido
   */
  text?: string;
  /**
   * Se deve centralizar na tela inteira
   */
  fullScreen?: boolean;
  /**
   * Tipo de animação
   */
  type?: 'spinner' | 'dots' | 'bars' | 'pulse';
  /**
   * Classes CSS adicionais
   */
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = 'blue',
  text,
  fullScreen = false,
  type = 'spinner',
  className = ''
}) => {
  // Tamanhos
  const sizes = {
    xs: 'w-4 h-4',
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20'
  };

  // Cores
  const colors = {
    blue: 'border-brand-blue text-brand-blue',
    white: 'border-white text-white',
    gray: 'border-brand-gray text-brand-gray',
    green: 'border-green-500 text-green-500'
  };

  // Tamanhos de texto
  const textSizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };

  /**
   * Renderiza spinner circular clássico
   */
  const renderSpinner = () => (
    <div className={`relative ${sizes[size]}`}>
      <div className={`absolute inset-0 rounded-full border-2 border-brand-lighter`} />
      <div
        className={`
          absolute inset-0 rounded-full border-2 border-t-transparent
          ${colors[color].split(' ')[0]}
          animate-spin
        `}
      />
    </div>
  );

  /**
   * Renderiza dots animados
   */
  const renderDots = () => (
    <div className="flex items-center space-x-2">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={`
            rounded-full bg-current
            ${size === 'xs' ? 'w-1.5 h-1.5' : 
              size === 'sm' ? 'w-2 h-2' : 
              size === 'lg' ? 'w-4 h-4' : 
              size === 'xl' ? 'w-5 h-5' : 'w-3 h-3'}
            ${colors[color].split(' ')[1]}
          `}
          style={{
            animation: 'bounce 1.4s ease-in-out infinite',
            animationDelay: `${i * 0.16}s`
          }}
        />
      ))}
    </div>
  );

  /**
   * Renderiza barras animadas
   */
  const renderBars = () => (
    <div className="flex items-end space-x-1">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className={`
            bg-current rounded-full
            ${size === 'xs' ? 'w-0.5' : 
              size === 'sm' ? 'w-1' : 
              size === 'lg' ? 'w-2' : 
              size === 'xl' ? 'w-3' : 'w-1.5'}
            ${colors[color].split(' ')[1]}
          `}
          style={{
            height: size === 'xs' ? '12px' : 
                   size === 'sm' ? '16px' : 
                   size === 'lg' ? '28px' : 
                   size === 'xl' ? '36px' : '20px',
            animation: 'pulse 1.2s ease-in-out infinite',
            animationDelay: `${i * 0.15}s`
          }}
        />
      ))}
    </div>
  );

  /**
   * Renderiza pulse circular
   */
  const renderPulse = () => (
    <div className={`relative ${sizes[size]}`}>
      <div
        className={`
          absolute inset-0 rounded-full bg-current opacity-75
          ${colors[color].split(' ')[1]}
          animate-ping
        `}
      />
      <div
        className={`
          relative rounded-full bg-current
          ${sizes[size]} ${colors[color].split(' ')[1]}
        `}
      />
    </div>
  );

  /**
   * Seleciona o tipo de loading
   */
  const renderLoading = () => {
    switch (type) {
      case 'dots':
        return renderDots();
      case 'bars':
        return renderBars();
      case 'pulse':
        return renderPulse();
      default:
        return renderSpinner();
    }
  };

  /**
   * Container wrapper
   */
  const content = (
    <div className={`flex flex-col items-center justify-center space-y-3 ${className}`}>
      {renderLoading()}
      {text && (
        <p className={`font-medium animate-pulse ${textSizes[size]} ${colors[color].split(' ')[1]}`}>
          {text}
        </p>
      )}
    </div>
  );

  // Full screen overlay
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-90 backdrop-blur-sm">
        {content}
      </div>
    );
  }

  return content;
};

/**
 * Componente Skeleton para loading de conteúdo
 */
export const Skeleton: React.FC<{
  className?: string;
  variant?: 'text' | 'rect' | 'circle';
  width?: string | number;
  height?: string | number;
  count?: number;
}> = ({ 
  className = '', 
  variant = 'rect', 
  width = '100%', 
  height = 20,
  count = 1 
}) => {
  const baseClass = 'animate-pulse bg-brand-lighter';
  
  const getVariantClass = () => {
    switch (variant) {
      case 'text':
        return 'rounded';
      case 'circle':
        return 'rounded-full';
      default:
        return 'rounded-professional';
    }
  };

  const skeletons = Array.from({ length: count }, (_, i) => (
    <div
      key={i}
      className={`${baseClass} ${getVariantClass()} ${className}`}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
      }}
    />
  ));

  return count > 1 ? (
    <div className="space-y-2">
      {skeletons}
    </div>
  ) : (
    skeletons[0]
  );
};

/**
 * Componente de Loading Page
 */
export const LoadingPage: React.FC<{
  title?: string;
  subtitle?: string;
}> = ({ title = 'Carregando...', subtitle = 'Por favor, aguarde' }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-lighter to-white">
      <div className="text-center">
        <LoadingSpinner size="xl" type="spinner" />
        <h2 className="mt-6 text-2xl font-bold text-brand-dark">{title}</h2>
        <p className="mt-2 text-brand-gray">{subtitle}</p>
      </div>
    </div>
  );
};

/**
 * Componente de Loading Overlay
 */
export const LoadingOverlay: React.FC<{
  isLoading: boolean;
  text?: string;
}> = ({ isLoading, text = 'Processando...' }) => {
  if (!isLoading) return null;

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-white bg-opacity-80 backdrop-blur-sm rounded-professional">
      <LoadingSpinner size="lg" text={text} />
    </div>
  );
};