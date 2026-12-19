import Icon from './Icon';
import python from '../assets/langs/python.svg';
import javascript from '../assets/langs/javascript.svg';
import html from '../assets/langs/html.svg';
import css from '../assets/langs/css.svg';
import sqlite from '../assets/langs/sqlite.svg';

// Logos oficiales de cada lenguaje (Devicon, licencia MIT).
const LOGOS = { python, javascript, html, css, sqlite };

// El ícono de un curso: su logo real si lo tiene, o el símbolo de siempre.
export function CourseIcon({ course, size = 24 }) {
  if (!course.logo) return <Icon name={course.icon} size={size} />;
  return <span className={`lang-logos n${course.logo.length}`} style={{ '--s': `${size}px` }}>
    {course.logo.map((l) => <img key={l} src={LOGOS[l]} alt="" />)}
  </span>;
}

// La baldosa de color con el ícono. Con logo, la baldosa es blanca para que el logo se vea con sus colores.
export default function CourseFlag({ course, size = 24, className = '', style }) {
  return <span className={`course-flag ${course.logo ? 'is-logo' : ''} ${className}`} style={{ '--course': course.color, ...style }}>
    <CourseIcon course={course} size={size} />
  </span>;
}
