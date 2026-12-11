function TechnologyCard({ technology }) {
  return (
    <div className="flex w-32 flex-col items-center gap-3 rounded-xl border border-[var(--neutral-gray)] bg-[#1A1D27] px-4 py-5 transition-colors duration-300 hover:border-[var(--blue-accent)]/50 hover:bg-[var(--neutral-gray)]">
      <img
        src={`https://skillicons.dev/icons?i=${technology.icon}`}
        alt=""
        width="48"
        height="48"
        loading="lazy"
        className="h-12 w-12"
      />
      <span className="text-center text-sm text-white">{technology.name}</span>
    </div>
  );
}

export default TechnologyCard;
