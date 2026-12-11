import { cn } from "@/lib/utils";
import Heading from "../atoms/Heading";
import Text from "../atoms/Text";

/**
 * Título de sección: mini-etiqueta en azul + título grande + texto gigante
 * muy tenue de fondo (ghost). `align` puede ser "left" o "center".
 */
function SectionTitle({ eyebrow, title, ghost, subtitle, align = "left", className }) {
  const centered = align === "center";
  return (
    <div className={cn("relative mb-12", centered && "text-center", className)}>
      {ghost && (
        <span
          aria-hidden="true"
          className={cn(
            "ghost-text pointer-events-none absolute -top-8 select-none text-7xl font-black uppercase leading-none md:-top-12 md:text-9xl",
            centered ? "left-1/2 -translate-x-1/2" : "-left-1"
          )}
        >
          {ghost}
        </span>
      )}
      <div className="relative">
        {eyebrow && (
          <p
            className={cn(
              "code mb-3 flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-[var(--blue-light)]",
              centered && "justify-center"
            )}
          >
            {eyebrow}
            <span className="h-px w-10 bg-[var(--blue-accent)]" />
          </p>
        )}
        <Heading type="h2">{title}</Heading>
        {subtitle && <Text className={cn("mt-4 max-w-2xl", centered && "mx-auto")}>{subtitle}</Text>}
      </div>
    </div>
  );
}

export default SectionTitle;
