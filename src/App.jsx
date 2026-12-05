import { useState } from "react";
import "./App.css";

const mealSamples = [
  {
    name: "Sinigang na Baboy (1 bowl) + 1 cup White Rice",
    gi: "Medium-High GI (68)",
    carbs: "52g Carbs • 18g Protein",
    advice:
      "DOST-FNRI Tip: Swap half the white rice for extra kangkong & radish to slow glucose spike.",
  },
  {
    name: "Grilled Bangus + Ensaladang Talong + Brown Rice",
    gi: "Low GI (48)",
    carbs: "36g Carbs • 26g Protein",
    advice:
      "DOST-FNRI Tip: Balanced omega-3 and fiber profile—ideal for steady post-meal blood sugar.",
  },
  {
    name: "Chicken Adobo + Garlic Fried Rice",
    gi: "High GI (74)",
    carbs: "58g Carbs • 24g Protein",
    advice:
      "DOST-FNRI Tip: Portion rice to ½ cup and pair with steamed okra to lower glycemic load.",
  },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedMeal, setSelectedMeal] = useState(0);
  const [buildState, setBuildState] = useState("idle"); // idle | running | success

  const triggerBuild = () => {
    if (buildState === "running") return;
    setBuildState("running");
    setTimeout(() => {
      setBuildState("success");
    }, 1200);
  };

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
            <a href="#projects">Work</a>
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
            {/* MAIN INTRO CARD */}
            <div className="bento-card intro-card">
              <div className="top-badges">
                <span className="pill-live">
                  <span className="pulse-dot" /> Open to Internships
                </span>
                <span className="pill-muted">Taguig City, Metro Manila</span>
              </div>

              <h1>Leonard Rael J. Panergo</h1>
              <p className="headline">
                Web & Mobile Developer building{" "}
                <span>AI-grounded mobile apps</span> &{" "}
                <span>automated DevNet pipelines</span>.
              </p>
              <p className="sub-bio">
                BS Information Technology senior at the University of Santo
                Tomas (3× Dean's Lister). I specialize in React Native,
                full-stack PHP/Node.js systems, and Python CI/CD automation.
              </p>

              <div className="cta-row">
                <a href="#projects" className="btn-primary">
                  Explore Interactive Work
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

            {/* RIGHT BENTO STACK */}
            <div className="bento-side">
              <div className="bento-card stat-card">
                <span className="eyebrow">ACADEMIC STANDING</span>
                <strong>University of Santo Tomas</strong>
                <p>BS IT (Web & Mobile Dev) • Expected Jul 2027</p>
                <span className="accent-tag">3× Dean's Lister (2023–2026)</span>
              </div>

              <div className="bento-card stack-card">
                <span className="eyebrow">CORE ENGINEERING STACK</span>
                <div className="chip-grid">
                  <span>React / React Native</span>
                  <span>Python</span>
                  <span>Node.js & Express</span>
                  <span>PHP & Laravel</span>
                  <span>MySQL & Supabase</span>
                  <span>Jenkins & CCNA</span>
                </div>
              </div>
            </div>
          </section>

          {/* INTERACTIVE PROJECTS SECTION */}
          <section id="projects" className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">PROOF OF WORK</span>
                <h2>Featured Projects</h2>
              </div>
              <p>
                Click the interactive demos inside the cards to test the
                workflows.
              </p>
            </div>

            {/* PROJECT 1: BANTAYASUKAL + INTERACTIVE RAG SIMULATOR */}
            <article className="project-showcase">
              <div className="project-info">
                <div className="project-meta">
                  <span className="role-badge">
                    Project Manager & Full-Stack Dev
                  </span>
                  <span className="date-text">Jul 2026 – Present</span>
                </div>
                <h3>BantayAsukal</h3>
                <p className="project-tagline">
                  Diabetes Management & Filipino Meal Recognition Mobile
                  Application
                </p>
                <p className="project-summary">
                  Led 6-sprint Agile-Waterfall execution and system architecture
                  using React Native, Node.js (Express), and Supabase. Built a
                  Retrieval-Augmented Generation (RAG) pipeline pairing the
                  Gemini API with local DOST-FNRI nutrition datasets—validated
                  by health experts and 25 UAT participants.
                </p>

                <div className="tech-row">
                  <span>React Native</span>
                  <span>Node.js</span>
                  <span>Supabase</span>
                  <span>Gemini RAG</span>
                  <span>DOST-FNRI</span>
                </div>

                <a
                  href="https://github.com/noah214"
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  View Repository on GitHub ↗
                </a>
              </div>

              {/* INTERACTIVE PHONE SIMULATOR */}
              <div className="interactive-panel">
                <div className="panel-header">
                  <span className="panel-title">
                    Interactive RAG Meal Analyzer
                  </span>
                  <span className="panel-hint">Tap a meal</span>
                </div>

                <div className="meal-selector">
                  {mealSamples.map((meal, idx) => (
                    <button
                      key={meal.name}
                      type="button"
                      className={
                        selectedMeal === idx ? "meal-btn active" : "meal-btn"
                      }
                      onClick={() => setSelectedMeal(idx)}
                    >
                      Meal 0{idx + 1}
                    </button>
                  ))}
                </div>

                <div className="phone-screen">
                  <div className="screen-top">
                    <span className="rag-chip">DOST-FNRI + GEMINI RAG</span>
                    <span className="gi-badge">
                      {mealSamples[selectedMeal].gi}
                    </span>
                  </div>
                  <h4>{mealSamples[selectedMeal].name}</h4>
                  <p className="macros">{mealSamples[selectedMeal].carbs}</p>
                  <div className="ai-note">
                    {mealSamples[selectedMeal].advice}
                  </div>
                </div>
              </div>
            </article>

            {/* PROJECT 2: CISCO DEVNET + INTERACTIVE PIPELINE SIMULATOR */}
            <article className="project-showcase">
              <div className="project-info">
                <div className="project-meta">
                  <span className="role-badge">Scrum Leader & Developer</span>
                  <span className="date-text">Nov 2026 – Present</span>
                </div>
                <h3>Cisco DevNet CI/CD Automation Pipeline</h3>
                <p className="project-tagline">
                  Automated Deployment Tracker & Webex Teams Alerting
                </p>
                <p className="project-summary">
                  Led an Agile Scrum team to automate commit validation and
                  deployment tracking. Connected GitHub Webhooks to Jenkinsfiles
                  and Python unit test suites to verify builds and post instant
                  status notifications to Webex Teams over HTTPS.
                </p>

                <div className="tech-row">
                  <span>Python</span>
                  <span>Jenkins</span>
                  <span>GitHub Webhooks</span>
                  <span>Webex REST API</span>
                  <span>CI/CD</span>
                </div>

                <a
                  href="https://github.com/noah214"
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  View Pipeline Source ↗
                </a>
              </div>

              {/* INTERACTIVE CI/CD TERMINAL */}
              <div className="interactive-panel terminal-panel">
                <div className="panel-header">
                  <span className="panel-title">
                    Live Webhook → Jenkins Demo
                  </span>
                  <button
                    type="button"
                    className="run-btn"
                    onClick={triggerBuild}
                    disabled={buildState === "running"}
                  >
                    {buildState === "running"
                      ? "Running..."
                      : "▶ Simulate Git Push"}
                  </button>
                </div>

                <div className="terminal-body">
                  <p className="cmd">
                    $ git push origin feature/api-validation
                  </p>
                  {buildState === "idle" && (
                    <p className="muted-log">
                      Waiting for GitHub Webhook event... Click “Simulate Git
                      Push”.
                    </p>
                  )}
                  {buildState === "running" && (
                    <>
                      <p className="log-line">
                        [Webhook] POST /github-webhook (200 OK)
                      </p>
                      <p className="log-line">
                        [Jenkins] Running pytest unit suite...
                      </p>
                    </>
                  )}
                  {buildState === "success" && (
                    <>
                      <p className="log-line">
                        [Webhook] POST /github-webhook (200 OK)
                      </p>
                      <p className="log-line">
                        [Jenkins] 14/14 Python unit tests passed (1.1s)
                      </p>
                      <p className="log-success">
                        [Webex API] Notification delivered to #devnet-builds
                        over HTTPS ✓
                      </p>
                    </>
                  )}
                </div>
              </div>
            </article>

            {/* PROJECT 3: CRAFTSBYEANNE */}
            <article className="project-card-compact">
              <div>
                <div className="project-meta">
                  <span className="role-badge">Backend Developer</span>
                  <span className="date-text">Aug 2025 – May 2026</span>
                </div>
                <h3>CraftsByEanne E-Commerce Platform</h3>
                <p className="project-summary">
                  Co-authored the System Design Document (SDD) and architected a
                  normalized MySQL database alongside PHP backend logic
                  supporting product catalogs, authentication, and reliable
                  order checkout workflows.
                </p>
                <div className="tech-row">
                  <span>PHP</span>
                  <span>MySQL</span>
                  <span>System Design (SDD)</span>
                  <span>QA Debugging</span>
                </div>
              </div>

              <a
                href="https://github.com/noah214"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                GitHub ↗
              </a>
            </article>
          </section>

          {/* CERTIFICATIONS STRIP */}
          <section id="credentials" className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CERTIFICATIONS & TRAINING</span>
                <h2>Verified Credentials</h2>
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
                <span className="eyebrow">GET IN TOUCH</span>
                <h2>Let's build something together.</h2>
                <p>
                  Available for Web, Mobile, or DevNet engineering internships
                  in Metro Manila or remote.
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
