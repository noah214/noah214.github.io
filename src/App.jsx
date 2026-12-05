import { useState } from "react";
import "./App.css";

const projects = [
  {
    id: "bantayasukal",
    tabLabel: "BantayAsukal",
    title: "BantayAsukal",
    tagline: "Diabetes Management Mobile Application",
    stack: "React Native • Node.js • Supabase • Gemini RAG",
    role: "Project Manager & Full-Stack Developer (Jul 2026 – Present)",
    description:
      "Mobile health platform integrating the Gemini API with local DOST-FNRI nutrition datasets via a RAG pipeline for grounded Filipino meal recognition. Validated with health experts and tested with 25 UAT participants.",
    repoUrl: "https://github.com/noah214",
    accent: "#f59e0b",
    preview: {
      badge: "MOBILE + AI RAG",
      heading: "BantayAsukal",
      sub: "Smart Glucose & Filipino Meal Tracker",
      stats: ["6-Sprint Agile-Waterfall", "DOST-FNRI Grounded", "25 UAT Users"],
      actions: ["Scan Meal", "Log Glucose"],
    },
  },
  {
    id: "devnet",
    tabLabel: "DevNet CI/CD",
    title: "Network & REST API Pipeline",
    tagline: "Automated CI/CD Deployment Tracker",
    stack: "Python • Jenkins • GitHub Webhooks • Webex API",
    role: "Scrum Leader & Developer (Nov 2026 – Present)",
    description:
      "Automated CI/CD pipeline connecting GitHub Webhooks, Jenkinsfiles, and Python unit tests to validate incoming commits and push real-time build notifications to Webex Teams over HTTPS.",
    repoUrl: "https://github.com/noah214",
    accent: "#0284c7",
    preview: {
      badge: "CISCO DEVNET",
      heading: "CI/CD Tracker",
      sub: "GitHub → Jenkins → Webex Teams Alerts",
      stats: ["Automated Unit Tests", "HTTPS Webhooks", "PR Code Reviews"],
      actions: ["View Pipeline", "Build Logs"],
    },
  },
  {
    id: "craftsbyeanne",
    tabLabel: "CraftsByEanne",
    title: "CraftsByEanne",
    tagline: "Full-Featured E-Commerce Platform",
    stack: "PHP • MySQL • System Design (SDD)",
    role: "Backend Developer (Aug 2025 – May 2026)",
    description:
      "Architected a normalized MySQL database and PHP backend logic supporting product catalogs, user authentication, and reliable order checkout workflows.",
    repoUrl: "https://github.com/noah214",
    accent: "#10b981",
    preview: {
      badge: "E-COMMERCE",
      heading: "CraftsByEanne",
      sub: "Handcrafted Goods Storefront & Checkout",
      stats: ["Normalized MySQL", "Auth & Cart", "QA Verified"],
      actions: ["Browse Catalog", "Checkout"],
    },
  },
  {
    id: "certifications",
    tabLabel: "Cisco & Credentials",
    title: "Networking & Dev Credentials",
    tagline: "UST BS IT (Dean’s Lister) & Cisco Certified",
    stack: "CCNA • Python Essentials • DevNet Associate",
    role: "University of Santo Tomas (Expected July 2027)",
    description:
      "3x Dean’s Lister specializing in Web & Mobile Development. Certified in CCNA: Enterprise Networking, Security & Automation, CCNA: Introduction to Networks, Python Essentials 1, and Laravel.",
    repoUrl: "https://linkedin.com/in/leonard-panergo-88b996363",
    accent: "#6366f1",
    preview: {
      badge: "VERIFIED CREDENTIALS",
      heading: "UST CICS • 4th Year",
      sub: "Web & Mobile Development Major",
      stats: ["3x Dean’s Lister", "2x Cisco CCNA", "DevNet In Progress"],
      actions: ["LinkedIn", "GitHub"],
    },
  },
];

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = projects[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="page">
      {/* TOP NAVIGATION & IDENTITY HEADER */}
      <header className="top-bar">
        <div className="brand">
          <div className="monogram">LP</div>
          <div className="identity">
            <h1>LEONARD PANERGO</h1>
            <p>Web & Mobile Dev Major from UST • Taguig City, Metro Manila</p>
          </div>
        </div>

        <nav className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* SECTION 1: // PROJECTS */}
      <main id="projects" className="projects-section">
        <h2 className="section-title">// PROJECTS</h2>

        <div className="showcase-card">
          {/* TOP SEGMENTED TABS */}
          <div className="tab-bar" role="tablist">
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                role="tab"
                aria-selected={idx === activeIndex}
                className={idx === activeIndex ? "tab-btn active" : "tab-btn"}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="tab-num">0{idx + 1}</span>
                <span className="tab-name">{proj.tabLabel}</span>
              </button>
            ))}
          </div>

          {/* MAIN SHOWCASE BODY */}
          <div className="showcase-body">
            {/* LEFT: VISUAL POSTCARD PREVIEW + ARROWS */}
            <div className="preview-area">
              <button
                className="arrow-btn"
                onClick={handlePrev}
                aria-label="Previous project"
              >
                ‹
              </button>

              <div
                className="postcard"
                style={{ "--card-accent": current.accent }}
              >
                <div className="postcard-top">
                  <span className="postcard-badge">
                    {current.preview.badge}
                  </span>
                  <span className="stamp">POST</span>
                </div>

                <div className="postcard-center">
                  <div className="sticker">
                    <h3>{current.preview.heading}</h3>
                    <p>{current.preview.sub}</p>
                  </div>

                  <div className="mock-buttons">
                    {current.preview.actions.map((act) => (
                      <span key={act} className="mock-btn">
                        {act}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="postcard-metrics">
                  {current.preview.stats.map((stat) => (
                    <span key={stat} className="metric-pill">
                      {stat}
                    </span>
                  ))}
                </div>
              </div>

              <button
                className="arrow-btn"
                onClick={handleNext}
                aria-label="Next project"
              >
                ›
              </button>
            </div>

            {/* RIGHT: DETAILS PANEL */}
            <div className="details-area">
              <div className="sticker-header">
                <h3>{current.title}</h3>
                <p className="tagline">{current.tagline}</p>
              </div>

              <span className="stack-pill">{current.stack}</span>
              <p className="role-line">{current.role}</p>
              <p className="desc">{current.description}</p>

              <a
                href={current.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-pill"
              >
                <span>Go to Repo</span>
                <span className="cta-arrows">»</span>
              </a>
            </div>
          </div>

          {/* PAGINATION DOTS */}
          <div className="dots-row">
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                aria-label={`Select ${proj.title}`}
                className={idx === activeIndex ? "dot active" : "dot"}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>
      </main>

      {/* SECTION 2: CONTACT */}
      <footer id="contact" className="contact-section">
        <div className="contact-inner">
          <div className="contact-copy">
            <p className="lead">The best ideas rarely happen in isolation.</p>
            <p className="sub">
              They begin with conversations, collaboration, and the courage to
              reach out. Whether you have a project in mind, an internship
              opportunity to share, or simply want to connect, I'd be glad to
              hear from you.
            </p>
          </div>

          <div className="contact-right">
            <h2 className="contact-heading">CONTACT</h2>
            <ul className="contact-list">
              <li>
                <a href="mailto:leonardpanergo@gmail.com">
                  leonardpanergo@gmail.com
                </a>
                <span>email</span>
              </li>
              <li>
                <a href="tel:+639673404364">+63 967 340 4364</a>
                <span>phone number</span>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/leonard-panergo-88b996363"
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/leonard-panergo-88b996363
                </a>
                <span>linkedin</span>
              </li>
              <li>
                <a
                  href="https://github.com/noah214"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/noah214
                </a>
                <span>github</span>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
