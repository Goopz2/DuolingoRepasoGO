// Vercel Function: POST /api/generate-course
// Usa la misma lógica que la función de Netlify (netlify/functions/generate-course.mjs).
import handler from '../netlify/functions/generate-course.mjs';

export const GET = handler; // responde 405
export const POST = handler;
