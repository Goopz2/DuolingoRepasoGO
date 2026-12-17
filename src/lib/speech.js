// Voz del propio dispositivo: gratis y sin enviar nada a ningún servidor.
export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;
export function speak(text, lang = 'en-US', rate = 0.92) {
  if (!canSpeak()) return;
  const s = window.speechSynthesis;
  s.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = rate;
  const voices = s.getVoices();
  u.voice = voices.find((v) => v.lang === lang && /natural|google|samantha/i.test(v.name)) || voices.find((v) => v.lang === lang) || voices.find((v) => v.lang.startsWith(lang.slice(0, 2))) || null;
  s.speak(u);
}
