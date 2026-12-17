import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useProgress } from '../hooks/useProgress';
import { WALLET, ensureScopedProgress, freshProgress, readLocalProgress, readOtherXp, scopedProgressKey, today, writeLocalProgress } from '../lib/progressSync';
import { GAME_CAP, MAX_FREEZE, QUESTS } from '../features/shop/catalog';
import { demoMode } from '../lib/demo';

// La tienda gasta la experiencia ganada en todas las materias. Comprar nunca baja el nivel:
// se guarda aparte cuánto se ha gastado.
const WalletContext = createContext(null);
export const useWallet = () => useContext(WalletContext);

const EMPTY_DAY = { xp: 0, right: 0, lessons: 0, games: 0, gameXp: 0, claimed: [] };
function read(seen) {
  const day = seen?.day?.date === today() ? { ...EMPTY_DAY, ...seen.day } : { ...EMPTY_DAY, date: today() };
  return { owned: [], equip: {}, spent: 0, freeze: 0, boostUntil: 0, best: {}, ...seen, day };
}

// En la demo se empieza con XP para poder probar la tienda.
function seedDemo(userId) {
  const key = scopedProgressKey(WALLET.progressKey, userId);
  try { if (demoMode && localStorage.getItem(key) === null) writeLocalProgress(key, { ...freshProgress(), xp: 900 }); } catch { /* sin almacenamiento */ }
}

export function WalletProvider({ userId, courseList, children }) {
  useState(() => seedDemo(userId));
  const [state, , setState] = useProgress(WALLET.progressKey, userId, WALLET.id);
  const w = read(state.seen);
  const [courseXp, setXp] = useState({});
  const [, refresh] = useState(0);

  useEffect(() => {
    setXp(Object.fromEntries(courseList.map((c) => [c.id, readLocalProgress(ensureScopedProgress(c.progressKey, userId)).xp])));
  }, [courseList, userId]);
  const setCourseXp = useCallback((id, xp) => setXp((m) => (m[id] === xp ? m : { ...m, [id]: xp })), []);

  // Cuando se acaba la XP doble, la pantalla se entera.
  const boosted = w.boostUntil > Date.now();
  useEffect(() => {
    if (!boosted) return undefined;
    const t = setTimeout(() => refresh((n) => n + 1), w.boostUntil - Date.now() + 50);
    return () => clearTimeout(t);
  }, [boosted, w.boostUntil]);

  const [otherXp] = useState(() => readOtherXp(userId));
  const earned = Object.values(courseXp).reduce((a, b) => a + (b || 0), 0) + otherXp + state.xp;
  const balance = Math.max(0, earned - w.spent);

  const value = useMemo(() => {
    const edit = (fn) => setState((s) => {
      const seen = read(s.seen);
      const next = fn(seen, s);
      return next ? { ...s, ...next } : s;
    });
    return {
      ...w, balance, boosted, setCourseXp,
      has: (id) => w.owned.includes(id),
      buy(item) {
        if (balance < item.price) return false;
        edit((seen) => {
          const spent = seen.spent + item.price;
          if (item.kind === 'freeze') return seen.freeze >= MAX_FREEZE ? null : { seen: { ...seen, spent, freeze: seen.freeze + 1 } };
          if (item.kind === 'boost') return { seen: { ...seen, spent, boostUntil: Math.max(Date.now(), seen.boostUntil) + item.minutes * 60000 } };
          if (seen.owned.includes(item.id)) return null;
          const equip = item.kind === 'avatar' ? seen.equip : { ...seen.equip, [item.kind]: item.id };
          return { seen: { ...seen, spent, owned: [...seen.owned, item.id], equip } };
        });
        return true;
      },
      equipItem(kind, id) { edit((seen) => ({ seen: { ...seen, equip: { ...seen.equip, [kind]: id } } })); },
      spendFreeze(n) { edit((seen) => ({ seen: { ...seen, freeze: Math.max(0, seen.freeze - n) } })); },
      // Suma lo hecho hoy, para las misiones del día
      track(changes) { edit((seen) => ({ seen: { ...seen, day: Object.entries(changes).reduce((d, [k, n]) => ({ ...d, [k]: d[k] + n }), seen.day) } })); },
      claim(quest) {
        edit((seen, s) => (seen.day.claimed.includes(quest.id) || seen.day[quest.key] < quest.goal ? null : { xp: s.xp + quest.prize, seen: { ...seen, day: { ...seen.day, claimed: [...seen.day.claimed, quest.id] } } }));
      },
      saveBest(game, score) { edit((seen) => (score > (seen.best[game] || 0) ? { seen: { ...seen, best: { ...seen.best, [game]: score } } } : null)); },
      gameXpLeft: Math.max(0, GAME_CAP - w.day.gameXp),
      questsReady: QUESTS.filter((q) => w.day[q.key] >= q.goal && !w.day.claimed.includes(q.id)).length
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, balance, boosted]);

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}
