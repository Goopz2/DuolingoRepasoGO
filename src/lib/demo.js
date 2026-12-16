// Demo pública: abre la app sin cuenta y sin tocar la base de datos.
//   ?demo=alumno    ruta de estudio
//   ?demo=profesor  panel del profesor con un salón de ejemplo
// Vive solo en esta pestaña (sessionStorage). Los datos son inventados.
const KEY = 'repaso-go-demo';

export const demoRole = (() => {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('demo')) {
      sessionStorage.setItem(KEY, url.searchParams.get('demo') === 'profesor' ? 'profesor' : 'alumno');
      url.searchParams.delete('demo');
      // El panel va en la dirección para que «atrás» vuelva a él.
      if (sessionStorage.getItem(KEY) === 'profesor' && !url.searchParams.has('panel') && !url.searchParams.has('course')) url.searchParams.set('panel', '');
      window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
    }
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
})();
export const demoMode = Boolean(demoRole);

export function leaveDemo() {
  sessionStorage.removeItem(KEY);
  window.location.assign('/');
}

export const demoUser = {
  id: 'demo-user',
  email: 'demo@repaso.go',
  user_metadata: demoRole === 'profesor'
    ? { display_name: 'Prof. Andrea Vega', username: 'andrea.vega', avatar_key: 'owl', avatar_bg: '#F5C04A' }
    : { display_name: 'Estudiante demo', username: 'demo', avatar_key: 'owl', avatar_bg: '#8ED081' }
};
