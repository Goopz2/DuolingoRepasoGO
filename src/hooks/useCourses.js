import { useCallback, useMemo, useState } from 'react';
import { courses as builtIn } from '../data/courses';
import { cachedClassCourses, syncClassCourses } from '../lib/classes';
import { deleteCloudCourse, loadCustomCourses, removeCustomCourse, saveCustomCourse, syncCustomCourses, uploadCustomCourse } from '../lib/customCourses';

// Registro de materias: las de sus salones + las incluidas en la app + las creadas desde PDF.
export function useCourses(userId) {
  const [custom, setCustom] = useState(() => loadCustomCourses(userId));
  const [joined, setJoined] = useState(() => cachedClassCourses(userId));
  const [loadedFor, setLoadedFor] = useState(userId);
  if (loadedFor !== userId) {
    setLoadedFor(userId);
    setCustom(loadCustomCourses(userId));
    setJoined(cachedClassCourses(userId));
  }

  const courses = useMemo(() => Object.fromEntries([...joined, ...Object.values(builtIn), ...custom].map((c) => [c.id, c])), [custom, joined]);
  const courseList = useMemo(() => Object.values(courses), [courses]);

  const addCourse = useCallback((input) => {
    const course = saveCustomCourse(userId, input);
    setCustom(loadCustomCourses(userId));
    uploadCustomCourse(userId, course.id);
    return course;
  }, [userId]);

  const removeCourse = useCallback((id) => {
    removeCustomCourse(userId, id);
    deleteCloudCourse(userId, id);
    setCustom(loadCustomCourses(userId));
  }, [userId]);

  // Trae las materias de la nube y devuelve la lista completa ya actualizada.
  const syncCourses = useCallback(async () => {
    const [classes] = await Promise.all([syncClassCourses(userId), syncCustomCourses(userId)]);
    setJoined(classes);
    const next = loadCustomCourses(userId);
    setCustom(next);
    return [...classes, ...Object.values(builtIn), ...next];
  }, [userId]);

  const refreshClasses = useCallback(async () => {
    const classes = await syncClassCourses(userId);
    setJoined(classes);
    return classes;
  }, [userId]);

  return { syncCourses, refreshClasses, courses, courseList, addCourse, removeCourse };
}
