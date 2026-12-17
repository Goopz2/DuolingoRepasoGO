import { Component } from 'react';

// Si algo falla al dibujar, se ofrece volver en lugar de dejar la pantalla en blanco.
export default class ErrorScreen extends Component {
  state = { failed: false };

  static getDerivedStateFromError() { return { failed: true }; }

  componentDidCatch(error) { console.error('[Repaso GO]', error); }

  render() {
    if (!this.state.failed) return this.props.children;
    return <div className="empty-state" role="alert">
      <h2>Algo falló en esta pantalla</h2>
      <p>Tu progreso está guardado. Vuelve a tus materias y continúa desde ahí.</p>
      <button type="button" className="btn" onClick={() => window.location.assign('/')}>Volver a mis materias</button>
    </div>;
  }
}
