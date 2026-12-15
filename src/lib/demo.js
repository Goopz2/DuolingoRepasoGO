// Modo demo solo para desarrollo: abre la app sin Supabase con ?demo en la URL.
// Nunca se activa en el build de producción.
export const demoMode = import.meta.env.DEV && (() => {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('demo')) sessionStorage.setItem('repaso-go-demo', '1');
    return sessionStorage.getItem('repaso-go-demo') === '1';
  } catch {
    return false;
  }
})();

export const demoUser = {
  id: 'demo-user',
  email: 'demo@repaso.go',
  user_metadata: { display_name: 'Estudiante demo', username: 'demo', avatar_key: 'owl', avatar_bg: '#8ED081' }
};
