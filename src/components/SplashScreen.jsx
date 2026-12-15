import Mascot from './Mascot';

export default function SplashScreen({ text = 'Cargando' }) {
  return (
    <main className="splash">
      <Mascot clip="toyDance" />
      <span className="brand">repaso go</span>
      <p>{text}</p>
      <span className="dots" aria-hidden="true"><i /><i /><i /></span>
    </main>
  );
}
