import { useState } from 'react';
import Mascot from './Mascot';
import { deal } from '../mascot/cast';

export default function SplashScreen({ text = 'Cargando' }) {
  const [clip] = useState(() => deal('splash'));
  return (
    <main className="splash">
      <Mascot clip={clip} />
      <span className="brand">repaso go</span>
      <p>{text}</p>
      <span className="dots" aria-hidden="true"><i /><i /><i /></span>
    </main>
  );
}
