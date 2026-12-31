export interface ApkDownload {
  project: string;
  version: string;
  releaseDate: string;
  size: string;
  minAndroid: string;
  sha256: string;
  fileName: string;
}

// Agrega aquí únicamente APKs firmados con llave de release y guardados en public/descargas/
export const apkDownloads: ApkDownload[] = [];
