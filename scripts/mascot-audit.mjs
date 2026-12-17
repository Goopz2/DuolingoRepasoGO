// Busca saltos bruscos en las actuaciones: manos, codos, rodillas, pies y cabeza no deben teletransportarse.
// Uso: node scripts/mascot-audit.mjs [actuación ...]
import { Player } from '../src/mascot/engine.js';
import { toWorld } from '../src/mascot/rig.js';
import { CLIPS } from '../src/mascot/clips.js';

const FPS = 60;
const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(CLIPS);
let bad = 0;
for (const name of names) {
  const clip = CLIPS[name];
  const player = new Player(name);
  let before = null;
  const worst = {};
  const frames = Math.round(clip.dur * FPS * (clip.loop === false ? 1 : 2));
  for (let i = 0; i < frames; i += 1) {
    player.advance(1 / FPS);
    const now = {};
    for (const [id, sk] of [['p', player.skeleton.punch], ['t', player.skeleton.toy]]) {
      if ((clip.cast || 'both') !== 'both' && (clip.cast === 'toy') !== (id === 't')) continue;
      for (const [part, q] of [['cabeza', sk.head], ['manoI', sk.armL.end], ['manoD', sk.armR.end], ['codoI', sk.armL.mid], ['codoD', sk.armR.mid], ['rodillaI', sk.legL.mid], ['rodillaD', sk.legR.mid]]) {
        const w = toWorld(sk.root, q[0], q[1]);
        if (!w.every(Number.isFinite)) throw new Error(`${name}: posición inválida en ${id}.${part}`);
        now[`${id === 'p' ? 'Punch' : 'peluche'} ${part}`] = w;
      }
    }
    if (before) for (const k of Object.keys(now)) { const d = Math.hypot(now[k][0] - before[k][0], now[k][1] - before[k][1]); if (d > (worst[k]?.[0] || 0)) worst[k] = [d, player.t]; }
    before = now;
  }
  const jumps = Object.entries(worst).filter(([, [d]]) => d > 26).map(([k, [d, t]]) => `${k} ${d.toFixed(0)} px en ${t.toFixed(2)} s`);
  if (jumps.length) { bad += 1; console.log(`${name}: ${jumps.join(' · ')}`); }
}
console.log(bad ? `${bad} de ${names.length} con movimientos muy rápidos` : `${names.length} actuaciones sin saltos`);
