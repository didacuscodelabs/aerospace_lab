
import { Level } from './types';

export const G0 = 9.80665; // Standard gravity in m/s^2

export const LEVELS: Level[] = [
  { level: 1, name: "Cadete Espacial", minXp: 0 },
  { level: 2, name: "Técnico de Vuelo", minXp: 501 },
  { level: 3, name: "Ingeniero de Sistemas", minXp: 1501 },
  { level: 4, name: "Ingeniero Senior", minXp: 3001 },
  { level: 5, name: "Comandante de Misión", minXp: 5001 },
  { level: 6, name: "Astronauta Certificado", minXp: 7501 },
];
