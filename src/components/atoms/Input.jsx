import { cn } from "@/lib/utils";

const base = `
  w-full rounded-xl border border-[var(--neutral-gray)] bg-[#1A1D27]
  px-4 py-3 text-base text-slate-100 placeholder:text-slate-500
  outline-none transition duration-300
  hover:border-slate-600
  focus:border-[var(--blue-accent)] focus:ring-1 focus:ring-[var(--blue-accent)]
`;

function Input({ as = "input", type = "text", label, id, className, ...props }) {
  const field =
    as === "textarea" ? (
      <textarea id={id} className={cn(base, "resize-none", className)} {...props} />
    ) : (
      <input id={id} type={type} className={cn(base, className)} {...props} />
    );

  if (!label) return field;

  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <span className="text-sm font-medium text-[var(--light-gray)]">{label}</span>
      {field}
    </label>
  );
}

export default Input;
