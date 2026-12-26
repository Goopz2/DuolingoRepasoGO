// La app no guarda archivos en Supabase. Esto reemplaza a @supabase/storage-js (ver vite.config.js) para no descargarlo.
// Si algún día se usa supabase.storage, hay que quitar el alias.
export class StorageApiError extends Error {}
export class StorageClient {
  from() { throw new Error('El almacenamiento de Supabase está desactivado en vite.config.js.'); }
}
