import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useProgress } from '../hooks/useProgress';
import { WALLET, ensureScopedProgress, freshProgress, readLocalProgress, readOtherXp, scopedProgressKey, today, writeLocalProgress } from '../lib/progressSync';
import { GAME_CAP, GEMS, MAX_FREEZE, QUESTS, RETIRED, REWARDS } from '../features/shop/catalog';
import { levelInfo } from '../lib/level';
import { demoMode } from '../lib/demo';

// Dos contadores distintos: la XP de todas las materias da el nivel y nunca se gasta;
// las gemas se ganan estudiando y se gastan en la tienda.
const WalletContext = createContext(null);
export const useWallet = () => useContext(WalletContext);

const EMPTY_DAY = { xp: 0, right: 0, lessons: 0, games: 0, gameXp: 0, claimed: [] };
function read(seen) {
  const day = seen?.day?.date === today() ? { ...EMPTY_DAY, ...seen.day } : { ...EMPTY_DAY, date: today() };
  return { owned: [], equip: {}, spent: 0, freeze: 0, boostUntil: 0, best: {}, levels: [], ...seen, day };
}

// En la demo se empieza con gemas y algo de nivel para poder probar la tienda.
function seedDemo(userId) {
  const key = scopedProgressKey(WALLET.progressKey, userId);
  try { if (demoMode && localStorage.getItem(key) === null) writeLocalProgress(key, { ...freshProgress(), xp: 520, seen: { gems: 2500 } }); } catch { /* sin almacenamiento */ }
}

export function WalletProvider({ userId, courseList, children }) {
  useState(() => seedDemo(userId));
  const [state, , setState] = useProgress(WALLET.progressKey, userId, WALLET.id);
  const w = read(state.seen);
  const [courseXp, setXp] = useState(null);
  const [, refresh] = useState(0);

  useEffect(() => {
    setXp(Object.fromEntries(courseList.map((c) => [c.id, readLocalProgress(ensureScopedProgress(c.progressKey, userId)).xp])));
  }, [courseList, userId]);
  const setCourseXp = useCallback((id, xp) => setXp((m) => (m?.[id] === xp ? m : { ...m, [id]: xp })), []);

  // Cuando se acaba la XP doble, la pantalla se entera.
  const boosted = w.boostUntil > Date.now();
  useEffect(() => {
    if (!boosted) return undefined;
    const t = setTimeout(() => refresh((n) => n + 1), w.boostUntil - Date.now() + 50);
    return () => clearTimeout(t);
  }, [boosted, w.boostUntil]);

  const [otherXp] = useState(() => readOtherXp(userId));
  const totalXp = Object.values(courseXp || {}).reduce((a, b) => a + (b || 0), 0) + otherXp + state.xp;
  // Antes se compraba con XP: lo que quedaba por gastar se convierte en gemas, una sola vez.
  const legacy = Math.max(0, totalXp - w.spent);
  const gems = w.gems ?? legacy;
  const pending = courseXp !== null && w.gems == null;
  useEffect(() => {
    if (pending) setState((s) => (s.seen.gems == null ? { ...s, seen: { ...s.seen, gems: legacy } } : s));
  }, [pending, legacy, setState]);

  // Lo que ya no se vende se quita y se devuelve su precio.
  const refund = courseXp !== null && !pending && w.owned.some((id) => RETIRED[id]);
  useEffect(() => {
    if (!refund) return;
    setState((s) => {
      const seen = read(s.seen);
      const old = seen.owned.filter((id) => RETIRED[id]);
      if (!old.length) return s;
      const back = old.reduce((n, id) => n + RETIRED[id], 0);
      return { ...s, seen: { ...seen, gems: seen.gems + back, refund: (seen.refund || 0) + back, owned: seen.owned.filter((id) => !RETIRED[id]), equip: Object.fromEntries(Object.entries(seen.equip).filter(([, id]) => !RETIRED[id])) } };
    });
  }, [refund, setState]);

  const { level } = levelInfo(totalXp);

  const value = useMemo(() => {
    const edit = (fn) => setState((s) => {
      const seen = read(s.seen);
      const next = fn(seen, s);
      return next ? { ...s, ...next } : s;
    });
    return {
      ...w, gems, totalXp, boosted, setCourseXp,
      has: (id) => w.owned.includes(id),
      buy(item) {
        if (!item.price || gems < item.price) return false;
        edit((seen) => {
          const left = (seen.gems ?? gems) - item.price;
          if (left < 0) return null;
          if (item.kind === 'freeze') return seen.freeze >= MAX_FREEZE ? null : { seen: { ...seen, gems: left, freeze: seen.freeze + 1 } };
          if (item.kind === 'boost') return { seen: { ...seen, gems: left, boostUntil: Math.max(Date.now(), seen.boostUntil) + item.minutes * 60000 } };
          if (seen.owned.includes(item.id)) return null;
          const equip = item.kind === 'avatar' ? seen.equip : { ...seen.equip, [item.kind]: item.id };
          return { seen: { ...seen, gems: left, owned: [...seen.owned, item.id], equip } };
        });
        return true;
      },
      equipItem(kind, id) { edit((seen) => ({ seen: { ...seen, equip: { ...seen.equip, [kind]: id } } })); },
      spendFreeze(n) { edit((seen) => ({ seen: { ...seen, freeze: Math.max(0, seen.freeze - n) } })); },
      // Suma lo hecho hoy, para las misiones del día
      track(changes) { edit((seen) => ({ seen: { ...seen, day: Object.entries(changes).reduce((d, [k, n]) => ({ ...d, [k]: d[k] + n }), seen.day) } })); },
      claim(quest) {
        edit((seen) => (seen.day.claimed.includes(quest.id) || seen.day[quest.key] < quest.goal ? null : { seen: { ...seen, gems: (seen.gems ?? gems) + quest.prize, day: { ...seen.day, claimed: [...seen.day.claimed, quest.id] } } }));
      },
      addGems(n) { if (n) edit((seen) => ({ seen: { ...seen, gems: (seen.gems ?? gems) + n } })); },
      // Recompensas de nivel: gemas y objetos exclusivos. Cada nivel se reclama una vez.
      claimLevels(list) {
        edit((seen) => {
          const fresh = list.filter((r) => r.level <= level && !seen.levels.includes(r.level));
          if (!fresh.length) return null;
          const items = fresh.map((r) => r.item).filter((x) => x && x.kind !== 'badge' && !seen.owned.includes(x.id)).map((x) => x.id);
          return { seen: { ...seen, gems: (seen.gems ?? gems) + fresh.reduce((n, r) => n + r.gems, 0), owned: [...seen.owned, ...items], levels: [...seen.levels, ...fresh.map((r) => r.level)] } };
        });
      },
      closeRefund() { edit((seen) => ({ seen: { ...seen, refund: 0 } })); },
      saveBest(game, score) { edit((seen) => (score > (seen.best[game] || 0) ? { seen: { ...seen, best: { ...seen.best, [game]: score } } } : null)); },
      level,
      levelsReady: REWARDS.filter((r) => r.level <= level && !w.levels.includes(r.level)).length,
      gameGems: w.day.games < GEMS.gamesPerDay ? GEMS.game : 0,
      gameXpLeft: Math.max(0, GAME_CAP - w.day.gameXp),
      questsReady: QUESTS.filter((q) => w.day[q.key] >= q.goal && !w.day.claimed.includes(q.id)).length
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, gems, totalXp, boosted]);

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}
