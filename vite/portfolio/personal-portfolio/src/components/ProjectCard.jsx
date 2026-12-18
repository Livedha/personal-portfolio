import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden">
      <div
        className={`flex h-36 items-center justify-center bg-gradient-to-br ${project.accent} text-5xl text-white`}
      >
        {project.icon}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-violet-500">
            {project.category}
          </span>

          <span className="text-xs muted">{project.year}</span>
        </div>

        <h3 className="text-xl font-bold">{project.title}</h3>

        <p className="mt-2 flex-1 text-sm leading-6 muted">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span key={technology} className="tag">
              {technology}
            </span>
          ))}
        </div>

        <Link
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-500"
          to={`/projects/${project.id}`}
        >
          View details <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}