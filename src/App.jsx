import { useState } from "react";
import "./App.css";

const projects = [
  {
    title: "BantayAsukal",
    subtitle: "Mobile Diabetes & Filipino Nutrition Tracker",
    role: "Project Manager & Full-Stack Developer",
    period: "Jul 2026 – Present",
    impact:
      "Built a cross-platform mobile app that helps diabetic patients track blood glucose and analyze Filipino meals. Engineered a Retrieval-Augmented Generation (RAG) API combining Gemini with DOST-FNRI nutrition datasets—validated by health professionals and 25 UAT testers.",
    stack: ["React Native", "Node.js", "Express", "Supabase", "Gemini RAG"],
    imageSrc: "/images/bantayasukal.png",
    imageAlt: "BantayAsukal mobile application interface screenshot",
    placeholderLabel: "public/images/bantayasukal.png (Mobile App Screenshot)",
    repoUrl: "https://github.com/noah214",
    repoLabel: "View Source on GitHub",
  },
  {
    title: "Automated CI/CD & Webex Alerting Pipeline",
    subtitle: "Cisco DevNet Release Validation Workflow",
    role: "Scrum Leader & Developer",
    period: "Nov 2026 – Present",
    impact:
      "Eliminated manual build checks by connecting GitHub Webhooks to Jenkins and automated Python unit tests. Every pull request triggers test validation and posts real-time pass/fail deployment alerts directly to Webex Teams over HTTPS.",
    stack: ["Python", "Jenkins", "GitHub Webhooks", "Webex REST API", "CI/CD"],
    imageSrc: "/images/devnet-pipeline.png",
    imageAlt: "Jenkins pipeline and Webex Teams notification screenshot",
    placeholderLabel:
      "public/images/devnet-pipeline.png (Jenkins / Webex Screenshot)",
    repoUrl: "https://github.com/noah214",
    repoLabel: "View Pipeline Repo",
  },
  {
    title: "CraftsByEanne E-Commerce Platform",
    subtitle: "Full-Stack Storefront & Order Management System",
    role: "Backend Developer",
    period: "Aug 2025 – May 2026",
    impact:
      "Designed a normalized MySQL relational database and PHP backend powering product catalogs, user authentication, and order checkout. Resolved critical query bottlenecks and cart defects alongside QA teammates to ensure reliable transactions.",
    stack: ["PHP", "MySQL", "Database Design", "REST APIs"],
    imageSrc: "/images/craftsbyeanne.png",
    imageAlt: "CraftsByEanne web storefront and checkout screenshot",
    placeholderLabel:
      "public/images/craftsbyeanne.png (Web Storefront Screenshot)",
    repoUrl: "https://github.com/noah214",
    repoLabel: "View Repository",
  },
];

