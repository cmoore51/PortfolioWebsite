import { useState } from "react";
import image from "./assets/1747878419600.jpg";

const ME = {
  name: "Cassidy Moore",
  image: image,
  title: "Software Engineer",
  tagline: "University of Nebraska-Lincoln",
  email: "cmoore51@huskers.unl.edu",
  github: "https://github.com/cmoore51",
  linkedin: "https://linkedin.com/in/cassidy-a-moore/",

  about: `Software engineering candidate with Active Top Secret Clearance and proven success building secure, data-driven
applications in Agile environments. Experience includes developing full-stack defense solutions at Northrop Grumman
and leading university-industry design teams.

Outside of work I enjoy crocheting, hiking, and going to husker games!`,

  skills: {
    Languages: ["TypeScript", "Python", "SQL", "Java", "JavaScript"],
    Frontend: ["React", "Tailwind CSS", "CSS", "HTML", "Vite"],
    Backend: ["Node.js", "PostgreSQL", "Redis"],
    Tooling: ["Docker", "GitHub Actions", "AWS", "Azure", "VS Code"],
  },

  experience: [
    {
      role: "Technical Intern",
      company: "Northrop Grumman",
      period: "May 2025 - August 2025",
      bullets: [
        "Built and tested full-stack software solutions for defense systems in an Agile/Scrum environment, ensuring compliance with DoD security and development standards.",
        "Contributed to secure, scalable features across the stack following defense standards.",
        "Presented sprint deliverables to government customers, incorporating feedback to align with mission-critical requirements.",
        "Collaborated with engineers and program managers to ensure secure coding practices.",
      ],
    },
    {
      role: "Senior Design Team Lead",
      company: "TWIL Luxury Innovations",
      period: "August 2025 - Present",
      bullets: [
        "Leading development of a web-based 3D configurator tool enabling designers to upload models, apply custom surfaces, and generate client-ready mockups used in real-world design workflows.",
        "Directing requirements, sprint planning, and sponsor communications in an Agile environment.",
        "Driving usability and technical design to bridge physical materials with digital workflows, enhancing client engagement and decision-making.",
      ],
    },
    {
      role: "Senior Design Developer",
      company: "Blue Cross Blue Shield of Nebraska",
      period: "August 2024 - May 2025",
      bullets: [
        "Developed an automated evaluation system for Bennet, BCBS’s AI-driven customer service chatbot.",
        "Created PySpark pipelines in Azure Databricks to score chatbot responses for accuracy and reliability.",
        "Designed Power BI dashboards to present performance metrics to executives and sponsors.",
        "Applied machine learning–based evaluation methods, improving chatbot quality and compliance."
      ],
    },
  ],

  projects: [
    {
      name: "BCBS Automated AI Evaluator",
      description:
        "Developed an automated evaluation system for 'Bennet,' an AI customer service chatbot. Built PySpark pipelines in Azure Databricks to score response accuracy and reliability, and delivered executive Power BI dashboards.",
      tech: ["PySpark", "Azure Databricks", "ML", "Power BI"],
      link: "#", // Add your demo link or documentation if applicable
      repo: "#", // Usually private for BCBS, but you can link to a project summary
    },
    {
      name: "TWIL Senior Design System",
      description:
        "Collaborated as a Senior Design Team Member to build a specialized solution for TWIL. Focused on delivering a robust, user-centric application to solve [Insert specific goal, e.g., inventory tracking/logistics] challenges.",
      tech: ["React", "TypeScript", "Tailwind CSS", "API Integration"],
      link: "#",
      repo: "#",
    },
    {
      name: "March Madness Bracket Analytics",
      description:
        "A data-driven experiment exploring NCAA tournament outcomes. Uses historical performance metrics to predict bracket success and visualize upsets right in the browser.",
      tech: ["Python", "React", "Data Visualization", "Pandas"],
      link: "#",
      repo: "#",
    },
    {
      name: "Open-Source Library",
      description:
        "A TypeScript utility library for streamlined data processing with zero dependencies. Optimized for performance and downloaded thousands of times on npm.",
      tech: ["TypeScript", "Vitest", "CI/CD"],
      link: "#",
      repo: "#",
    },
  ],
};
// ─────────────────────────────────────────────────────────

