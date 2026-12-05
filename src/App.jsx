import { useState } from "react";
import "./App.css";

const projects = [
  {
    title: "BantayAsukal",
    subtitle: "Diabetes Management & Filipino Meal Recognition Mobile App",
    role: "Project Manager & Full-Stack Developer",
    period: "Jul 2026 – Present",
    summary:
      "Built a cross-platform mobile health app powered by a Retrieval-Augmented Generation (RAG) pipeline combining the Gemini API with local DOST-FNRI nutrition datasets. Validated with health experts and tested across 25 UAT participants.",
    stack: [
      "React Native",
      "Node.js",
      "Express",
      "Supabase",
      "Gemini API",
      "RAG",
    ],
    repoUrl: "https://github.com/noah214",
    metrics: "25 UAT Users • 6-Sprint Agile-Waterfall",
  },
  {
    title: "Cisco DevNet CI/CD Automation Pipeline",
    subtitle: "Automated Deployment Tracker & Real-Time Build Alerting",
    role: "Scrum Leader & Developer",
    period: "Nov 2026 – Present",
    summary:
      "Engineered an automated CI/CD workflow linking GitHub Webhooks, Jenkinsfiles, and Python unit test suites to validate incoming commits and deliver real-time deployment alerts to Webex Teams over HTTPS.",
    stack: ["Python", "Jenkins", "GitHub Webhooks", "Webex REST API", "CI/CD"],
    repoUrl: "https://github.com/noah214",
    metrics: "Automated Unit Testing • HTTPS Webhooks",
  },
  {
    title: "CraftsByEanne",
    subtitle: "Full-Stack E-Commerce Platform & Order Management System",
    role: "Backend Developer",
    period: "Aug 2025 – May 2026",
    summary:
      "Co-authored the System Design Document (SDD) and architected a normalized MySQL relational schema alongside PHP backend services for product catalogs, authentication, and checkout workflows.",
    stack: ["PHP", "MySQL", "System Design", "REST"],
    repoUrl: "https://github.com/noah214",
    metrics: "Normalized MySQL • End-to-End Checkout",
  },
];

const credentials = [
  {
    title: "BS in Information Technology — Web & Mobile Development",
    org: "University of Santo Tomas (UST), Manila",
    detail:
      "Dean's Lister (AY 2023–2024, 2024–2025, 2025–2026) • Expected July 2027",
  },
  {
    title: "CCNA: Enterprise Networking, Security, and Automation",
    org: "Cisco Networking Academy",
    detail: "Issued 2026 (plus CCNA: Introduction to Networks, 2025)",
  },
  {
    title: "Python Essentials 1 & Cisco DevNet Associate",
    org: "Cisco Networking Academy",
    detail: "Python Certified (2026) • DevNet Associate (In Progress)",
  },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "shell dark" : "shell light"}>
      <div className="wrapper">
        {/* TOP NAV */}
        <header className="topbar">
          <a href="#top" className="brand">
            <span className="brand-dot" />
            leonardpanergo
          </a>

          <nav className="nav">
            <a href="#projects">Projects</a>
            <a href="#proof">Credentials</a>
            <a href="#contact">Contact</a>
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle color theme"
            >
              {darkMode ? "Light" : "Dark"}
            </button>
          </nav>
        </header>

        {/* HERO: 5-SECOND CLARITY (WHO, WHAT, WHERE) */}
        <main id="top">
          <section className="hero">
            <div className="meta-row">
              <span className="location-pill">
                Taguig City, Metro Manila, Philippines
              </span>
              <span className="status-pill">Open to Internships</span>
            </div>

            <h1>Leonard Rael J. Panergo</h1>
            <p className="role-headline">
              Web & Mobile Developer • BS IT Senior at UST
            </p>

            <p className="bio">
              I build full-stack web applications, React Native mobile apps with
              grounded AI pipelines, and automated Python/Jenkins DevNet
              workflows. Focused on clean architecture, reliable databases, and
              measurable user outcomes.
            </p>

            <div className="core-stack">
              <span>React & React Native</span>
              <span>Python</span>
              <span>Node.js</span>
              <span>PHP & Laravel</span>
              <span>MySQL & Supabase</span>
              <span>Cisco DevNet</span>
            </div>

            <div className="hero-links">
              <a
                href="https://github.com/noah214"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                GitHub →
              </a>
              <a
                href="https://linkedin.com/in/leonard-panergo-88b996363"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                LinkedIn
              </a>
              <a
                href="mailto:leonardpanergo@gmail.com"
                className="btn-secondary"
              >
                Email Me
              </a>
            </div>
          </section>

          {/* PROJECTS: PROOF OF WORK */}
          <section id="projects" className="section">
            <div className="section-head">
              <h2>Selected Projects</h2>
              <p>Production & capstone engineering work</p>
            </div>

            <div className="project-list">
              {projects.map((project) => (
                <article key={project.title} className="project-row">
                  <div className="project-main">
                    <div className="project-title-row">
                      <h3>{project.title}</h3>
                      <span className="period">{project.period}</span>
                    </div>
                    <p className="project-sub">{project.subtitle}</p>
                    <p className="project-role">{project.role}</p>
                    <p className="project-desc">{project.summary}</p>

                    <div className="project-footer">
                      <div className="tags">
                        {project.stack.map((tech) => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="repo-link"
                      >
                        Source / GitHub ↗
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* EDUCATION & CERTIFICATIONS */}
          <section id="proof" className="section">
            <div className="section-head">
              <h2>Education & Certifications</h2>
              <p>Academic honors & industry credentials</p>
            </div>

            <div className="cred-list">
              {credentials.map((item) => (
                <div key={item.title} className="cred-item">
                  <div>
                    <h3>{item.title}</h3>
                    <p className="cred-org">{item.org}</p>
                  </div>
                  <span className="cred-detail">{item.detail}</span>
                </div>
              ))}
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" className="section contact-box">
            <h2>Contact</h2>
            <p className="contact-text">
              Looking for a Web, Mobile, or DevNet engineering intern? Reach out
              directly—I respond within 24 hours.
            </p>

            <div className="contact-grid">
              <a
                href="mailto:leonardpanergo@gmail.com"
                className="contact-card"
              >
                <span className="contact-label">Email</span>
                <strong>leonardpanergo@gmail.com</strong>
              </a>

              <a
                href="https://linkedin.com/in/leonard-panergo-88b996363"
                target="_blank"
                rel="noreferrer"
                className="contact-card"
              >
                <span className="contact-label">LinkedIn</span>
                <strong>in/leonard-panergo</strong>
              </a>

              <a
                href="https://github.com/noah214"
                target="_blank"
                rel="noreferrer"
                className="contact-card"
              >
                <span className="contact-label">GitHub</span>
                <strong>github.com/noah214</strong>
              </a>

              <a href="tel:+639673404364" className="contact-card">
                <span className="contact-label">Phone</span>
                <strong>+63 967 340 4364</strong>
              </a>
            </div>
          </section>
        </main>

        <footer className="footer">
          <span>Leonard Rael J. Panergo • Manila, Philippines</span>
          <span>Built with React & Vite</span>
        </footer>
      </div>
    </div>
  );
}
