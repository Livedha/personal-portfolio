import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <div className="site-container min-h-[65vh] py-20">
        <h1 className="text-3xl font-black">Project not found</h1>

        <p className="mt-3 muted">
          This project does not exist in the local sample data.
        </p>

        <Link className="primary-button mt-6" to="/projects">
          Back to projects
        </Link>
      </div>
    );
  }

  return (
    <div className="site-container min-h-[70vh] py-14 sm:py-20">
      <Link
        to="/projects"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-violet-500"
      >
        <ArrowLeft size={16} />
        Back to projects
      </Link>

      <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div
          className={`flex min-h-64 items-center justify-center rounded-3xl bg-gradient-to-br ${project.accent} text-8xl text-white`}
        >
          {project.icon}
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-violet-500">
            {project.category} · {project.year}
          </p>

          <h1 className="mt-3 text-4xl font-black sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-5 text-lg leading-8 muted">
            {project.description}
          </p>

          <div className="surface-card mt-7 p-6">
            <h2 className="text-xl font-bold">About this project</h2>

            <p className="mt-3 leading-7 muted">
              {project.details}
            </p>

            <h3 className="mt-6 font-bold">Technologies used</h3>

            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span key={technology} className="tag">
                  <CheckCircle2 size={13} />
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}