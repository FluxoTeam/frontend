import type { UploadedFile, UploadFileResponse, DeleteFileResponse } from "../types/file";

// ─── Configuración base ──────────────────────────────────────────────────────
// const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

/** Utilidad para simular latencia de red */
function delay<T>(data: T, ms = 1000): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

// ─── Datos mockeados ──────────────────────────────────────────────────────────

const MOCK_FILES: UploadedFile[] = [
  {
    id: "file-001",
    name: "Estado_Cuenta_Julio_2026.pdf",
    size: 245000,
    formattedSize: "245 KB",
    uploadedAt: "2026-08-01",
    status: "completado",
  },
  {
    id: "file-002",
    name: "Facturas_Proveedores_Q2.xlsx",
    size: 512000,
    formattedSize: "512 KB",
    uploadedAt: "2026-08-03",
    status: "completado",
  },
  {
    id: "file-003",
    name: "Nomina_Agosto.csv",
    size: 89000,
    formattedSize: "89 KB",
    uploadedAt: "2026-08-06",
    status: "procesando",
  },
];

// ─── Servicio de Archivos ─────────────────────────────────────────────────────

/**
 * Obtiene la lista de archivos subidos.
 * TODO: Reemplazar por fetch(`${API_BASE}/files`)
 */
export async function getFiles(): Promise<UploadedFile[]> {
  return delay<UploadedFile[]>(MOCK_FILES);
}

/**
 * Sube un archivo al servidor.
 * TODO: Reemplazar por fetch(`${API_BASE}/files/upload`, { method: "POST", body: formData })
 */
export async function uploadFile(file: File): Promise<UploadFileResponse> {
  const newFile: UploadedFile = {
    id: `file-${Date.now()}`,
    name: file.name,
    size: file.size,
    formattedSize: file.size > 1_000_000 ? `${(file.size / 1_000_000).toFixed(1)} MB` : `${Math.round(file.size / 1000)} KB`,
    uploadedAt: new Date().toISOString().split("T")[0],
    status: "procesando",
  };

  return delay<UploadFileResponse>({ success: true, file: newFile }, 1500);
}

/**
 * Elimina un archivo por su ID.
 * TODO: Reemplazar por fetch(`${API_BASE}/files/${fileId}`, { method: "DELETE" })
 */
export async function deleteFile(fileId: string): Promise<DeleteFileResponse> {
  return delay<DeleteFileResponse>({
    success: true,
    message: `Archivo ${fileId} eliminado correctamente.`,
  });
}
