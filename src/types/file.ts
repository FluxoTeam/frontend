// ─── Interfaces del módulo de archivos ────────────────────────────────────────

export type FileProcessingStatus = "procesando" | "completado" | "error";

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  formattedSize: string;
  uploadedAt: string;
  status: FileProcessingStatus;
}

export interface UploadFileResponse {
  success: boolean;
  file: UploadedFile;
}

export interface DeleteFileResponse {
  success: boolean;
  message: string;
}
