import { useEffect, useState, useCallback, type DragEvent } from "react";
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  IconButton,
  List,
  Tooltip,
  Typography,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HourglassTopIcon from "@mui/icons-material/HourglassTop";
import ErrorIcon from "@mui/icons-material/Error";

import { getFiles, uploadFile, deleteFile } from "../../services/fileService";
import type { UploadedFile, FileProcessingStatus } from "../../types/file";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getStatusIcon(status: FileProcessingStatus) {
  switch (status) {
    case "completado":
      return <CheckCircleIcon fontSize="small" sx={{ color: "success.main" }} />;
    case "procesando":
      return <HourglassTopIcon fontSize="small" sx={{ color: "warning.main" }} />;
    case "error":
      return <ErrorIcon fontSize="small" sx={{ color: "error.main" }} />;
  }
}

function getStatusLabel(status: FileProcessingStatus): string {
  switch (status) {
    case "completado":
      return "Completado";
    case "procesando":
      return "Procesando";
    case "error":
      return "Error";
  }
}

// ─── Componente Principal ─────────────────────────────────────────────────────

export default function Archivos() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getFiles();
        setFiles(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar archivos.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const handleDrop = useCallback(async (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length === 0) return;

    setUploading(true);
    try {
      for (const file of droppedFiles) {
        const result = await uploadFile(file);
        setFiles((prev) => [...prev, result.file]);
      }
    } catch {
      setError("Error al subir archivo.");
    } finally {
      setUploading(false);
    }
  }, []);

  const handleDelete = async (fileId: string) => {
    try {
      await deleteFile(fileId);
      setFiles((prev) => prev.filter((f) => f.id !== fileId));
    } catch {
      setError("Error al eliminar archivo.");
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* ─── Zona de Drag & Drop ───────────────────────────────────────── */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Box
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            sx={{
              border: "2px dashed",
              borderColor: dragOver ? "secondary.main" : "divider",
              borderRadius: 2,
              py: { xs: 4, sm: 6 },
              px: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: dragOver ? "rgba(46,125,91,0.04)" : "transparent",
              transition: "all 0.2s ease",
              cursor: "pointer",
            }}
          >
            {uploading ? (
              <CircularProgress />
            ) : (
              <>
                <CloudUploadIcon sx={{ fontSize: { xs: 40, sm: 48 }, color: "text.secondary", mb: 1 }} />
                <Typography variant="body1" color="text.secondary" sx={{ textAlign: "center" }}>
                  Arrastra y suelta tus archivos aquí
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  PDF, Excel, CSV — máximo 10 MB
                </Typography>
              </>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* ─── Lista / Tabla de archivos ─────────────────────────────────── */}
      <Card>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Documentos procesados
          </Typography>

          {files.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Aún no has subido ningún archivo.
            </Typography>
          ) : isMobile ? (
            /* ─── Vista Mobile: Cards ─────────────────────────────────────── */
            <List disablePadding>
              {files.map((file) => (
                <Card key={file.id} variant="outlined" sx={{ mb: 1.5 }}>
                  <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                      <InsertDriveFileIcon color="primary" sx={{ mt: 0.3 }} />
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="subtitle2" noWrap>
                          {file.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {file.formattedSize} • {file.uploadedAt}
                        </Typography>
                        <Box sx={{ mt: 1 }}>
                          <Chip
                            icon={getStatusIcon(file.status)}
                            label={getStatusLabel(file.status)}
                            size="small"
                            variant="outlined"
                          />
                        </Box>
                      </Box>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDelete(file.id)}
                        aria-label={`Eliminar ${file.name}`}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </List>
          ) : (
            /* ─── Vista Desktop: Table ────────────────────────────────────── */
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Archivo</TableCell>
                    <TableCell>Tamaño</TableCell>
                    <TableCell>Fecha</TableCell>
                    <TableCell>Estado</TableCell>
                    <TableCell align="center">Acción</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {files.map((file) => (
                    <TableRow key={file.id}>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <InsertDriveFileIcon fontSize="small" color="primary" />
                          {file.name}
                        </Box>
                      </TableCell>
                      <TableCell>{file.formattedSize}</TableCell>
                      <TableCell>{file.uploadedAt}</TableCell>
                      <TableCell>
                        <Chip
                          icon={getStatusIcon(file.status)}
                          label={getStatusLabel(file.status)}
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Tooltip title="Eliminar archivo">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDelete(file.id)}
                            aria-label={`Eliminar ${file.name}`}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
