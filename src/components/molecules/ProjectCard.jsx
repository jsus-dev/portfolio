import { useState } from "react";
import { Github, ExternalLink, Star, FolderGit2 } from "lucide-react";
import Button from "../atoms/Button";
import Badge from "../atoms/Badge";
import Heading from "../atoms/Heading";
import Text from "../atoms/Text";

function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const isAcademic = project.categories.includes("academic");

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--neutral-gray)] bg-[#141720] transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--blue-accent)]/50 hover:shadow-2xl hover:shadow-blue-500/10">
      {/* Imagen (preview.png del repo) o un placeholder si no existe */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#1A1D27]">
        {!imageFailed ? (
          <img
            src={project.image}
            alt={`Preview of ${project.title}`}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[var(--blue-accent)]/25 via-[#1A1D27] to-[#141720]">
            <FolderGit2 size={40} className="text-[var(--blue-light)]" aria-hidden="true" />
            <span className="code px-6 text-center text-sm text-[var(--light-gray)]">{project.id}</span>
          </div>
        )}
        {isAcademic && (
          <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            Academic
          </span>
        )}
        {project.stars > 0 && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/70 px-3 py-1 text-xs text-white backdrop-blur">
            <Star size={12} aria-hidden="true" /> {project.stars}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <Heading type="h3">{project.title}</Heading>
        {project.description && <Text type="small">{project.description}</Text>}
        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        )}

        {/* mt-auto empuja los botones al fondo: todas las tarjetas quedan alineadas */}
        <div className="mt-auto flex gap-3 pt-4">
          <Button href={project.github} variant="subtle" size="sm" icon={Github} className="flex-1">
            Code
          </Button>
          {project.demo && (
            <Button href={project.demo} variant="primary" size="sm" icon={ExternalLink} className="flex-1">
              Live demo
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
