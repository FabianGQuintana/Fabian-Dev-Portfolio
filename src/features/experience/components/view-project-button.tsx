"use client";

import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui";
import { projectHash } from "@/features/projects/hooks/use-expanded-project";
import { cn } from "@/lib/utils";

interface ViewProjectButtonProps {
  slug: string;
  label: string;
}

/**
 * Boton "Ver sistema": lleva a la seccion de proyectos y abre el proyecto.
 *
 * Es un enlace real a `#proyecto/{slug}` (funciona sin JS y se puede abrir en
 * otra pestaña). Con JS, primero salta a #projects sin animacion: el panel
 * bloquea el scroll del body al abrirse, y un scroll suave quedaria cortado a
 * mitad de camino. Al cerrar el panel, el visitante queda en proyectos.
 * useExpandedProject escucha `hashchange` y abre el panel.
 */
export function ViewProjectButton({ slug, label }: ViewProjectButtonProps) {
  const href = projectHash(slug);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0)
      return;
    event.preventDefault();
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: "instant", block: "start" });
    window.location.hash = href;
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={cn(
        buttonVariants({ variant: "primary", size: "lg" }),
        "group mt-5 w-full sm:w-auto",
      )}
    >
      {label}
      <ArrowRight
        aria-hidden="true"
        className="transition-transform duration-150 group-hover:translate-x-0.5"
      />
    </a>
  );
}
