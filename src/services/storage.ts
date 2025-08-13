// src/services/storage.ts
/**
 * Serviço de Storage usando Supabase
 * Gerencia upload, download e manipulação de arquivos
 * ATUALIZADO: Removido Google Drive - Apenas Supabase Storage
 */

import { supabase } from '../lib/supabase';

/**
 * Tipos de arquivo suportados
 */
export const SUPPORTED_FILE_TYPES = {
  documents: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  spreadsheets: ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'text/csv'],
  images: ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
} as const;

/**
 * Configurações de upload
 */
const UPLOAD_CONFIG = {
  maxFileSize: 10 * 1024 * 1024, // 10MB
  maxImageSize: 5 * 1024 * 1024, // 5MB
  allowedExtensions: ['.pdf', '.doc', '.docx', '.xlsx', '.xls', '.csv', '.jpg', '.jpeg', '.png'],
  buckets: {
    projectFiles: 'project-files',
    systemAssets: 'system-assets'
  }
} as const;

/**
 * Interface para progresso de upload
 */
export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

/**
 * Classe de serviço para operações de storage
 */
export class StorageService {
  /**
   * Valida o arquivo antes do upload
   * @param file - Arquivo para validar
   * @param isImage - Se é uma imagem
   * @returns true se válido, throw error se inválido
   */
  private validateFile(file: File, isImage: boolean = false): boolean {
    // Validar tamanho
    const maxSize = isImage ? UPLOAD_CONFIG.maxImageSize : UPLOAD_CONFIG.maxFileSize;
    if (file.size > maxSize) {
      throw new Error(`Arquivo muito grande. Máximo: ${maxSize / 1024 / 1024}MB`);
    }

    // Validar extensão
    const fileName = file.name.toLowerCase();
    const hasValidExtension = UPLOAD_CONFIG.allowedExtensions.some(ext => 
      fileName.endsWith(ext)
    );

    if (!hasValidExtension) {
      throw new Error('Tipo de arquivo não suportado');
    }

    return true;
  }

  /**
   * Gera um nome único para o arquivo
   * @param originalName - Nome original do arquivo
   * @param prefix - Prefixo opcional
   * @returns Nome único do arquivo
   */
  private generateUniqueFileName(originalName: string, prefix?: string): string {
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substring(2, 8);
    const extension = originalName.split('.').pop();
    const nameWithoutExt = originalName.split('.').slice(0, -1).join('.');
    const sanitizedName = nameWithoutExt.replace(/[^a-zA-Z0-9-_]/g, '_');
    
    return prefix 
      ? `${prefix}/${timestamp}_${randomStr}_${sanitizedName}.${extension}`
      : `${timestamp}_${randomStr}_${sanitizedName}.${extension}`;
  }

  /**
   * Faz upload de arquivo para o Supabase Storage
   * @param file - Arquivo para upload
   * @param bucket - Nome do bucket
   * @param path - Caminho opcional dentro do bucket
   * @param onProgress - Callback de progresso
   * @returns Dados do arquivo uploaded
   */
  async uploadFile(
    file: File,
    bucket: string = UPLOAD_CONFIG.buckets.projectFiles,
    path?: string,
    onProgress?: (progress: UploadProgress) => void
  ): Promise<{ path: string; url: string }> {
    try {
      // Validar arquivo
      const isImage = file.type.startsWith('image/');
      this.validateFile(file, isImage);

      // Gerar nome único
      const fileName = this.generateUniqueFileName(file.name, path);

      // Simular progresso (Supabase não oferece progresso nativo)
      if (onProgress) {
        onProgress({ loaded: 0, total: file.size, percentage: 0 });
      }

      // Upload para Supabase
      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (error) throw error;

      // Simular progresso completo
      if (onProgress) {
        onProgress({ loaded: file.size, total: file.size, percentage: 100 });
      }

      // Gerar URL pública ou assinada
      const url = isImage 
        ? this.getPublicUrl(bucket, data.path)
        : await this.getSignedUrl(bucket, data.path);

      return {
        path: data.path,
        url
      };
    } catch (error: any) {
      console.error('Erro no upload:', error);
      throw new Error(`Erro ao fazer upload: ${error.message}`);
    }
  }

