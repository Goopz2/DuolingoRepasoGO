import { courseData as methodologyData } from './courseData.js';
import { ethicsData } from './ethicsData.js';
import { sysadminData } from './sysadminData.js';
import { ecologyData } from './ecologyData.js';

export const courses = {
  ecology: {
    id: 'ecology',
    name: 'Ecología y Desarrollo Sostenible',
    shortName: 'Ecología',
    eyebrow: 'ECOLOGÍA Y DESARROLLO SOSTENIBLE',
    description: 'Ecosistemas, biodiversidad, contaminación, clima, convenios y ODS.',
    practiceDescription: 'Resuelve situaciones de ecosistemas, CITES, Nagoya, MSF, ODS y ciclo de vida.',
    icon: 'leaf',
    color: '#00cd9c',
    data: ecologyData,
    progressKey: 'repaso-go-progress-ecology-v1'
  },
  sysadmin: {
    id: 'sysadmin',
    name: 'Administración de Sistemas Operativos',
    shortName: 'Sistemas Operativos',
    eyebrow: 'ADMINISTRACIÓN DE SISTEMAS OPERATIVOS',
    description: 'Procesos, monitoreo, prioridades y automatización en Ubuntu Server.',
    practiceDescription: 'Resuelve situaciones de servidor eligiendo ps, top, htop, kill, nice, renice, cron o at.',
    icon: 'terminal',
    color: '#7c4dff',
    data: sysadminData,
    progressKey: 'repaso-go-progress-sysadmin-v1'
  },
  methodology: {
    id: 'methodology',
    name: 'Metodología de la Investigación',
    shortName: 'Metodología',
    eyebrow: 'METODOLOGÍA DE LA INVESTIGACIÓN',
    description: 'Pregunta, hipótesis, variables, APA, diseños y análisis de datos.',
    practiceDescription: 'Identifica variables, alcance, diseño, paradigma, APA y análisis en situaciones tipo examen.',
    icon: 'research',
    color: '#58cc02',
    data: methodologyData,
    progressKey: 'metodologia-go-progress-v3'
  },
  ethics: {
    id: 'ethics',
    name: 'Ética',
    shortName: 'Ética',
    eyebrow: 'ÉTICA',
    description: 'Moral, juicio ético, filósofos, modelos clásicos y resolución de dilemas.',
    practiceDescription: 'Reconoce teorías éticas, analiza objeto, fin y circunstancias, y resuelve dilemas aplicados.',
    icon: 'scales',
    color: '#1cb0f6',
    data: ethicsData,
    progressKey: 'repaso-go-progress-ethics-v1'
  }
};

export const courseList = Object.values(courses);
