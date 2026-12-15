import { courseData } from '../src/data/courseData.js';
import { ethicsData } from '../src/data/ethicsData.js';
import { sysadminData } from '../src/data/sysadminData.js';
import { ecologyData } from '../src/data/ecologyData.js';
import { allItems } from '../src/utils/questions.js';
import { countLessons, validateCourseData } from '../src/lib/courseSchema.js';

function validate(name, data) {
  const errors = validateCourseData(data);
  if (errors.length) {
    console.error(`\n${name}: ${errors.length} error(es)`);
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
  } else {
    console.log(`${name}: OK · ${data.modules.length} módulos · ${countLessons(data)} lecciones · ${allItems(data).length} retos`);
  }
}

validate('Metodología', courseData);
validate('Ética', ethicsData);
validate('Sistemas Operativos', sysadminData);
validate('Ecología', ecologyData);
