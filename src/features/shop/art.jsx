// Banners: paisajes pintados con scripts/banners.py. Encima solo se mueven capas livianas (styles/banners.css).
const SCENES = import.meta.glob('../../assets/banners/*.webp', { eager: true, import: 'default' });
const FX = { forest: 'rise', ocean: 'rise', sunset: 'twinkle', space: 'twinkle', city: 'twinkle', synth: 'twinkle', dojo: 'petals', aurora: 'glow', dawn: 'rise', constel: 'twinkle', legendary: 'rise' };
export const Banner = ({ id }) => {
  const src = SCENES[`../../assets/banners/${id}.webp`];
  return src ? <span className={`banner banner-${id}`} aria-hidden="true">
    <img src={src} alt="" loading="lazy" decoding="async" draggable="false" />
    <i className={`fx fx-${FX[id]}`} /><i className={`fx fx-${FX[id]} is-two`} />
  </span> : null;
};
