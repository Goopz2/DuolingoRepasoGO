import { useEffect, useRef } from 'react';

// En el celular, el botón o gesto «atrás» cierra la pantalla abierta en vez de salir de la materia.
// Si `onBack` devuelve false, la pantalla sigue abierta (por ejemplo, para pedir confirmación).
export function useBackClose(open, onBack) {
  const callback = useRef(onBack);
  callback.current = onBack;
  const pushed = useRef(false);

  useEffect(() => {
    if (open && !pushed.current) {
      window.history.pushState({ layer: true }, '');
      pushed.current = true;
    } else if (!open && pushed.current) {
      pushed.current = false;
      if (window.history.state?.layer) window.history.back();
    }
  }, [open]);

  useEffect(() => {
    const onPop = () => {
      if (!pushed.current) return;
      pushed.current = false;
      if (callback.current() === false) {
        window.history.pushState({ layer: true }, '');
        pushed.current = true;
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
}
