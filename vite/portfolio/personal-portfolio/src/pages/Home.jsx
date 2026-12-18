import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects.js";

export default function Home() {
  return (
    <>
      
      <section className="site-container grid min-h-[78vh] items-center gap-12 py-16 lg:grid-cols-[1.2fr_.8fr] lg:py-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm muted">
            <Sparkles size={15} className="text-violet-500" />
            Open to learning and opportunities
          </div>

          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-violet-500">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Your Name<span className="text-violet-500">.</span>
          </h1>

          <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
            Frontend Developer
            <span className="muted"> & lifelong learner</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 muted">
            I enjoy turning ideas into clean, accessible, and responsive
            web experiences. I'm currently improving my skills in React
            and modern frontend development.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="primary-button" to="/projects">
              Explore my work <ArrowRight size={17} />
            </Link>

            <Link className="secondary-button" to="/contact">
              Contact me
            </Link>
          </div>

          <div className="mt-8 flex gap-4">
            <a
              className="icon-button"
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <span>GitHub</span>
            </a>

            <a
              className="icon-button"
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-violet-500/25 to-sky-500/20 blur-2xl" />

          <div className="surface-card relative p-6 sm:p-8">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-violet-500 text-xl font-black text-white">
                YN
              </div>

              <div>
                <p className="font-bold">Your Name</p>
                <p className="text-sm muted">Developer in progress</p>
              </div>

              <span className="ml-auto size-3 rounded-full bg-emerald-500" />
            </div>

            <p className="mb-4 text-sm muted">CURRENT TOOLKIT</p>

            <div className="grid grid-cols-2 gap-3">
              {["React", "JavaScript", "Tailwind CSS", "Git & GitHub"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-[var(--line)] p-4 text-sm font-semibold"
                  >
                    {item}
                  </div>
                )
              )}
            </div>

            <div className="mt-6 rounded-2xl bg-[var(--surface)] p-4">
              <p className="text-sm muted">My approach</p>
              <p className="mt-1 font-semibold">
                Learn. Build. Improve. Repeat.
              </p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="section-band">
        <div className="site-container py-16">
          <SectionTitle
            eyebrow="A little about me"
            title="Curious by nature, builder by practice"
            description="I'm building a strong foundation in frontend development by practising fundamentals and creating projects."
          />

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["01", "Keep it clear", "I aim for simple layouts and readable code."],
              ["02", "Stay curious", "I enjoy learning tools and solving problems."],
              ["03", "Build consistently", "Small, steady practice helps me improve."],
            ].map(([number, title, description]) => (
              <div key={number} className="surface-card p-5">
                <p className="text-sm font-bold text-violet-500">{number}</p>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 muted">{description}</p>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-violet-500"
          >
            More about me <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      
      <section className="site-container py-16">
        <SectionTitle
          eyebrow="What I use"
          title="Skills & tools"
          description="A growing toolkit of technologies I'm learning and using in practice."
        />

        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span key={skill.name} className="tag tag-large">
              {skill.name}
              <span className="ml-2 opacity-60">· {skill.level}</span>
            </span>
          ))}
        </div>

        <Link
          to="/about#skills"
          className="mt-6 inline-flex items-center gap-2 font-semibold text-violet-500"
        >
          View all skills <ArrowRight size={16} />
        </Link>
      </section>

      
      <section className="section-band">
        <div className="site-container py-16">
          <SectionTitle
            eyebrow="Selected work"
            title="A few things I've built"
            description="These sample projects show the kind of work I enjoy exploring."
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-violet-500"
          >
            View all projects <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      
      <section className="site-container py-16 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-violet-500">
          Have a project in mind?
        </p>

        <h2 className="mt-3 text-3xl font-black sm:text-4xl">
          Let's make something useful.
        </h2>

        <Link to="/contact" className="primary-button mt-6">
          Get in touch <ArrowDown size={16} />
        </Link>
      </section>
    </>
  );
}