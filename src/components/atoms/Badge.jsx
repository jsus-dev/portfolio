function Badge({ children }) {
  return (
    <span className="rounded-full border border-[var(--blue-accent)]/30 bg-[var(--blue-accent)]/10 px-3 py-1 text-xs font-medium text-[var(--blue-light)]">
      {children}
    </span>
  );
}

export default Badge;
