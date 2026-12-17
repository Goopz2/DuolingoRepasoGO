// Cálculos del panel del profesor, separados de la pantalla para poder probarlos.
import { answerText as fullAnswer } from './answers.js';
import { allItems, questionId } from '../utils/questions.js';

const DAY = 86_400_000;
export const pct = (good, total) => (total ? Math.round((good / total) * 100) : null);

export const STATUS = {
  support: { label: 'Necesita apoyo', tone: 'bad' },
  idle: { label: 'Inactivo', tone: 'warn' },
  ok: { label: 'Al día', tone: 'good' },
  new: { label: 'Sin empezar', tone: 'mute' }
};
// Con menos de 10 respuestas el porcentaje todavía no dice nada del alumno.
export function studentStatus(s, now = Date.now()) {
  if (!s.answers) return 'new';
  if (s.answers >= 10 && s.correct / s.answers < 0.6) return 'support';
  if (now - new Date(s.lastAt).getTime() > 7 * DAY) return 'idle';
  return 'ok';
}

export function summarize(report, data, now = Date.now()) {
  const students = report.students.map((s) => ({ ...s, accuracy: pct(s.correct, s.answers), status: studentStatus(s, now) }));
  const answers = students.reduce((n, s) => n + s.answers, 0);
  const correct = students.reduce((n, s) => n + s.correct, 0);
  const byModule = new Map(report.modules.map((m) => [m.id, m]));
  const modules = data.modules.map((m) => {
    const r = byModule.get(m.id) || { answers: 0, correct: 0 };
    return { id: m.id, title: m.title, answers: r.answers, accuracy: pct(r.correct, r.answers) };
  });
  const items = new Map(allItems(data).map((item) => [questionId(data, item), item]));
  const questions = report.questions
    .filter((q) => q.answers >= 3 && items.has(q.id) && q.correct < q.answers)
    .map((q) => ({ ...q, item: items.get(q.id), failed: 100 - pct(q.correct, q.answers) }))
    .sort((a, b) => b.failed - a.failed || b.answers - a.answers);
  return {
    students, modules, questions, answers,
    accuracy: pct(correct, answers),
    activeWeek: students.filter((s) => s.lastAt && now - new Date(s.lastAt).getTime() <= 7 * DAY).length,
    weakest: modules.filter((m) => m.answers >= 5).sort((a, b) => a.accuracy - b.accuracy)
  };
}

// En el panel los textos van sin formato: se quitan las marcas de negrita, código y matemáticas.
const plain = (text) => String(text ?? '').replace(/frac\(([^()]*)\)\(([^()]*)\)/g, '$1/$2').replace(/\*\*(\S[^*]*\S|\S)\*\*/g, '$1').replace(/[`$]/g, '');
export const answerText = (item) => (item.type === 'code' ? fullAnswer(item) : plain(fullAnswer(item)));
export const questionText = (item) => (item.type === 'gen' ? 'Ejercicio con números distintos cada vez' : plain(`${item.scenario ? `${item.scenario} ` : ''}${item.q || item.listen || ''}`));

// Excel en español separa con punto y coma. El apóstrofo evita que un nombre como «=A1» se ejecute como fórmula.
export function studentsCsv(students, totalLessons) {
  const cell = (v) => {
    const text = String(v ?? '');
    return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
  };
  const rows = [['Alumno', 'Estado', 'Lecciones', 'Total de lecciones', 'Respuestas', '% de aciertos', 'Última actividad']];
  for (const s of students) rows.push([s.name, STATUS[s.status].label, s.lessons, totalLessons, s.answers, s.accuracy ?? '', s.lastAt ? new Date(s.lastAt).toLocaleDateString('es') : '']);
  return `﻿${rows.map((r) => r.map(cell).join(';')).join('\r\n')}`;
}
