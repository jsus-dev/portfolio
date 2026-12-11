import { cn } from "@/lib/utils";

const variants = {
  p: "text-base md:text-lg text-[var(--light-gray)] leading-relaxed",
  small: "text-sm md:text-base text-[var(--light-gray)] leading-relaxed",
  kpi: "text-3xl md:text-4xl font-bold text-white code",
  span: "text-sm text-[var(--light-gray)] leading-snug",
};

function Text({ children, as = "p", type = "p", className }) {
  const Tag = as;
  return <Tag className={cn(variants[type] || variants.p, className)}>{children}</Tag>;
}

export default Text;