function ProjectImage({ src, alt, placeholderLabel }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="media-frame">
      <div className="window-bar">
        <span className="dot red" />
        <span className="dot yellow" />
        <span className="dot green" />
        <span className="window-caption">{alt}</span>
      </div>

      {!failed ? (
        <img
          src={src}
          alt={alt}
          className="project-img"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="img-placeholder">
          <span className="placeholder-badge">SCREENSHOT SLOT</span>
          <p>{placeholderLabel}</p>
          <small>
            Drop your image into this path and push to display automatically
          </small>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <div className="bg-glow" aria-hidden="true" />

      <div className="container">
        {/* NAVBAR */}
        <header className="navbar">
          <a href="#top" className="logo">
            <span className="logo-mark">LP</span>
            <span>leonard.dev</span>
          </a>

          <nav className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#credentials">Credentials</a>
            <a href="#contact">Contact</a>
            <button
              type="button"
              className="theme-btn"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? "☀ Light" : "☾ Dark"}
            </button>
          </nav>
        </header>

        {/* BENTO HERO */}
        <main id="top">
          <section className="bento-hero">
            <div className="bento-card intro-card">
              <div className="top-badges">
                <span className="pill-live">
                  <span className="pulse-dot" /> Open to Software & DevNet
                  Internships
                </span>
                <span className="pill-muted">Taguig City, Metro Manila</span>
              </div>

              <h1>Leonard Rael J. Panergo</h1>
              <p className="headline">
                Software & Mobile Developer building{" "}
                <span>full-stack applications</span> and{" "}
                <span>automated CI/CD pipelines</span>.
              </p>
              <p className="sub-bio">
                4th-year BS Information Technology student at the University of
                Santo Tomas (3× Dean's Lister). Experienced in React Native,
                PHP/Node.js backend systems, relational databases, and Python
                automation.
              </p>

              <div className="cta-row">
                <a href="#projects" className="btn-primary">
                  View Selected Projects
                </a>
                <a
                  href="https://github.com/noah214"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://linkedin.com/in/leonard-panergo-88b996363"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            <div className="bento-side">
              <div className="bento-card stat-card">
                <span className="eyebrow">EDUCATION</span>
                <strong>University of Santo Tomas</strong>
                <p>BS IT (Web & Mobile Dev) • Graduating July 2027</p>
                <span className="accent-tag">3× Dean's Lister (2023–2026)</span>
              </div>

              <div className="bento-card stack-card">
                <span className="eyebrow">CORE TECHNICAL STACK</span>
                <div className="chip-grid">
                  <span>React & React Native</span>
                  <span>Python</span>
                  <span>Node.js & Express</span>
                  <span>PHP & Laravel</span>
                  <span>MySQL & Supabase</span>
                  <span>Jenkins & Cisco CCNA</span>
                </div>
              </div>
            </div>
          </section>

          {/* PROJECTS SECTION WITH SCREENSHOT FRAMES */}
          <section id="projects" className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">ENGINEERING WORK</span>
                <h2>Selected Projects</h2>
              </div>
              <p>
                Systems built across mobile development, CI/CD automation, and
                full-stack web.
              </p>
            </div>

            <div className="projects-stack">
              {projects.map((project) => (
                <article key={project.title} className="project-showcase">
                  <div className="project-info">
                    <div className="project-meta">
                      <span className="role-badge">{project.role}</span>
                      <span className="date-text">{project.period}</span>
                    </div>

                    <h3>{project.title}</h3>
                    <p className="project-tagline">{project.subtitle}</p>
                    <p className="project-summary">{project.impact}</p>

                    <div className="tech-row">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      {project.repoLabel} ↗
                    </a>
                  </div>

                  <ProjectImage
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    placeholderLabel={project.placeholderLabel}
                  />
                </article>
              ))}
            </div>
          </section>

          {/* CERTIFICATIONS */}
          <section id="credentials" className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CREDENTIALS</span>
                <h2>Certifications & Training</h2>
              </div>
            </div>

            <div className="cert-grid">
              <div className="bento-card">
                <span className="cert-year">2026</span>
                <h4>CCNA: Enterprise Networking, Security, and Automation</h4>
                <p>Cisco Networking Academy</p>
              </div>
              <div className="bento-card">
                <span className="cert-year">2026</span>
                <h4>Python Essentials 1</h4>
                <p>Cisco Networking Academy</p>
              </div>
              <div className="bento-card">
                <span className="cert-year">2026</span>
                <h4>Laravel From Scratch</h4>
                <p>Packt</p>
              </div>
              <div className="bento-card">
                <span className="cert-year">In Progress</span>
                <h4>Cisco DevNet Associate</h4>
                <p>Cisco Networking Academy (plus CCNA Intro 2025)</p>
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" className="section">
            <div className="contact-banner">
              <div>
                <span className="eyebrow">CONTACT</span>
                <h2>Interested in working together?</h2>
                <p>
                  Available for Software Engineering, Web/Mobile, or DevNet
                  internships in Metro Manila or hybrid/remote setups.
                </p>
              </div>

              <div className="contact-actions">
                <a
                  href="mailto:leonardpanergo@gmail.com"
                  className="btn-primary"
                >
                  leonardpanergo@gmail.com
                </a>
                <a
                  href="https://linkedin.com/in/leonard-panergo-88b996363"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://github.com/noah214"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  GitHub ↗
                </a>
                <a href="tel:+639673404364" className="btn-ghost">
                  +63 967 340 4364
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <span>© {new Date().getFullYear()} Leonard Rael J. Panergo</span>
          <span>Manila, Philippines • React + Vite</span>
        </footer>
      </div>
    </div>
  );
}
