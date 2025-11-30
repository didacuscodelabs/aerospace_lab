
import { Achievement } from '../types';

export const ACHIEVEMENTS: Achievement[] = [
    {
        id: 'ach_delta_v_master',
        name: 'Delta-V Master',
        description: 'Calcula 5 maniobras orbitales con éxito.',
        icon: '🏅'
    },
    {
        id: 'ach_rocket_scientist',
        name: 'Rocket Scientist',
        description: 'Diseña un sistema de propulsión con un ∆v > 9000 m/s.',
        icon: '🚀'
    },
    {
        id: 'ach_structural_engineer',
        name: 'Structural Engineer',
        description: 'Completa el módulo de Estructuras y Materiales.',
        icon: '🏗️'
    },
    {
        id: 'ach_orbital_mechanic',
        name: 'Orbital Mechanic',
        description: 'Completa el módulo de Mecánica Orbital Avanzada.',
        icon: '🪐'
    },
    {
        id: 'ach_propulsion_expert',
        name: 'Propulsion Expert',
        description: 'Completa el módulo de Propulsión Química.',
        icon: '🔥'
    }
];
