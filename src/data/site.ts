export const site = {
  firstName: 'Matías',
  lastName: 'Wysoczanski',
  role: 'Software Developer — Frontend & Mobile',
  roleShort: 'Frontend & Mobile Dev',
  location: 'La Plata, Buenos Aires',
  locationShort: 'La Plata, AR',
  email: 'matiaswyso@gmail.com',
  availability: 'Disponible para nuevos proyectos',
  cvUrl: '/cv/Matias-Wysoczanski-CV.pdf',
  linkedin: 'https://www.linkedin.com/in/matias-wysoczanski/',
  github: 'https://github.com/matiaswyso',
}

export const formerJobs = [
  {
    company: 'FlexWork LATAM · Perú',
    period: '2024 — 25',
    description: 'Apps React con Redux, RxJS, Firebase y Mercado Pago.',
  },
  {
    company: 'No Country · Argentina',
    period: '2023 — 24',
    description: 'Interfaces Angular con NgRx y Reactive Forms.',
  },
]

export const stackGroups = [
  { label: 'Frontend', lines: ['React · TypeScript · Angular', 'Vite · Material UI · Sass', 'Redux · Recoil · Zustand · RxJS'] },
  { label: 'Mobile', lines: ['React Native · Expo', 'Android SDK · Gradle', 'Mapbox · cámara · QR / barcode'] },
  { label: 'Integraciones', lines: ['APIs REST · Axios · Socket.IO', 'Firebase · AWS Cognito · S3', 'Git · Docker · CI/CD'] },
  { label: 'Calidad e IA', lines: ['Vitest · Testing Library · MSW', 'Claude Code con validación manual'] },
]

export const experience = [
  { period: '2025 — hoy', title: 'Farmu', detail: 'Frontend & Mobile Developer', place: 'Colombia · Remoto' },
  { period: '2024 — 2025', title: 'FlexWork LATAM', detail: 'Software Developer', place: 'Perú · Remoto' },
  { period: '2023 — 2024', title: 'No Country', detail: 'Frontend Developer', place: 'Argentina · Remoto' },
]

/** Official sites, linked from each certificate's institution badge. */
export const institutions: Record<string, string> = {
  Coderhouse: 'https://www.coderhouse.com',
  UNTREF: 'https://www.untref.edu.ar',
  UTN: 'https://www.utn.edu.ar',
}

export interface Certificate {
  date: string
  title: string
  issuer: string
  /** Duration, optional. */
  detail?: string
  /** Image in public/certificados/ (without the DNI). */
  image: string
}

/** Newest first. */
export const education: Certificate[] = [
  { date: 'Nov 2023', title: 'Desarrollador Web con React JS', issuer: 'UTN', image: '/certificados/utn-react.webp' },
  { date: 'Sep 2023', title: 'Desarrollador Backend (Node.js, MongoDB, MySQL)', issuer: 'UNTREF', detail: '50 h', image: '/certificados/untref-backend.webp' },
  { date: 'Jul 2023', title: 'Desarrollador Node.js', issuer: 'UNTREF', detail: '50 h', image: '/certificados/untref-nodejs.webp' },
  { date: 'Jun 2023', title: 'Programación Backend', issuer: 'Coderhouse', detail: '94 h', image: '/certificados/coderhouse-backend.webp' },
  { date: 'Oct 2022', title: 'React JS', issuer: 'Coderhouse', detail: '28 h', image: '/certificados/coderhouse-react.webp' },
  { date: 'Ago 2022', title: 'JavaScript', issuer: 'Coderhouse', detail: '34 h', image: '/certificados/coderhouse-javascript.webp' },
  { date: 'Jun 2022', title: 'Desarrollo Web', issuer: 'Coderhouse', detail: '38 h', image: '/certificados/coderhouse-desarrollo-web.webp' },
]
