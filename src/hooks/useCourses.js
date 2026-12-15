import { useCallback, useMemo, useState } from 'react';
import { courses as builtIn } from '../data/courses';
import { loadCustomCourses, removeCustomCourse, saveCustomCourse } from '../lib/customCourses';

// Registro de materias: las incluidas en la app + las creadas desde PDF por el usuario.
export function useCourses(userId) {
  const [custom, setCustom] = useState(() => loadCustomCourses(userId));
  const [loadedFor, setLoadedFor] = useState(userId);
  if (loadedFor !== userId) {
    setLoadedFor(userId);
    setCustom(loadCustomCourses(userId));
  }

  const courses = useMemo(() => ({ ...builtIn, ...Object.fromEntries(custom.map((c) => [c.id, c])) }), [custom]);
  const courseList = useMemo(() => Object.values(courses), [courses]);

  const addCourse = useCallback((input) => {
    const course = saveCustomCourse(userId, input);
    setCustom(loadCustomCourses(userId));
    return course;
  }, [userId]);

  const removeCourse = useCallback((id) => {
    removeCustomCourse(userId, id);
    setCustom(loadCustomCourses(userId));
  }, [userId]);

  return { courses, courseList, addCourse, removeCourse };
}
