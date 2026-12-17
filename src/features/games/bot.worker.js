import { think } from './bot.js';

self.onmessage = ({ data }) => self.postMessage({ id: data.id, move: think(data.fen, data.level) });
