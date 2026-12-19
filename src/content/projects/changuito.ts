import type { ProjectEntry } from "@/features/projects/types";

/**
 * Changuito — proyecto grupal (4 personas) del Bootcamp DevLights 2026,
 * dividido en API (.NET) + Frontend (Next.js).
 *
 * Los stats de GitHub se leen del backend (repo principal); el frontend se
 * enlaza con `links.frontendRepo`. La demo es el frontend desplegado en
 * Vercel. No se afirma nada sobre el despliegue del backend ni metricas de
 * uso: no estan confirmados.
 *
 * TODO(Fabian): revisar la redaccion de tu rol (ultimo parrafo de
 * `solution`, en ambos idiomas) para que quede tal como lo querés contar.
 *
 * TODO: capturas del sistema en public/projects/changuito-1.png, ... y luego
 * `media.gallery: [...]`.
 */
export const changuito: ProjectEntry = {
  slug: "changuito",
  repo: "FabianGQuintana/Changuito-Backend",
  featured: false,
  order: 2,
  status: "finished",

  content: {
    es: {
      title: "Changuito",
      tagline:
        "Comparador de precios de supermercados de Corrientes, con precios cargados automáticamente desde Precios Claros (SEPA).",
      problem:
        "Para saber dónde conviene hacer las compras en Corrientes hay que recorrer góndolas o revisar sitio por sitio, y los precios cambian seguido. No hay una forma simple de armar una lista y ver cuánto cuesta completa en cada sucursal, ni de avisar cuando un precio publicado está mal.",
      solution:
        "Una API REST en .NET y un frontend en Next.js. El usuario arma listas de compras y las compara entre sucursales, encuentra los comercios en un mapa, deja reseñas y reporta precios incorrectos; un panel de administración gestiona el catálogo y resuelve los reportes. Los precios se importan automáticamente desde la base pública SEPA (Precios Claros) y cada cambio queda guardado como historial. Fue un proyecto en equipo de cuatro personas: lideré el equipo y construí gran parte del backend y parte del frontend.",
      architecture: [
        "Backend en 4 capas (Domain, Application, Infrastructure y API) sobre .NET 10 y ASP.NET Core: 17 controladores y unos 90 endpoints, con DTOs validados aparte con FluentValidation y documentación en Swagger.",
        "EF Core 10 con PostgreSQL: 17 entidades configuradas con Fluent API, 6 migraciones, repositorios con Unit of Work y soft delete mediante filtros globales de consulta.",
        "Autenticación JWT de vida corta con refresh tokens rotativos: solo se guarda su hash SHA-256 y, si se reutiliza un token revocado, se revocan todas las sesiones del usuario. Contraseñas con BCrypt, bloqueo de la cuenta tras 5 intentos fallidos y rate limiting por IP en los endpoints de autenticación.",
        "Importación de precios SEPA en segundo plano con un BackgroundService y una cola de corridas; los productos que no se pueden asociar quedan pendientes para que el administrador los revise.",
        "Frontend en Next.js 16 (App Router), React 19, TypeScript y Tailwind 4, con mapa en Leaflet: el JWT viaja en una cookie httpOnly, un proxy verifica el token antes de cada ruta protegida, las mutaciones pasan por server actions y el código de servidor vive en módulos *.server.ts separados.",
        "Cliente de API con reintentos, pensado para un backend en plan gratuito que se duerme por inactividad. Alrededor de 20 páginas y 84 componentes, y unas 320 pruebas unitarias en el backend con xUnit y Moq.",
      ],
    },
    en: {
      title: "Changuito",
      tagline:
        "Grocery price comparison for supermarkets in Corrientes, with prices loaded automatically from Argentina's public Precios Claros (SEPA) dataset.",
      problem:
        "Finding the cheapest place to shop in Corrientes means walking the aisles or checking store by store, and prices change often. There is no simple way to build a shopping list and see what it costs in full at each branch, or to flag a published price that is wrong.",
      solution:
        "A .NET REST API and a Next.js frontend. Users build shopping lists and compare them across branches, find stores on a map, leave reviews and report incorrect prices; an admin panel manages the catalog and resolves reports. Prices are imported automatically from the public SEPA (Precios Claros) dataset, and every change is kept as history. It was a four-person team project: I led the team and built a large part of the backend and part of the frontend.",
      architecture: [
        "4-layer backend (Domain, Application, Infrastructure and API) on .NET 10 and ASP.NET Core: 17 controllers and about 90 endpoints, with DTOs validated separately using FluentValidation and documented in Swagger.",
        "EF Core 10 with PostgreSQL: 17 entities configured with the Fluent API, 6 migrations, repositories with Unit of Work and soft delete through global query filters.",
        "Short-lived JWT authentication with rotating refresh tokens: only their SHA-256 hash is stored and, if a revoked token is reused, every session of that user is revoked. Passwords hashed with BCrypt, account lockout after 5 failed attempts and per-IP rate limiting on the auth endpoints.",
        "SEPA price import running in the background with a BackgroundService and a queue of import runs; products that can't be matched are left pending for an admin to review.",
        "Next.js 16 (App Router), React 19, TypeScript and Tailwind 4 frontend with a Leaflet map: the JWT travels in an httpOnly cookie, a proxy checks the token before every protected route, mutations go through server actions and server-only code lives in separate *.server.ts modules.",
        "API client with retries, built for a free-tier backend that sleeps when idle. Around 20 pages and 84 components, plus about 320 backend unit tests written with xUnit and Moq.",
      ],
    },
  },

  highlightedTech: [
    ".NET",
    "C#",
    "PostgreSQL",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Leaflet",
  ],
  tools: ["Git", "GitHub", "Swagger"],
  // Portada: el carrito de Changuito (icon.svg del frontend) sobre su paleta.
  // Fondo del panel: el home ya desenfocado. Video: presentacion del sistema.
  media: {
    cover: "/projects/changuito-portada.webp",
    backdrop: "/projects/changuito-backdrop.webp",
    video: {
      src: "/projects/changuito-demo.mp4",
      vertical: true,
    },
  },
  links: {
    demo: "https://changuito-frontend.vercel.app/",
    frontendRepo: "FabianGQuintana/Changuito-Frontend",
  },
};
