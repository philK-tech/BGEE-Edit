/**
 * Browser-Helfer für Safari (Desktop und iOS). Nur DOM-APIs, die dort seit Jahren verfügbar sind.
 */

/** Blob.arrayBuffer() gibt es in Safari ab 14; FileReader dient als Rückfall für ältere Versionen. */
export function readFileAsArrayBuffer(file: Blob): Promise<ArrayBuffer> {
  if (typeof file.arrayBuffer === 'function') return file.arrayBuffer();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(reader.error ?? new Error('FileReader-Fehler'));
    reader.readAsArrayBuffer(file);
  });
}

