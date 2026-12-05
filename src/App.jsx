import { useState } from "react";
import "./App.css";

const projectsData = [
  {
    id: 1,
    title: "BantayAsukal — Diabetes Management Mobile App",
    role: "Project Manager & Full-Stack Developer",
    period: "July 2026 – Present",
    category: "Mobile & AI",
    highlights: [
      "Led Agile-Waterfall hybrid planning, 6-sprint execution, and system architecture using React Native, Node.js (Express), and Supabase.",
      "Integrated the Gemini API with local DOST-FNRI nutrition datasets and a RAG pipeline for grounded responses and Filipino meal recognition over REST APIs.",
      "Validated nutrition content with IT and health experts and conducted User Acceptance Testing (UAT) with 25 participants.",
    ],
    tech: [
      "React Native",
      "Node.js",
      "Express",
      "Supabase",
      "Gemini API",
      "RAG",
      "REST APIs",
    ],
  },
  {
    id: 2,
    title: "Network & REST API Automation Pipeline (Cisco DevNet)",
    role: "Scrum Leader & Developer",
    period: "November 2026 – Present",
    category: "DevNet & Automation",
    highlights: [
      "Led an Agile Scrum team to build an automated CI/CD deployment tracker integrating GitHub Webhooks, Jenkins, Python, and the Webex Teams REST API.",
      "Developed automated Python unit tests and Jenkinsfiles to validate incoming commits and trigger real-time build notifications over HTTPS.",
      "Enforced GitHub branching workflows and pull request code reviews across team branches.",
    ],
    tech: ["Python", "Jenkins", "GitHub Webhooks", "Webex REST API", "CI/CD"],
  },
  {
    id: 3,
    title: "CraftsByEanne E-Commerce Platform",
    role: "Backend Developer",
    period: "August 2025 – May 2026",
    category: "Web",
    highlights: [
      "Co-authored the System Design Document (SDD) and architected a normalized MySQL database alongside PHP backend logic for product catalogs, authentication, and checkout.",
      "Improved checkout reliability and query execution by resolving functional and database defects with QA teammates.",
    ],
    tech: ["PHP", "MySQL", "System Design", "Backend Architecture"],
  },
];

const skillGroups = [
  {
    label: "Languages",
    items: [
      "Python",
      "Java",
      "Kotlin",
      "PHP",
      "JavaScript",
      "SQL",
      "HTML5 / CSS3",
    ],
  },
  {
    label: "Frameworks & Mobile",
    items: [
      "React",
      "React Native (Expo)",
      "Laravel",
      "Android Studio",
      "ASP.NET",
    ],
  },
  {
    label: "Databases & APIs",
    items: ["MySQL", "MongoDB", "Firebase", "Supabase", "RESTful APIs", "JSON"],
  },
  {
    label: "DevNet, Tools & Networking",
    items: [
      "Python Automation",
      "Git & GitHub",
      "Unix / Linux",
      "Cisco Networking (CCNA)",
      "Figma",
    ],
  },
];

const certifications = [
  {
    name: "CCNA: Enterprise Networking, Security, and Automation",
    issuer: "Cisco",
    year: "2026",
  },
  { name: "Python Essentials 1", issuer: "Cisco", year: "2026" },
  { name: "Laravel From Scratch", issuer: "Packt", year: "2026" },
  { name: "CCNA: Introduction to Networks", issuer: "Cisco", year: "2025" },
  { name: "Cisco DevNet Associate", issuer: "Cisco", year: "In Progress" },
];

