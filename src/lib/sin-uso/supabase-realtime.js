// La app no usa los canales en vivo de Supabase. Esto reemplaza a @supabase/realtime-js (ver vite.config.js) para no descargarlo.
// Si algún día se usa supabase.channel(), hay que quitar el alias.
const off = () => { throw new Error('Los canales en vivo de Supabase están desactivados en vite.config.js.'); };
export class RealtimeClient {
  async setAuth() { /* sin conexión en vivo no hay nada que actualizar */ }
  getChannels() { return []; }
  channel() { return off(); }
  removeChannel() { return off(); }
  removeAllChannels() { return Promise.resolve([]); }
}
