import { useEffect, useMemo, useRef, useState } from 'react';
import { supabase, supabaseConfigured } from '../lib/supabaseClient';
import { schedule } from '../lib/srs';
import { ensureScopedProgress, freshProgress, hasPendingSync, readLocalProgress, rowToState, setPendingSync, stateToRow, today, writeLocalProgress } from '../lib/progressSync';

function dayNumber(dateString) {
  const [y, m, d] = String(dateString || '').split('-').map(Number);
  return y && m && d ? Math.floor(Date.UTC(y, m - 1, d) / 86400000) : null;
}

export function useProgress(storageKey, userId, courseId) {
  const localKey = ensureScopedProgress(storageKey, userId);
  const [state, setState] = useState(() => readLocalProgress(localKey));
  const canSync = supabaseConfigured && !!userId && !!courseId;
  const hydratedRef = useRef(!canSync);
  const latestRef = useRef(state);
  latestRef.current = state;
  const [online, setOnline] = useState(0); // al volver internet se reintenta la subida
  useEffect(() => {
    const retry = () => setOnline((n) => n + 1);
    window.addEventListener('online', retry);
    return () => window.removeEventListener('online', retry);
  }, []);
  // Estados recién leídos (caché o nube): no son cambios del estudiante y no hay que subirlos.
  const loadedRef = useRef(new WeakSet([state]));

  useEffect(() => {
    let cancelled = false;
    hydratedRef.current = !canSync;
    const cached = readLocalProgress(localKey);
    loadedRef.current.add(cached);
    setState(cached);
    if (!canSync) return undefined;

    (async () => {
      try {
        const { data, error } = await supabase
          .from('progress')
          .select('*')
          .eq('user_id', userId)
          .eq('course_id', courseId)
          .maybeSingle();

        if (cancelled) return;

        if (error) {
          console.error('[Supabase] No se pudo cargar tu progreso, se usará el guardado en este dispositivo:', error.message);
        } else if (data && !hasPendingSync(localKey)) {
          const cloud = rowToState(data);
          writeLocalProgress(localKey, cloud);
          loadedRef.current.add(cloud);
          setState(cloud);
        } else {
          const local = readLocalProgress(localKey);
          const { error: upsertError } = await supabase.from('progress').upsert(stateToRow(userId, courseId, local));
          if (!upsertError) setPendingSync(localKey, false);
          if (upsertError) console.error('[Supabase] No se pudo crear tu registro de progreso:', upsertError.message);
        }
      } catch (error) {
        if (!cancelled) console.error('[Supabase] Error de red al cargar el progreso:', error?.message || error);
      } finally {
        if (!cancelled) hydratedRef.current = true;
      }
    })();

    return () => { cancelled = true; };
  }, [canSync, courseId, localKey, userId]);

  useEffect(() => {
    writeLocalProgress(localKey, state);
  }, [state, localKey]);

  useEffect(() => {
    if (!canSync) return undefined;
    if (loadedRef.current.has(state) && !hasPendingSync(localKey)) return undefined;
    setPendingSync(localKey, true);
    if (!hydratedRef.current) return undefined;
    const timer = setTimeout(() => {
      supabase.from('progress').upsert(stateToRow(userId, courseId, state)).then(({ error }) => {
        if (!error && latestRef.current === state) setPendingSync(localKey, false);
        if (error) console.error('[Supabase] No se pudo guardar tu progreso en la nube:', error.message);
      }).catch((error) => {
        console.error('[Supabase] Error de red al guardar el progreso:', error?.message || error);
      });
    }, 800);
    return () => clearTimeout(timer);
  }, [state, canSync, userId, courseId, localKey, online]);

  const api = useMemo(() => ({
    addXp(n) {
      setState((s) => {
        const t = today();
        return { ...s, xp: s.xp + n, todayDate: t, todayXp: s.todayDate === t ? s.todayXp + n : n };
      });
    },
    // saved: un protector de racha cubrió los días que faltaron
    touchStreak(saved = false) {
      setState((s) => {
        const t = today();
        if (s.lastDate === t) return s;
        let streak = 1;
        if (s.lastDate) {
          const current = dayNumber(t);
          const previous = dayNumber(s.lastDate);
          const distance = current != null && previous != null ? current - previous : null;
          streak = distance === 1 || saved ? s.streak + 1 : 1;
        }
        return { ...s, lastDate: t, streak };
      });
    },
    setSound(v) { setState((s) => ({ ...s, sound: v })); },
    markLesson(id) { setState((s) => s.lessonDone.includes(id) ? s : { ...s, lessonDone: [...s.lessonDone, id] }); },
    mastery(id) { return Math.max(0, Math.min(100, state.mastery[id] || 0)); },
    updateMastery(id, ok) {
      setState((s) => {
        const v = Math.max(0, Math.min(100, (s.mastery[id] || 0) + (ok ? 8 : -5)));
        return { ...s, mastery: { ...s.mastery, [id]: v }, seen: { ...s.seen, [id]: (s.seen[id] || 0) + 1 } };
      });
    },
    review(id, ok) { setState((s) => ({ ...s, seen: schedule(s.seen, id, ok) })); },
    // Certificado del curso: viaja con el progreso (seen._cert) y no se pierde si el curso crece después.
    certify(name) { setState((s) => ({ ...s, seen: { ...s.seen, _cert: { d: s.seen._cert?.d || today(), n: name ?? s.seen._cert?.n ?? '' } } })); },
    greet() { setState((s) => (s.seen._hi ? s : { ...s, seen: { ...s.seen, _hi: 1 } })); }, // ya vio la bienvenida del curso
    learnWord(term) { setState((s) => (s.seen._w?.includes(term) ? s : { ...s, seen: { ...s.seen, _w: [...(s.seen._w || []), term] } })); },
    addMistake(id, legacyId) {
      setState((s) => {
        const cleaned = s.mistakes.filter((x) => x !== legacyId);
        return cleaned.includes(id) ? { ...s, mistakes: cleaned } : { ...s, mistakes: [...cleaned, id] };
      });
    },
    clearMistake(...ids) { setState((s) => ({ ...s, mistakes: s.mistakes.filter((x) => !ids.includes(x)) })); },
    addExam(r) { setState((s) => ({ ...s, examHistory: [r, ...s.examHistory].slice(0, 5) })); },
    reset() { setState(freshProgress()); }
  }), [state]);

  return [state, api, setState];
}
