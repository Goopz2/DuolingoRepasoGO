import { Suspense, lazy } from 'react';
import { useAuth } from './contexts/AuthContext';
import { cleanExamCode } from './lib/exams';
import './lib/classes'; // guarda el código de ?join= antes de que la persona cree su cuenta
import Login from './components/Login';
import SplashScreen from './components/SplashScreen';

// La portada abre sin descargar los cursos: el resto de la app llega al entrar.
const loadApp = () => import('./MainApp');
const MainApp = lazy(loadApp);
const ExamTake = lazy(() => import('./features/exams/ExamTake'));

// Quien ya tiene la sesión guardada no espera a que se confirme: la app se descarga mientras tanto.
try { if (Object.keys(localStorage).some((k) => /^sb-.+-auth-token$/.test(k))) loadApp().catch(() => {}); } catch { /* sin almacenamiento se carga al entrar */ }

const params = () => { try { return new URLSearchParams(window.location.search); } catch { return new URLSearchParams(); } };

// ?aporte=CODIGO   el alumno responde un aporte (sin cuenta)
export default function App() {
  const aporte = cleanExamCode(params().get('aporte'));
  return <Suspense fallback={<SplashScreen />}>{aporte ? <ExamTake code={aporte} /> : <Gate />}</Suspense>;
}

function Gate() {
  const { user, loading } = useAuth();
  if (loading) return <SplashScreen />;
  // Al primer toque se adelanta la descarga, para que entrar sea inmediato.
  if (!user && !params().has('novedades')) return <div style={{ display: 'contents' }} onPointerDown={loadApp} onFocus={loadApp}><Login /></div>;
  return <MainApp />;
}