// ── Nav ───────────────────────────────────────────────────
function Nav() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Skills", "Experience", "Projects", "Contact"];

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm sticky top-0 z-50">
      <span className="font-bold text-gray-900 text-lg">{ME.name}</span>

      {/* Desktop links */}
      <div className="hidden md:flex gap-6 text-sm text-gray-600">
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-blue-600 transition-colors">
            {l}
          </a>
        ))}
      </div>

      {/* Mobile toggle */}
      <button
        className="md:hidden text-gray-600 hover:text-gray-900"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? "✕" : "☰"}
      </button>

      {/* Mobile drawer */}
      {open && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-md flex flex-col px-6 py-4 gap-4 md:hidden">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────────
function Hero() {
  return (
    <section className="bg-blue-50 border-b border-gray-200 py-20 px-6 text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">{ME.name}</h1>
      <div className="mb-6 flex justify-center">
        <img
          src={ME.image}
          alt={ME.name}
          className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-blue-200 shadow-md"
        />
      </div>
      <p className="text-xl text-blue-600 font-medium mb-4">{ME.title}</p>
      <p className="text-gray-500 max-w-xl mx-auto mb-8 leading-relaxed">{ME.tagline}</p>
      <div className="flex flex-wrap justify-center gap-4">
        <a
          href="#projects"
          className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          View Projects
        </a>
        <a
          href={`mailto:${ME.email}`}
          className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:border-blue-400 hover:text-blue-600 transition-colors"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}

// ── About ─────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-12">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">About Me</h2>
        <div className="space-y-3 text-gray-600 leading-relaxed">
          {ME.about.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Links</h2>
        {[
          { label: "Email", value: ME.email, href: `mailto:${ME.email}` },
          { label: "GitHub", value: ME.github, href: ME.github },
          { label: "LinkedIn", value: ME.linkedin, href: ME.linkedin },
          { label: "Status", value: "Open to opportunities" },
        ].map(({ label, value, href }) => (
          <div key={label} className="flex gap-3">
            <span className="text-sm font-medium text-gray-500 w-24 flex-shrink-0">{label}</span>
            {href ? (
              <a href={href} className="text-sm text-blue-600 hover:underline">{value}</a>
            ) : (
              <span className="text-sm text-gray-700">{value}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Skills ────────────────────────────────────────────────
function Skills() {
  return (
    <section id="skills" className="bg-gray-50 border-y border-gray-200 py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Skills</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(ME.skills).map(([category, items]) => (
            <div key={category}>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{category}</p>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-white border border-gray-200 text-gray-700 text-sm rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Experience ────────────────────────────────────────────
function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto py-16 px-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">Experience</h2>
      <div className="space-y-8">
        {ME.experience.map((job, i) => (
          <div key={i} className="flex gap-6">
            {/* Timeline dot */}
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
              {i < ME.experience.length - 1 && (
                <div className="w-px flex-1 bg-gray-200 mt-2" />
              )}
            </div>

            <div className="pb-2">
              <div className="flex flex-wrap items-baseline gap-2 mb-1">
                <h3 className="font-semibold text-gray-900">{job.role}</h3>
                <span className="text-blue-600 text-sm">@ {job.company}</span>
              </div>
              <p className="text-xs text-gray-400 mb-3">{job.period}</p>
              <ul className="space-y-1 list-disc list-inside text-sm text-gray-600">
                {job.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Projects ──────────────────────────────────────────────
function Projects() {
  return (
    <section id="projects" className="bg-gray-50 border-y border-gray-200 py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Projects</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {ME.projects.map((project) => (
            <div
              key={project.name}
              className="bg-white rounded-lg border border-gray-200 p-5
                         hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              <h3 className="font-semibold text-gray-900 mb-2">{project.name}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((t) => (
                  <span key={t} className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-full border border-blue-100">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 text-sm">
                <a href={project.link} className="text-blue-600 hover:underline font-medium">Live ↗</a>
                <a href={project.repo} className="text-gray-500 hover:text-gray-700">Repo ↗</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact ───────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto py-16 px-6 text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-3">Get in Touch</h2>
      <p className="text-gray-500 max-w-md mx-auto mb-6 leading-relaxed">
        Whether you have a role in mind, a project to collaborate on, or just want
        to say hello, feel free to reach out! I try to respond within a day or two.
      </p>
      <a
        href={`mailto:${ME.email}`}
        className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-medium
                   hover:bg-blue-700 active:bg-blue-800 transition-colors"
      >
        Send me an email
      </a>
      <div className="flex justify-center gap-6 mt-6 text-sm text-gray-500">
        <a href={ME.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">GitHub</a>
        <a href={ME.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">LinkedIn</a>
      </div>
    </section>
  );
}

// ── App ───────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <footer className="text-center py-6 text-sm text-gray-400 border-t border-gray-200">
        {ME.name} · {new Date().getFullYear()}
      </footer>
    </div>
  );
}