export default function App() {
  const [filter, setFilter] = useState("All");
  const [darkMode, setDarkMode] = useState(true);

  const categories = ["All", "Mobile & AI", "DevNet & Automation", "Web"];
  const filteredProjects =
    filter === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <nav className="navbar">
        <div className="nav-container">
          <a href="#top" className="logo">
            LP<span>.dev</span>
          </a>
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
            <button
              className="theme-btn"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle color theme"
            >
              {darkMode ? "Light" : "Dark"}
            </button>
          </div>
        </div>
      </nav>

      <main id="top" className="container">
        {/* HERO SECTION */}
        <header className="hero">
          <p className="badge">
            BS Information Technology — Web & Mobile Development
          </p>
          <h1>Leonard Rael J. Panergo</h1>
          <p className="subtitle">
            Full-Stack Web & Mobile Developer and Cisco DevNet practitioner
            building AI-assisted mobile apps, automated CI/CD pipelines, and
            scalable backend systems.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn primary">
              View Projects
            </a>
            <a
              href="https://github.com/noah214"
              target="_blank"
              rel="noreferrer"
              className="btn secondary"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/leonard-panergo-88b996363"
              target="_blank"
              rel="noreferrer"
              className="btn secondary"
            >
              LinkedIn
            </a>
          </div>
        </header>

        {/* PROJECTS SECTION */}
        <section id="projects" className="section">
          <div className="section-header">
            <h2>Featured Projects</h2>
            <div className="filter-group">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={
                    filter === cat ? "filter-btn active" : "filter-btn"
                  }
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="card project-card">
                <div className="project-top">
                  <span className="category-pill">{project.category}</span>
                  <span className="period">{project.period}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="role">{project.role}</p>
                <ul className="highlights">
                  {project.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <div className="tech-tags">
                  {project.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS SECTION */}
        <section id="skills" className="section">
          <h2>Technical Skills</h2>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div key={group.label} className="card skill-card">
                <h3>{group.label}</h3>
                <div className="tech-tags">
                  {group.items.map((skill) => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section id="education" className="section two-col">
          <div>
            <h2>Education</h2>
            <div className="card edu-card">
              <h3>University of Santo Tomas</h3>
              <p className="role">
                BS in Information Technology (Web & Mobile Development)
              </p>
              <p className="period">
                Manila, Philippines • Expected Graduation: July 2027
              </p>
              <p className="honor">
                Dean's Lister (AY 2023–2024, 2024–2025, 2025–2026)
              </p>
              <p className="coursework">
                <strong>Relevant Coursework:</strong> Web Systems &
                Technologies, Mobile Application Development, Database
                Management Systems, Data Structures & Algorithms, Network
                Administration, DevNet & Network Automation
              </p>
            </div>

            <div className="card edu-card" style={{ marginTop: "1rem" }}>
              <h3>Colegio de Santa Ana</h3>
              <p className="role">
                Senior High School — STEM Strand (High Honors)
              </p>
              <p className="period">
                Taguig, Philippines • Graduated July 2023
              </p>
            </div>
          </div>

          <div>
            <h2>Certifications</h2>
            <div className="card cert-card">
              <ul className="cert-list">
                {certifications.map((cert) => (
                  <li key={cert.name} className="cert-item">
                    <div>
                      <strong>{cert.name}</strong>
                      <span>{cert.issuer}</span>
                    </div>
                    <span className="cert-year">{cert.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section contact-section">
          <div className="card contact-card">
            <h2>Get In Touch</h2>
            <p>
              Open to software engineering, web & mobile development, and DevNet
              internship opportunities in Metro Manila or remote.
            </p>
            <div className="contact-links">
              <a href="mailto:leonardpanergo@gmail.com" className="btn primary">
                leonardpanergo@gmail.com
              </a>
              <a
                href="https://github.com/noah214"
                target="_blank"
                rel="noreferrer"
                className="btn secondary"
              >
                github.com/noah214
              </a>
              <a
                href="https://linkedin.com/in/leonard-panergo-88b996363"
                target="_blank"
                rel="noreferrer"
                className="btn secondary"
              >
                LinkedIn Profile
              </a>
            </div>
            <p className="location">
              Taguig City, Metro Manila, Philippines • +63 967-340-4364
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Leonard Rael J. Panergo. Built with React
          & Vite.
        </p>
      </footer>
    </div>
  );
}
