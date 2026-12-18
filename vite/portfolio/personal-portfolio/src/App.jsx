import { useState } from "react";
import "./App.css";

const projects = [
  {
    id: 1,
    title: "Personal Portfolio",
    category: "React",
    description: "A responsive portfolio showcasing my skills and projects.",
    tech: ["React", "CSS", "JavaScript"],
  },
  {
    id: 2,
    title: "E-commerce Website",
    category: "Frontend",
    description: "An online shopping interface with product cards and filters.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 3,
    title: "Smart Plant Care",
    category: "IoT",
    description: "A smart system concept for monitoring plant health.",
    tech: ["IoT", "Python", "Sensors"],
  },
];

function SectionTitle({ title, subtitle }) {
  return (
    <div className="section-title">
      <p>{subtitle}</p>
      <h2>{title}</h2>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-icon">{"</>"}</div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tags">
        {project.tech.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </article>
  );
}

function App() {
  const [dark, setDark] = useState(true);
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category === filter ||
            project.tech.includes(filter)
        );

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }
    if (form.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    setErrors(newErrors);
    setSuccess("");

    if (Object.keys(newErrors).length === 0) {
      setSuccess(
        "Your form passed validation! This demo does not send emails."
      );
      setForm({ name: "", email: "", subject: "", message: "" });
    }
  }

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  return (
    <div className={dark ? "portfolio dark" : "portfolio light"}>
      <header className="navbar">
        <a className="logo" href="#home">
          My<span>Portfolio.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          className="theme-button"
          onClick={() => setDark(!dark)}
          aria-label="Toggle theme"
        >
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="eyebrow">HELLO, WELCOME TO MY PORTFOLIO</p>
            <h1>
              Hi, I'm <span>Livedha Shri</span>
            </h1>
            <h2>React Developer Intern</h2>
            <p className="hero-description">
              I enjoy building responsive websites and learning modern
              frontend technologies. I turn ideas into simple, useful
              digital experiences.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Projects
              </a>
              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="avatar">LS</div>
            <div className="floating-card">{"< React />"}</div>
          </div>
        </section>

        <section id="about" className="section">
          <SectionTitle
            title="About Me"
            subtitle="GET TO KNOW ME"
          />
          <div className="about-card">
            <p>
              I'm an Electronics and Communication Engineering student
              exploring frontend development. I work with HTML, CSS,
              JavaScript and React, and I'm continuously improving my
              problem-solving and development skills.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <SectionTitle
            title="My Skills"
            subtitle="WHAT I WORK WITH"
          />
          <div className="skills-grid">
            {[
              ["HTML", "Markup and page structure"],
              ["CSS", "Responsive styling and layouts"],
              ["JavaScript", "Logic and interactivity"],
              ["React", "Components, props and state"],
              ["Tailwind CSS", "Utility-first styling"],
              ["Git & GitHub", "Version control and hosting"],
            ].map(([name, description]) => (
              <div className="skill-card" key={name}>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <SectionTitle
            title="My Projects"
            subtitle="SOME THINGS I'VE BUILT"
          />

          <div className="filters">
            {["All", "React", "Frontend", "IoT"].map((item) => (
              <button
                key={item}
                className={filter === item ? "filter active" : "filter"}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section id="contact" className="section">
          <SectionTitle
            title="Contact Me"
            subtitle="LET'S CONNECT"
          />

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label>
                Name
                <input
                  name="name"
                  value={form.name}
                  onChange={updateField}
                  placeholder="Your name"
                />
                {errors.name && <small>{errors.name}</small>}
              </label>

              <label>
                Email
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="you@example.com"
                />
                {errors.email && <small>{errors.email}</small>}
              </label>
            </div>

            <label>
              Subject
              <input
                name="subject"
                value={form.subject}
                onChange={updateField}
                placeholder="What is this about?"
              />
              {errors.subject && <small>{errors.subject}</small>}
            </label>

            <label>
              Message
              <textarea
                name="message"
                value={form.message}
                onChange={updateField}
                placeholder="Write at least 10 characters..."
                rows="5"
              />
              {errors.message && <small>{errors.message}</small>}
            </label>

            <button type="submit" className="primary-button">
              Send Message
            </button>

            {success && <p className="success-message">{success}</p>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Livedha Shri · Built with React</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
