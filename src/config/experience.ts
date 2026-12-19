import type { Locale } from "@/i18n/routing";

/**
 * Entrada de un timeline. Se usa para trabajo (`experience`) y para estudios
 * (`education`): en estudios, `company` es la institucion y `role` el titulo.
 *
 * Sin etiquetas de tecnologias a proposito: el stack se cuenta en Proyectos.
 */
export interface ExperienceEntry {
  readonly id: string;
  /** Empresa o institucion. */
  readonly company: string;
  readonly role: Record<Locale, string>;
  /** Opcional: una entrada con `projectSlug` puede prescindir del texto. */
  readonly description?: Record<Locale, string>;
  /** Formato "YYYY-MM". null = entrada sin fechas (no se muestra la linea). */
  readonly startDate: string | null;
  /** null = presente. */
  readonly endDate: string | null;
  /** Muestra el badge destacado "Título obtenido" con icono de graduacion. */
  readonly degreeEarned?: boolean;
  /**
   * URL del titulo o certificado (PDF en public/ o enlace externo). Cuando se
   * completa, la entrada muestra un boton "Ver título". Vacio = sin boton.
   */
  readonly credentialUrl?: string;
  /**
   * Slug de un proyecto de src/content/projects. Muestra un boton "Ver
   * sistema" que lleva a la seccion de proyectos y abre ese proyecto.
   */
  readonly projectSlug?: string;
}

/**
 * Experiencia laboral, de la mas reciente a la mas antigua.
 * Formato de fechas: "YYYY-MM". `endDate: null` = sigue vigente.
 */
export const experience: readonly ExperienceEntry[] = [
  {
    id: "versori",
    company: "Versori",
    role: {
      es: "Tech Lead · Full Stack Developer",
      en: "Tech Lead · Full Stack Developer",
    },
    description: {
      es: "Lideré el equipo de desarrollo de una startup: definí la arquitectura, guié y capacité a los integrantes y desarrollé backend y frontend junto a ellos, desde el inicio hasta el final del proyecto.",
      en: "Led the development team at a startup: defined the architecture, mentored the team and built backend and frontend alongside them, from the start of the project to its delivery.",
    },
    startDate: "2026-03",
    endDate: "2026-08",
  },
];

/**
 * Formacion academica. Se muestra en el orden de este array.
 */
export const education: readonly ExperienceEntry[] = [
  {
    id: "analista-sistemas",
    company: "Universidad Nacional del Nordeste (UNNE)",
    role: {
      es: "Analista en Sistemas de Información",
      en: "Information Systems Analyst",
    },
    startDate: "2023-03",
    endDate: "2026-12", // Egreso: 18/12/2026 (titulo en tramite)
    degreeEarned: true,
    // Cuando tengas el titulo: credentialUrl: "/titulos/analista-sistemas.pdf"
    credentialUrl: undefined,
  },
  {
    id: "carrera",
    company: "Universidad Nacional del Nordeste (UNNE)",
    role: {
      es: "Licenciatura en Sistemas de Información",
      en: "Bachelor's in Information Systems",
    },
    description: {
      es: "Actualmente cursando el ciclo superior (4to/5to año). Formación integral con fuerte enfoque en bases de datos, arquitectura de software y diseño de sistemas.",
      en: "Currently in the advanced cycle (4th/5th year). Comprehensive education with a strong focus on databases, software architecture, and systems design.",
    },
    startDate: "2023-03",
    endDate: null,
  },
  {
    id: "bootcamp-devlights-2025",
    company: "DevLights",
    role: {
      es: "Bootcamp DevLights - 2025",
      en: "DevLights Bootcamp - 2025",
    },
    startDate: "2025-08",
    endDate: "2025-12",
    projectSlug: "country-secure",
  },
  {
    id: "bootcamp-devlights-2026",
    company: "DevLights",
    role: {
      es: "Bootcamp DevLights - 2026",
      en: "DevLights Bootcamp - 2026",
    },
    startDate: "2026-10",
    endDate: "2026-12",
    projectSlug: "changuito",
  },
  {
    id: "hackatones",
    company: "Facultad · DevLights · Municipalidad y Gobierno de Corrientes",
    role: {
      es: "Participación en Hackatones",
      en: "Hackathon Participation",
    },
    description: {
      es: "Participé en 5 hackatones, trabajando en equipo bajo presión para entregar soluciones funcionales en poco tiempo.",
      en: "Took part in 5 hackathons, working in teams under pressure to deliver working solutions in a short time.",
    },
    startDate: null,
    endDate: null,
  },
];
