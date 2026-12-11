import { cn } from "@/lib/utils";

const base = "font-bold text-white";

const variants = {
  h1: "text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight",
  h2: "text-4xl md:text-5xl tracking-tight",
  h3: "text-xl md:text-2xl font-semibold",
  h4: "text-lg md:text-xl font-semibold",
  h5: "text-base font-semibold text-slate-300",
};

function Heading({ children, type = "h1", className }) {
  const Tag = type;
  return <Tag className={cn(base, variants[type] || variants.h1, className)}>{children}</Tag>;
}

export default Heading;
