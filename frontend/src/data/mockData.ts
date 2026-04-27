import type { Election, Candidate, Apprentice, ElectionResults } from '../types';

// ============================================================
// Mock Elections
// ============================================================
export const mockElections: Election[] = [
  {
    id: '1',
    name: 'Elección Delegados Curriculares',
    startDate: '2024-07-01',
    endDate: '2024-07-16',
    shift: 'Nocturna',
    status: 'active',
    center: 'Centro de Servicios Empresariales',
  },
  {
    id: '2',
    name: 'Representante Bienestar al Aprendiz',
    startDate: '2024-06-01',
    endDate: '2024-06-08',
    shift: 'Diurna',
    status: 'active',
    center: 'Centro de Servicios Empresariales',
  },
  {
    id: '3',
    name: 'Representante de Aprendices 2024',
    startDate: '2024-07-20',
    endDate: '2024-07-22',
    shift: 'Diurna',
    status: 'active',
    center: 'Centro de Servicios Empresariales',
  },
];

// ============================================================
// Mock Candidates
// ============================================================
export const mockCandidates: Candidate[] = [
  {
    id: '1',
    name: 'Sofía Ramírez',
    photo: 'https://ui-avatars.com/api/?name=Sofia+Ramirez&background=e0d4f5&color=512DA8&size=80&rounded=true&bold=true',
    program: 'Tecnología en Desarrollo de Software',
    description: 'Estudiante destacada con habilidades en programación y liderazgo.',
    electionId: '3',
  },
  {
    id: '2',
    name: 'Carlos Mendoza',
    photo: 'https://ui-avatars.com/api/?name=Carlos+Mendoza&background=d4e8f5&color=1565C0&size=80&rounded=true&bold=true',
    program: 'Tecnología en Gestión de Redes de Datos',
    description: 'Experiencia en configuración y mantenimiento de redes.',
    electionId: '3',
  },
  {
    id: '3',
    name: 'Isabella Torres',
    photo: 'https://ui-avatars.com/api/?name=Isabella+Torres&background=f5d4e8&color=AD1457&size=80&rounded=true&bold=true',
    program: 'Tecnología en Análisis y Desarrollo de Sistemas de Información',
    description: 'Apasionada por la innovación y el desarrollo de soluciones tecnológicas.',
    electionId: '3',
  },
  {
    id: '4',
    name: 'Diego Vargas',
    photo: 'https://ui-avatars.com/api/?name=Diego+Vargas&background=d4f5e0&color=2E7D32&size=80&rounded=true&bold=true',
    program: 'Tecnología en Producción de Medios Audiovisuales Digitales',
    description: 'Creativo y con habilidades en edición de video y diseño gráfico.',
    electionId: '3',
  },
  {
    id: '5',
    name: 'Laura García',
    photo: 'https://ui-avatars.com/api/?name=Laura+Garcia&background=f5ecd4&color=E65100&size=80&rounded=true&bold=true',
    program: 'Tecnología en Gestión Empresarial',
    description: 'Líder natural con habilidades en gestión de proyectos y comunicación.',
    electionId: '3',
  },
];

// ============================================================
// Mock Apprentices
// ============================================================
export const mockApprentices: Apprentice[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    document: '1001234567',
    email: 'juan.perez@sena.edu.co',
    program: 'Tecnología en Desarrollo de Software',
    shift: 'Diurna',
  },
  {
    id: '2',
    name: 'María López',
    document: '1009876543',
    email: 'maria.lopez@sena.edu.co',
    program: 'Tecnología en Gestión de Redes de Datos',
    shift: 'Nocturna',
  },
  {
    id: '3',
    name: 'Andrés Martínez',
    document: '1005678901',
    email: 'andres.martinez@sena.edu.co',
    program: 'Tecnología en ADSI',
    shift: 'Diurna',
  },
  {
    id: '4',
    name: 'Camila Rodríguez',
    document: '1003456789',
    email: 'camila.rodriguez@sena.edu.co',
    program: 'Tecnología en Producción Multimedia',
    shift: 'Nocturna',
  },
  {
    id: '5',
    name: 'Santiago Herrera',
    document: '1007890123',
    email: 'santiago.herrera@sena.edu.co',
    program: 'Tecnología en Gestión Empresarial',
    shift: 'Diurna',
  },
];

// ============================================================
// Mock Election Results
// ============================================================
export const mockElectionResults: ElectionResults = {
  electionId: '3',
  electionName: 'Elección de Representantes de Aprendices 2024',
  totalEnabled: 500,
  totalVotes: 450,
  participation: 90,
  center: 'Centro de Servicios Empresariales',
  shift: 'Diurna',
  startDate: '2024-07-20',
  endDate: '2024-07-22',
  candidateResults: [
    {
      candidateId: '1',
      candidateName: 'Sofía Ramírez',
      votes: 200,
      percentage: 44.4,
    },
    {
      candidateId: '2',
      candidateName: 'Carlos Mendoza',
      votes: 150,
      percentage: 33.3,
    },
    {
      candidateId: '5',
      candidateName: 'Laura García',
      votes: 100,
      percentage: 22.2,
    },
  ],
};
