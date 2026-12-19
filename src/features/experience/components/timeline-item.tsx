import { ExternalLink, GraduationCap } from "lucide-react";

import { Badge, buttonVariants, TechIcon } from "@/components/ui";
import type { ExperienceEntry } from "@/config/experience";
import type { Locale } from "@/i18n/routing";
import { cn, formatMonthYear } from "@/lib/utils";

import { ViewProjectButton } from "./view-project-button";

/** Textos de UI del timeline, resueltos del lado servidor. */
export interface TimelineLabels {
  present: string;
  degreeEarned: string;
  viewSystem: string;
  viewDegree: string;
}

interface TimelineItemProps {
  entry: ExperienceEntry;
  locale: Locale;
  labels: TimelineLabels;
}

const IS_DEV = process.env.NODE_ENV !== "production";

/**
 * Un punto de la trayectoria.
 *
 * El punto violeta se ancla contra la linea del timeline con un
 * desplazamiento negativo que compensa el padding del contenedor.
 */
export function TimelineItem({ entry, locale, labels }: TimelineItemProps) {
  const start = entry.startDate
    ? formatMonthYear(entry.startDate, locale)
    : null;
  const end = entry.endDate
    ? formatMonthYear(entry.endDate, locale)
    : labels.present;
  // Sin fecha de fin cargada, mostrar "Actualidad" seria falso.
  const showDates = start !== null && !(entry.endDatePending && !entry.endDate);
  const description = entry.description?.[locale];

  return (
    <article className="relative">
      <span
        aria-hidden="true"
        className="absolute top-1.5 -left-[calc(1.5rem+3px)] size-2.5 rounded-full bg-accent-500 sm:-left-[calc(2rem+3px)]"
      />

      <h3 className="text-h3 text-text-primary">{entry.role[locale]}</h3>
      <p className="mt-1 font-mono text-sm font-medium text-accent-400">
        {entry.company}
      </p>

      {showDates ? (
        <p className="mt-1.5 font-mono text-xs tracking-wide text-text-muted">
          {start} — {end}
        </p>
      ) : null}

      {IS_DEV && entry.endDatePending && !entry.endDate ? (
        <p className="mt-1.5 font-mono text-xs text-warning">
          TODO: completar la fecha de egreso (endDate) en
          src/config/experience.ts
        </p>
      ) : null}

      {entry.degreeEarned ? (
        <Badge variant="accent" className="mt-3 px-3 py-1 text-sm">
          <GraduationCap aria-hidden="true" className="size-4!" />
          {labels.degreeEarned}
        </Badge>
      ) : null}

      {description ? (
        <p className="mt-4 max-w-[68ch] text-text-secondary">{description}</p>
      ) : null}

      {entry.tech.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Stack">
          {entry.tech.map((tech) => (
            <li key={tech}>
              <TechIcon name={tech} withLabel className="h-9" />
            </li>
          ))}
        </ul>
      ) : null}

      {entry.projectSlug ? (
        <ViewProjectButton slug={entry.projectSlug} label={labels.viewSystem} />
      ) : null}

      {entry.credentialUrl ? (
        <a
          href={entry.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "secondary", size: "md" }),
            "mt-4",
          )}
        >
          {labels.viewDegree}
          <ExternalLink aria-hidden="true" />
        </a>
      ) : null}
    </article>
  );
}
