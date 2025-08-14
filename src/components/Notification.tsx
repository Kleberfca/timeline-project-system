// src/components/Notification.tsx
/**
 * Sistema de notificação profissional
 * Toast notifications com animações suaves
 * Múltiplos tipos e posições
 */

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export interface NotificationProps {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  duration?: number;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  onClose?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
}

/**
 * Componente individual de notificação
 */
export const Notification: React.FC<NotificationProps> = ({
  id,
  type,
  title,
  message,
  duration = 5000,
  onClose,
  action
}) => {
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (duration > 0) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev - (100 / (duration / 100));
          if (newProgress <= 0) {
            handleClose();
            return 0;
          }
          return newProgress;
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      onClose?.();
    }, 300);
  };

  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-800',
          icon: '✅',
          progressBg: 'bg-green-500'
        };
      case 'error':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          text: 'text-red-800',
          icon: '❌',
          progressBg: 'bg-red-500'
        };
      case 'warning':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          text: 'text-yellow-800',
          icon: '⚠️',
          progressBg: 'bg-yellow-500'
        };
      case 'info':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-800',
          icon: 'ℹ️',
          progressBg: 'bg-blue-500'
        };
    }
  };

  const styles = getTypeStyles();

  return (
    <div
      className={`
        relative w-full max-w-sm overflow-hidden
        rounded-professional shadow-soft-xl border-2
        ${styles.bg} ${styles.border} ${styles.text}
        transform transition-all duration-300 ease-professional
        ${isExiting 
          ? 'opacity-0 translate-x-full scale-95' 
          : 'opacity-100 translate-x-0 scale-100'
        }
      `}
    >
      {/* Content */}
      <div className="p-4">
        <div className="flex items-start">
          {/* Icon */}
          <div className="flex-shrink-0 text-2xl mr-3">
            {styles.icon}
          </div>

          {/* Text content */}
          <div className="flex-1 min-w-0">
            {title && (
              <h3 className="font-semibold text-sm mb-1">
                {title}
              </h3>
            )}
            <p className="text-sm break-words">
              {message}
            </p>
            
            {/* Action button */}
            {action && (
              <button
                onClick={action.onClick}
                className="mt-2 text-xs font-medium underline hover:no-underline transition-all"
              >
                {action.label}
              </button>
            )}
          </div>

          {/* Close button */}
          <button
            onClick={handleClose}
            className="flex-shrink-0 ml-4 p-1 rounded-full hover:bg-white/50 transition-all duration-300"
            aria-label="Fechar notificação"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Progress bar */}
      {duration > 0 && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
          <div
            className={`h-full ${styles.progressBg} transition-all duration-100 ease-linear`}
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
};

/**
 * Container de notificações
 */
export const NotificationContainer: React.FC<{
  notifications: NotificationProps[];
  position?: NotificationProps['position'];
  onClose: (id: string) => void;
}> = ({ 
  notifications, 
  position = 'top-right',
  onClose 
}) => {
  const getPositionClasses = () => {
    switch (position) {
      case 'top-left':
        return 'top-4 left-4';
      case 'top-center':
        return 'top-4 left-1/2 -translate-x-1/2';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'bottom-center':
        return 'bottom-4 left-1/2 -translate-x-1/2';
      case 'bottom-right':
        return 'bottom-4 right-4';
      default: // top-right
        return 'top-4 right-4';
    }
  };

  if (notifications.length === 0) return null;

  return createPortal(
    <div 
      className={`
        fixed z-50 pointer-events-none
        ${getPositionClasses()}
      `}
      style={{ maxWidth: position.includes('center') ? '90vw' : 'calc(100vw - 2rem)' }}
    >
      <div className="space-y-3 pointer-events-auto">
        {notifications.map((notification) => (
          <Notification
            key={notification.id}
            {...notification}
            onClose={() => onClose(notification.id)}
          />
        ))}
      </div>
    </div>,
    document.body
  );
};

/**
 * Hook para usar o sistema de notificação
 */
export const useNotifications = () => {
  const [notifications, setNotifications] = useState<NotificationProps[]>([]);

  const addNotification = (notification: Omit<NotificationProps, 'id'>) => {
    const id = `notification-${Date.now()}-${Math.random()}`;
    setNotifications((prev) => [...prev, { ...notification, id }]);
    return id;
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  // Helper functions para tipos específicos
  const success = (message: string, options?: Partial<NotificationProps>) => {
    return addNotification({ ...options, type: 'success', message });
  };

  const error = (message: string, options?: Partial<NotificationProps>) => {
    return addNotification({ ...options, type: 'error', message });
  };

  const warning = (message: string, options?: Partial<NotificationProps>) => {
    return addNotification({ ...options, type: 'warning', message });
  };

  const info = (message: string, options?: Partial<NotificationProps>) => {
    return addNotification({ ...options, type: 'info', message });
  };

  return {
    notifications,
    addNotification,
    removeNotification,
    clearAll,
    success,
    error,
    warning,
    info
  };
};

/**
 * Componente de confirmação modal
 */
export const ConfirmDialog: React.FC<{
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  type?: 'danger' | 'warning' | 'info';
  onConfirm: () => void;
  onCancel: () => void;
}> = ({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  type = 'warning',
  onConfirm,
  onCancel
}) => {
  if (!isOpen) return null;

  const getTypeStyles = () => {
    switch (type) {
      case 'danger':
        return {
          icon: '⚠️',
          buttonClass: 'bg-red-600 hover:bg-red-700 text-white'
        };
      case 'warning':
        return {
          icon: '⚠️',
          buttonClass: 'bg-yellow-600 hover:bg-yellow-700 text-white'
        };
      default:
        return {
          icon: 'ℹ️',
          buttonClass: 'bg-brand-blue hover:bg-blue-700 text-white'
        };
    }
  };

  const styles = getTypeStyles();

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity"
        onClick={onCancel}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-md transform overflow-hidden rounded-professional bg-white shadow-2xl transition-all animate-scale-in">
          <div className="p-6">
            {/* Icon */}
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100">
              <span className="text-2xl">{styles.icon}</span>
            </div>

            {/* Content */}
            <div className="mt-4 text-center">
              <h3 className="text-lg font-semibold text-brand-dark">
                {title}
              </h3>
              <p className="mt-2 text-sm text-brand-gray">
                {message}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-brand-lighter/30 px-6 py-4 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
            <button
              onClick={onCancel}
              className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-brand-gray 
                       bg-white border border-brand-light rounded-professional 
                       hover:bg-brand-lighter transition-all duration-300"
            >
              {cancelLabel}
            </button>
            <button
              onClick={onConfirm}
              className={`w-full sm:w-auto px-4 py-2 text-sm font-medium rounded-professional 
                       ${styles.buttonClass} transition-all duration-300`}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};