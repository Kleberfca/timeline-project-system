// src/components/FileUpload/FileList.tsx
/**
 * Componente para listar arquivos de uma etapa
 * Suporta modo compacto para cards
 * Design profissional e responsivo
 */

import React, { useState, useEffect } from 'react';
import { arquivoQueries } from '../../lib/supabase-queries';
import { useNotification } from '../../contexts/NotificationContext';
import type { Arquivo } from '../../types';

interface FileListProps {
  projetoTimelineId: string;
  canDelete?: boolean;
  onDelete?: () => void;
  compact?: boolean; // Modo compacto para cards
}

export const FileList: React.FC<FileListProps> = ({
  projetoTimelineId,
  canDelete = false,
  onDelete,
  compact = false
}) => {
  const [files, setFiles] = useState<Arquivo[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const { showNotification } = useNotification();

  /**
   * Carrega lista de arquivos
   */
  const loadFiles = async () => {
    try {
      setLoading(true);
      const data = await arquivoQueries.listarPorTimeline(projetoTimelineId);
      setFiles(data);
    } catch (error) {
      console.error('Erro ao carregar arquivos:', error);
      showNotification('error', 'Erro ao carregar arquivos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
  }, [projetoTimelineId]);

  /**
   * Deleta arquivo
   */
  const handleDelete = async (arquivo: Arquivo) => {
    if (!confirm(`Deseja excluir o arquivo "${arquivo.nome}"?`)) return;

    try {
      setDeletingId(arquivo.id);
      await arquivoQueries.deletar(arquivo.id);
      showNotification('success', 'Arquivo excluído com sucesso!');
      loadFiles();
      onDelete?.();
    } catch (error) {
      console.error('Erro ao deletar arquivo:', error);
      showNotification('error', 'Erro ao excluir arquivo');
    } finally {
      setDeletingId(null);
    }
  };

  /**
   * Abre arquivo em nova aba
   */
  const handleOpen = (arquivo: Arquivo) => {
    if (arquivo.storage_url) {
      window.open(arquivo.storage_url, '_blank');
    }
  };

  /**
   * Obtém ícone baseado no tipo de arquivo
   */
  const getFileIcon = (tipo: string) => {
    switch (tipo) {
      case 'pdf':
        return '📄';
      case 'doc':
      case 'docx':
        return '📝';
      case 'xlsx':
      case 'xls':
        return '📊';
      case 'csv':
        return '📈';
      case 'link':
        return '🔗';
      default:
        return '📎';
    }
  };

  /**
   * Formata tamanho do arquivo
   */
  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '-';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className={compact ? 'p-2' : 'p-4'}>
        <div className="animate-pulse space-y-2">
          <div className="h-4 bg-brand-lighter rounded w-3/4"></div>
          <div className="h-4 bg-brand-lighter rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (files.length === 0) {
    return (
      <div className={`text-center ${compact ? 'py-2' : 'py-4'}`}>
        <p className={`text-brand-gray ${compact ? 'text-xs' : 'text-sm'}`}>
          Nenhum arquivo anexado
        </p>
      </div>
    );
  }

  // Modo compacto para cards
  if (compact) {
    return (
      <div className="space-y-1.5">
        {files.map((arquivo) => (
          <div
            key={arquivo.id}
            className="group flex items-center justify-between p-2 
                     bg-brand-lighter/50 rounded-soft hover:bg-brand-lighter 
                     transition-all duration-300"
          >
            <button
              onClick={() => handleOpen(arquivo)}
              className="flex items-center space-x-2 flex-1 min-w-0 text-left"
            >
              <span className="text-base">{getFileIcon(arquivo.tipo)}</span>
              <span className="text-xs text-brand-dark truncate">
                {arquivo.nome}
              </span>
            </button>
            
            {canDelete && (
              <button
                onClick={() => handleDelete(arquivo)}
                disabled={deletingId === arquivo.id}
                className="opacity-0 group-hover:opacity-100 p-1 
                         hover:bg-red-100 rounded transition-all duration-300"
                aria-label="Excluir arquivo"
              >
                {deletingId === arquivo.id ? (
                  <div className="w-3 h-3 border-2 border-red-500 
                                border-t-transparent rounded-full animate-spin" />
                ) : (
                  <svg className="w-3 h-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                )}
              </button>
            )}
          </div>
        ))}
      </div>
    );
  }

  // Modo normal - lista completa
  return (
    <div className="space-y-2">
      {files.map((arquivo) => (
        <div
          key={arquivo.id}
          className="group flex items-center justify-between p-3 
                   bg-white border border-brand-lighter rounded-professional 
                   hover:border-brand-blue hover:shadow-soft-sm 
                   transition-all duration-300"
        >
          <button
            onClick={() => handleOpen(arquivo)}
            className="flex items-center space-x-3 flex-1 min-w-0 text-left"
          >
            <div className="text-2xl">{getFileIcon(arquivo.tipo)}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-brand-dark truncate">
                {arquivo.nome}
              </p>
              <p className="text-xs text-brand-gray">
                {formatFileSize(arquivo.tamanho)} • {arquivo.tipo.toUpperCase()}
              </p>
            </div>
          </button>

          <div className="flex items-center space-x-2">
            {/* Botão de download/abrir */}
            <button
              onClick={() => handleOpen(arquivo)}
              className="p-2 text-brand-blue hover:bg-blue-50 rounded-professional 
                       transition-all duration-300"
              aria-label="Abrir arquivo"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </button>

            {/* Botão de deletar */}
            {canDelete && (
              <button
                onClick={() => handleDelete(arquivo)}
                disabled={deletingId === arquivo.id}
                className="p-2 text-red-500 hover:bg-red-50 rounded-professional 
                         transition-all duration-300 disabled:opacity-50"
                aria-label="Excluir arquivo"
              >
                {deletingId === arquivo.id ? (
                  <div className="w-4 h-4 border-2 border-red-500 
                                border-t-transparent rounded-full animate-spin" />
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};