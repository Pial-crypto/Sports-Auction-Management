// src/lib/file-utils.js
export function getFileExtension(filename) {
  if (!filename) return "";
  const parts = String(filename).split(".");
  return parts.length > 1 ? parts.pop().toLowerCase() : "";
}

export function getFileName(filename) {
  if (!filename) return "";
  return String(filename).split(/[\\/]/).pop();
}

export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "";
  const units = ["B", "KB", "MB", "GB", "TB"];
  let i = 0;
  let size = bytes;
  while (size >= 1024 && i < units.length - 1) { size /= 1024; i += 1; }
  return `${size.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export function isImageFile(filename) {
  return ["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(getFileExtension(filename));
}

export function isDocumentFile(filename) {
  return ["pdf", "doc", "docx", "txt", "md", "rtf"].includes(getFileExtension(filename));
}

export function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename || "download";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
