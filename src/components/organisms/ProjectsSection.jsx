import { useMemo, useState } from "react";
import { Github } from "lucide-react";
import { cn } from "@/lib/utils";
import { github, links, projectFilters } from "@/data/profile";
import { useGithubProjects } from "@/hooks/useGithubProjects";
import Button from "../atoms/Button";
import ProjectCard from "../molecules/ProjectCard";
import Reveal from "../molecules/Reveal";
import SectionTitle from "../molecules/SectionTitle";

function SkeletonCard() {
  return (
    <div className="flex h-full animate-pulse flex-col overflow-hidden rounded-2xl border border-[var(--neutral-gray)] bg-[#141720]">
      <div className="aspect-video bg-white/5" />
      <div className="flex flex-col gap-3 p-6">
        <div className="h-6 w-2/3 rounded bg-white/10" />
        <div className="h-4 w-full rounded bg-white/5" />
        <div className="h-4 w-5/6 rounded bg-white/5" />
        <div className="mt-6 h-9 w-full rounded-lg bg-white/5" />
      </div>
    </div>
  );
}

function EmptyState({ error }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 rounded-2xl border border-dashed border-[var(--neutral-gray)] px-8 py-14 text-center">
      <Github size={36} className="text-[var(--blue-light)]" aria-hidden="true" />
      <p className="text-lg text-white">
        {error ? "Projects couldn't be loaded right now." : "New projects are on the way."}
      </p>
      <p className="text-[var(--light-gray)]">Meanwhile, you can browse all my repositories on GitHub.</p>
      <div className="flex flex-wrap justify-center gap-3">
        {github.users.map((user) => (
          <Button key={user} href={`https://github.com/${user}`} variant="outline" size="sm" icon={Github}>
            @{user}
          </Button>
        ))}
      </div>
    </div>
  );
}

function ProjectsSection() {
  const { projects, loading, error } = useGithubProjects();
  const [filter, setFilter] = useState("all");

  // Solo se muestran los filtros que tienen al menos un proyecto
  const availableFilters = useMemo(
    () => projectFilters.filter((f) => f.value === "all" || projects.some((p) => p.categories.includes(f.value))),
    [projects]
  );

  const visible = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="scroll-mt-20 py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-10">
        <Reveal>
          <SectionTitle
            eyebrow="Portfolio"
            title="Featured projects"
            ghost="Work"
            subtitle="A selection of personal and academic projects, pulled live from my GitHub."
          />
        </Reveal>

        {availableFilters.length > 1 && (
          <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {availableFilters.map((f) => (
              <button
                key={f.value}
                role="tab"
                aria-selected={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  "cursor-pointer rounded-full border px-5 py-2 text-sm transition-all duration-300",
                  filter === f.value
                    ? "border-[var(--blue-accent)] bg-[var(--blue-accent)] text-white"
                    : "border-[var(--neutral-gray)] text-[var(--light-gray)] hover:border-[var(--blue-accent)]/60 hover:text-white"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <EmptyState error={error} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project, i) => (
              <Reveal key={project.id} delay={(i % 3) * 0.08} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}

        {visible.length > 0 && (
          <div className="mt-12 flex justify-center">
            <Button href={links.github} variant="outline" icon={Github}>
              See more on GitHub
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProjectsSection;
