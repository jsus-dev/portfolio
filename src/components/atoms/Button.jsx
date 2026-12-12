import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue-accent)] disabled:opacity-60 disabled:cursor-not-allowed";

const variants = {
  // Acción principal: relleno azul (tono más oscuro para que el texto blanco
  // cumpla el contraste mínimo 4.5:1 de WCAG; con --blue-accent solo llega a 3.7:1)
  primary:
    "border-[var(--blue-hover)] bg-[var(--blue-hover)] text-white hover:bg-[var(--blue-pressed)] hover:border-[var(--blue-pressed)] shadow-lg shadow-blue-500/20",
  // Acción secundaria: solo borde
  outline:
    "border-white/15 text-white hover:border-[var(--blue-accent)] hover:text-[var(--blue-light)] bg-white/[0.02]",
  // Botones pequeños (redes, links de tarjetas)
  subtle:
    "border-[var(--neutral-gray)] text-[var(--light-gray)] hover:border-[var(--blue-accent)]/60 hover:text-white hover:bg-white/5",
};

const sizes = {
  sm: "text-sm px-4 py-2",
  md: "text-base px-6 py-3",
  lg: "text-base md:text-lg px-7 py-3.5",
};

/**
 * Si recibe `href`, se renderiza como <a> (links externos abren en otra pestaña).
 * Si no, es un <button>.
 */
function Button({
  children,
  variant = "outline",
  size = "md",
  fullWidth = false,
  icon: Icon,
  iconRight: IconRight,
  href,
  external,
  className,
  ...props
}) {
  const classes = cn(base, variants[variant] || variants.outline, sizes[size], fullWidth && "w-full", className);
  const content = (
    <>
      {Icon && <Icon size={18} className="shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {IconRight && <IconRight size={18} className="shrink-0" aria-hidden="true" />}
    </>
  );

  if (href) {
    const isExternal = external ?? /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}

export default Button;
