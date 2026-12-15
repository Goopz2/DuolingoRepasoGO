import waveArt from '../assets/illustrations/meto-wave.svg';

export default function SplashScreen({ text = 'Cargando' }) {
  return (
    <main className="splash">
      <img src={waveArt} alt="" />
      <span className="brand">repaso go</span>
      <p>{text}</p>
      <span className="dots" aria-hidden="true"><i /><i /><i /></span>
    </main>
  );
}
