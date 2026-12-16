import { useEffect, useRef } from 'react';

// En el celular, el botón o gesto «atrás» cierra la pantalla abierta en vez de salir de la materia.
// Si `onBack` devuelve false, la pantalla sigue abierta (por ejemplo, para pedir confirmación).
// Puede haber varias abiertas una sobre otra: «atrás» cierra solo la de más arriba.
const stack = [];
let ignore = 0; // retrocesos que hace la propia app al cerrar con un botón

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    if (ignore) { ignore -= 1; return; }
    const top = stack.pop();
    if (top && top.current() === false) {
      window.history.pushState({ layer: true }, '');
      stack.push(top);
    }
  });
}

export function useBackClose(open, onBack) {
  const callback = useRef(onBack);
  callback.current = onBack;

  useEffect(() => {
    if (!open) return undefined;
    // El temporizador evita una entrada doble con el montaje repetido de StrictMode.
    let entry = null;
    const timer = setTimeout(() => {
      entry = callback;
      window.history.pushState({ layer: true }, '');
      stack.push(entry);
    });
    return () => {
      clearTimeout(timer);
      const i = entry ? stack.lastIndexOf(entry) : -1;
      if (i < 0) return;
      stack.splice(i, 1);
      if (window.history.state?.layer) { ignore += 1; window.history.back(); }
    };
  }, [open]);
}
