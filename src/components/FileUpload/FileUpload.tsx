// src/components/FileUpload/FileUpload.tsx
/**
 * Componente de upload de arquivos
 * Suporta drag and drop e validação
 */

import React, { useState, useRef } from 'react';
import { storageService } from '../../services/storage';
import { arquivoQueries } from '../../lib/supabase-queries';
import { useNotification } from '../../contexts/NotificationContext';
import { useAuth } from '../../contexts/AuthContext';
import type { TipoArquivo, UploadProgress } from '../../types';

interface FileUploadProps {
  projetoTimelineId: string;
  onUploadComplete?: () => void;
  maxSize?: number; // em bytes
  acceptedTypes?: string[];
}

export const FileUpload: React.FC<FileUploadProps> = ({
  projetoTimelineId,
  onUploadComplete,
  maxSize = 10 * 1024 * 1024, // 10MB default
  acceptedTypes = ['.pdf', '.doc', '.docx', '.xlsx', '.xls', '.csv']
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { showNotification } = useNotification();
  const { user } = useAuth();

  /**
   * Detecta tipo de arquivo
   */
  const getFileType = (fileName: string): TipoArquivo => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'pdf': return 'pdf';
      case 'doc': return 'doc';
      case 'docx': return 'docx';
      case 'xlsx':
      case 'xls': return 'xlsx';
      case 'csv': return 'csv';
      default: return 'link';
    }
  };

  /**
   * Valida arquivo
   */
  const validateFile = (file: File): boolean => {
    // Validar tamanho
    if (file.size > maxSize) {
      showNotification('error', `Arquivo muito grande. Máximo: ${maxSize / 1024 / 1024}MB`);
      return false;
    }

    // Validar tipo
    const fileName = file.name.toLowerCase();
    const isValidType = acceptedTypes.some(type => fileName.endsWith(type));
    if (!isValidType) {
      showNotification('error', 'Tipo de arquivo não suportado');
      return false;
    }

    return true;
  };

  /**
   * Processa upload do arquivo
   */
  const handleUpload = async (file: File) => {
    if (!validateFile(file)) return;

    try {
      setUploading(true);
      setUploadProgress({ loaded: 0, total: file.size, percentage: 0 });

      // Upload para storage
      const { path, url } = await storageService.uploadFile(
        file,
        'project-files',
        `projetos/${projetoTimelineId}`,
        (progress) => setUploadProgress(progress)
      );

      // Salvar no banco
      await arquivoQueries.criar({
        projeto_timeline_id: projetoTimelineId,
        nome: file.name,
        tipo: getFileType(file.name),
        tamanho: file.size,
        storage_path: path,
        storage_url: url,
        bucket_name: 'project-files',
        uploaded_by: user?.id || ''
      });

      showNotification('success', 'Arquivo enviado com sucesso!');
      onUploadComplete?.();
    } catch (error: any) {
      console.error('Erro no upload:', error);
      showNotification('error', error.message || 'Erro ao enviar arquivo');
    } finally {
      setUploading(false);
      setUploadProgress(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  /**
   * Handle file selection
   */
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleUpload(file);
    }
  };

  /**
   * Handle drag over
   */
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  /**
   * Handle drag leave
   */
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  /**
   * Handle drop
   */
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleUpload(file);
    }
  };

  /**
   * Handle link upload
   */
  const handleLinkUpload = () => {
    const url = prompt('Digite o URL do arquivo:');
    if (!url) return;

    // Validar URL
    try {
      new URL(url);
    } catch {
      showNotification('error', 'URL inválido');
      return;
    }

    // Salvar como link
    arquivoQueries.criar({
      projeto_timeline_id: projetoTimelineId,
      nome: url.split('/').pop() || 'Link',
      tipo: 'link',
      storage_url: url,
      uploaded_by: user?.id || ''
    }).then(() => {
      showNotification('success', 'Link adicionado com sucesso!');
      onUploadComplete?.();
    }).catch((error) => {
      showNotification('error', 'Erro ao adicionar link');
      console.error(error);
    });
  };

  return (
    <div className="space-y-4">
      {/* Área de upload */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-professional p-8
          text-center cursor-pointer transition-all duration-300
          ${isDragging 
            ? 'border-brand-blue bg-blue-50' 
            : 'border-brand-light hover:border-brand-gray'
          }
          ${uploading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        onClick={() => !uploading && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept={acceptedTypes.join(',')}
          onChange={handleFileSelect}
          disabled={uploading}
        />

        {/* Ícone de upload */}
        <svg
          className={`mx-auto h-12 w-12 ${isDragging ? 'text-brand-blue' : 'text-brand-light'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 48 48"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M24 14v14m0 0l-5-5m5 5l5-5m-5 14c-7.732 0-14-6.268-14-14s6.268-14 14-14 14 6.268 14 14-6.268 14-14 14z"
          />
        </svg>

        <p className="mt-2 text-sm text-brand-gray">
          {isDragging 
            ? 'Solte o arquivo aqui' 
            : 'Clique ou arraste arquivos para fazer upload'
          }
        </p>
        <p className="text-xs text-brand-light mt-1">
          {acceptedTypes.join(', ')} (máx. {maxSize / 1024 / 1024}MB)
        </p>

        {/* Barra de progresso */}
        {uploadProgress && (
          <div className="mt-4">
            <div className="bg-brand-lighter rounded-full h-2 overflow-hidden">
              <div
                className="bg-brand-blue h-full transition-all duration-300"
                style={{ width: `${uploadProgress.percentage}%` }}
              />
            </div>
            <p className="text-xs text-brand-gray mt-1">
              {uploadProgress.percentage}% enviado
            </p>
          </div>
        )}
      </div>

      {/* Botão para adicionar link */}
      <button
        type="button"
        onClick={handleLinkUpload}
        disabled={uploading}
        className="w-full py-2 px-4 border border-brand-light rounded-professional 
                 text-sm text-brand-gray hover:bg-brand-lighter 
                 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <div className="flex items-center justify-center space-x-2">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
          <span>Adicionar link externo</span>
        </div>
      </button>

      {/* Loading spinner */}
      {uploading && (
        <div className="flex justify-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-blue"></div>
        </div>
      )}
    </div>
  );
};