import { Code2, GraduationCap, Lightbulb } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import projects from "../data/projects.js";

export default function About() {
  const groups = [...new Set(skills.map((skill) => skill.group))];

  return (
    <div className="site-container min-h-[70vh] py-14 sm:py-20">
      <SectionTitle
        eyebrow="About me"
        title="A little more about my journey"
        description="I'm a learner who enjoys combining problem-solving with thoughtful design."
      />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
        <div className="surface-card p-6 sm:p-8">
          <h3 className="text-xl font-bold">My story</h3>

          <p className="mt-4 leading-8 muted">
            I'm developing my skills in web development by learning
            core technologies, building projects, and improving through
            feedback. I value accessible interfaces and readable code.
          </p>

          <p className="mt-4 leading-8 muted">
            My current focus is React: understanding components, props,
            state, routing, forms, and responsive layouts.
          </p>
        </div>

        <div className="grid gap-4">
          {[
            [
              GraduationCap,
              "Learning mindset",
              "I keep practising fundamentals and exploring new ideas.",
            ],
            [
              Code2,
              "Hands-on practice",
              "I turn concepts into small, working web projects.",
            ],
            [
              Lightbulb,
              "Problem solving",
              "I test, debug, and improve my code.",
            ],
          ].map(([Icon, title, description]) => (
            <div key={title} className="surface-card flex gap-4 p-5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
                <Icon size={21} />
              </div>

              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-6 muted">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section id="skills" className="scroll-mt-24 pt-16">
        <SectionTitle
          eyebrow="My toolkit"
          title="Skills & technologies"
          description="These are sample skill levels. Update them to match your experience."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <div key={group} className="surface-card p-5">
              <h3 className="font-bold">{group}</h3>

              <div className="mt-4 space-y-3">
                {skills
                  .filter((skill) => skill.group === group)
                  .map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="text-sm">{skill.name}</span>
                      <span className="tag">{skill.level}</span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}