  /**
   * Gera URL pública para arquivos
   * @param bucket - Nome do bucket
   * @param path - Caminho do arquivo
   * @returns URL pública
   */
  getPublicUrl(bucket: string, path: string): string {
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(path);
    
    return data.publicUrl;
  }

  /**
   * Gera URL assinada para download privado
   * @param bucket - Nome do bucket
   * @param path - Caminho do arquivo
   * @param expiresIn - Tempo de expiração em segundos (padrão: 1 hora)
   * @returns URL assinada
   */
  async getSignedUrl(
    bucket: string, 
    path: string, 
    expiresIn: number = 3600
  ): Promise<string> {
    const { data, error } = await supabase.storage
      .from(bucket)
      .createSignedUrl(path, expiresIn);

    if (error) throw error;
    return data.signedUrl;
  }

  /**
   * Deleta arquivo do storage
   * @param bucket - Nome do bucket
   * @param path - Caminho do arquivo
   */
  async deleteFile(bucket: string, path: string): Promise<void> {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path]);

    if (error) throw error;
  }

  /**
   * Lista arquivos em um diretório
   * @param bucket - Nome do bucket
   * @param path - Caminho do diretório
   * @returns Lista de arquivos
   */
  async listFiles(bucket: string, path: string = '') {
    const { data, error } = await supabase.storage
      .from(bucket)
      .list(path, {
        limit: 100,
        offset: 0
      });

    if (error) throw error;
    return data;
  }

  /**
   * Move ou renomeia arquivo
   * @param bucket - Nome do bucket
   * @param fromPath - Caminho original
   * @param toPath - Novo caminho
   */
  async moveFile(bucket: string, fromPath: string, toPath: string): Promise<void> {
    const { error } = await supabase.storage
      .from(bucket)
      .move(fromPath, toPath);

    if (error) throw error;
  }

  /**
   * Faz download de arquivo
   * @param bucket - Nome do bucket
   * @param path - Caminho do arquivo
   * @returns Blob do arquivo
   */
  async downloadFile(bucket: string, path: string): Promise<Blob> {
    const { data, error } = await supabase.storage
      .from(bucket)
      .download(path);

    if (error) throw error;
    return data;
  }

  /**
   * Verifica se arquivo existe
   * @param bucket - Nome do bucket
   * @param path - Caminho do arquivo
   * @returns true se existe
   */
  async fileExists(bucket: string, path: string): Promise<boolean> {
    try {
      const { data } = await supabase.storage
        .from(bucket)
        .list(path.split('/').slice(0, -1).join('/'), {
          limit: 1,
          search: path.split('/').pop()
        });
      
      return data ? data.length > 0 : false;
    } catch {
      return false;
    }
  }

  /**
   * Obtém metadados do arquivo
   * @param bucket - Nome do bucket
   * @param path - Caminho do arquivo
   * @returns Metadados do arquivo
   */
  async getFileMetadata(bucket: string, path: string) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .list(path.split('/').slice(0, -1).join('/'), {
        limit: 1,
        search: path.split('/').pop()
      });

    if (error) throw error;
    return data?.[0] || null;
  }
}

// Instância única do serviço
export const storageService = new StorageService();

/**
 * Função helper para upload de arquivo do projeto
 * @param file - Arquivo para upload
 * @param projetoTimelineId - ID da timeline do projeto
 * @param onProgress - Callback de progresso
 * @returns Dados do arquivo uploaded
 */
export async function uploadProjectFile(
  file: File,
  projetoTimelineId: string,
  onProgress?: (progress: UploadProgress) => void
): Promise<{ path: string; url: string }> {
  const path = `projetos/${projetoTimelineId}`;
  return storageService.uploadFile(
    file,
    UPLOAD_CONFIG.buckets.projectFiles,
    path,
    onProgress
  );
}

/**
 * Função helper para upload de assets do sistema (logo, favicon)
 * @param file - Arquivo para upload
 * @param type - Tipo de asset ('logo' ou 'favicon')
 * @param onProgress - Callback de progresso
 * @returns Dados do arquivo uploaded
 */
export async function uploadSystemAsset(
  file: File,
  type: 'logo' | 'favicon',
  onProgress?: (progress: UploadProgress) => void
): Promise<{ path: string; url: string }> {
  return storageService.uploadFile(
    file,
    UPLOAD_CONFIG.buckets.systemAssets,
    type,
    onProgress
  );
}