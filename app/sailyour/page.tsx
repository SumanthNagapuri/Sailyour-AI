"use client";

export default function NaviPrepCaseStudy() {
  return (
    <>
      {/* ── NAV ───────────────────────────────────────────── */}
      <nav className="nav">
        <a href="/" className="nav-logo">
          <span className="nav-logo-dot" />
          YourStudio
        </a>
        <ul className="nav-links">
          <li><a href="#overview">Overview</a></li>
          <li><a href="#screens">Screens</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#process">Process</a></li>
          <li><a href="#results">Results</a></li>
        </ul>
        <a href="#contact" className="nav-cta">Get in touch</a>
      </nav>

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="hero">
        <div className="fade-up">
          <h1 className="hero-title">
            Sailyour —<br />
            <em>AI-Powered</em><br />
            Interview Prep
          </h1>
          <p className="hero-desc">
            We designed and built Sailyour, a full-stack SaaS platform that
            helps educational institutions conduct AI-driven mock interviews,
            evaluate student performance, and generate actionable insights for
            placement teams.
          </p>
        </div>
        <div className="hero-visual fade-up fade-up-delay-2">
          <div className="hero-img-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/dashboard1.png"
              alt="Sailyour Dashboard showing student profile with AI scores"
            />
          </div>
          <div className="hero-badge">
            <div className="hero-badge-icon">🎯</div>
            <div className="hero-badge-text">
              <span className="hero-badge-num">7,265</span>
              <span className="hero-badge-sub">Students onboarded</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ──────────────────────────────────────── */}
      <hr className="full-divider" />
      <section className="section" id="overview">
        <div className="overview-grid">
          <div className="overview-text fade-up">
            <p className="section-tag">Overview</p>
            <h2 className="section-title">
              Preparing students for <em>real-world</em> hiring
            </h2>
            <p className="section-lead">
              Sailyour is an AI-driven interview preparation platform designed
              for colleges and universities. It automates mock interviews,
              assesses communication and soft skills using computer vision, and
              gives placement officers a bird's-eye view of cohort readiness.
            </p>
          </div>
          <div className="overview-cards">
            {[
              { icon: "🎓", label: "Industry", value: "EdTech / HRTech" },
              { icon: "🏛️", label: "Target Users", value: "Colleges & Universities" },
              { icon: "🤖", label: "Core Tech", value: "AI Video Analysis" },
              { icon: "📊", label: "Primary Goal", value: "Placement Readiness" },
            ].map((c) => (
              <div className="overview-card" key={c.label}>
                <div className="overview-card-icon">{c.icon}</div>
                <div className="overview-card-label">{c.label}</div>
                <div className="overview-card-value">{c.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCREENS ───────────────────────────────────────── */}
      <section className="screens-section" id="screens">
        <div className="screens-header">
          <div>
            <p className="section-tag">Product Screens</p>
            <h2 className="section-title">
              Designed for <em>clarity</em>
            </h2>
          </div>
          <p style={{ fontSize: "0.875rem", color: "var(--gray-400)", maxWidth: 280, textAlign: "right" }}>
            Three primary views built for admins, students, and AI assessors.
          </p>
        </div>

        <div className="screens-grid">
          {/* Full-width — AI interview */}
          <div className="screen-card screen-card-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="screen-card-img"
              src="/interview.png"
              alt="NaviPrep live AI interview screen with avatar and video controls"
            />
            <div className="screen-card-footer">
              <span className="screen-card-name">Live AI Interview Session</span>
              <span className="screen-card-tag">Student View</span>
            </div>
          </div>

          {/* Admin dashboard */}
          <div className="screen-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="screen-card-img"
              src="/admin.png"
              alt="NaviPrep admin panel showing student list and statistics"
            />
            <div className="screen-card-footer">
              <span className="screen-card-name">Admin Dashboard</span>
              <span className="screen-card-tag">Admin View</span>
            </div>
          </div>

          {/* Student profile */}
          <div className="screen-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="screen-card-img"
              src="/Dashboard.png"
              alt="Sailyour student profile with radar chart and AI score"
            />
            <div className="screen-card-footer">
              <span className="screen-card-name">Student Profile & Scores</span>
              <span className="screen-card-tag">Placement View</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────────── */}
      <section className="features-section" id="features">
        <div className="features-inner">
          <div className="features-header">
            <p className="section-tag">Key Features</p>
            <h2 className="section-title">
              Everything a placement team <em>needs</em>
            </h2>
            <p className="section-lead">
              Six core modules working together to automate the entire
              interview-to-insight pipeline.
            </p>
          </div>
          <div className="features-grid">
            {[
              {
                icon: "🎥",
                title: "AI Video Interviews",
                desc: "Students conduct live video interviews with an AI interviewer avatar. The system asks contextual follow-up questions and adapts to responses in real time.",
              },
              {
                icon: "📡",
                title: "Computer Vision Scoring",
                desc: "The AI analyses posture, eye contact, confidence markers, and facial micro-expressions to generate a multidimensional professionalism score.",
              },
              {
                icon: "🕸️",
                title: "Skill Radar Charts",
                desc: "Each student receives a spider/radar chart across six dimensions: Professionalism, Attitude, Creativity, Communication, Leadership, Teamwork, and Sociability.",
              },
              {
                icon: "📋",
                title: "Project Manager Score",
                desc: "A composite management-readiness score presented as a gauge chart, benchmarked against domain averages for instant comparison.",
              },
              {
                icon: "📊",
                title: "Admin Analytics Panel",
                desc: "Placement officers see cohort-level stats: total students, interviews conducted, pending requests, and aggregate score distributions — all in one place.",
              },
              {
                icon: "📝",
                title: "AI Interview Summary",
                desc: "Each session ends with a structured AI-generated summary covering strengths, red flags, and coaching recommendations the student can act on immediately.",
              },
            ].map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <p className="feature-title">{f.title}</p>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTION ──────────────────────────────────────── */}
      <section className="solution-section" id="solution">
        <p className="section-tag">Our Solution</p>
        <h2 className="section-title">
          From chaos to <em>clarity</em>
        </h2>
        <div className="solution-grid">
          <div className="solution-img-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/admin.png" alt="NaviPrep admin panel with student management" />
          </div>
          <div className="solution-points">
            <p style={{ fontSize: "0.95rem", lineHeight: 1.75, color: "var(--gray-600)", marginBottom: 8 }}>
              We architected NaviPrep as a three-layer platform — a student-facing
              interview app, an AI analysis engine, and an admin intelligence
              layer — all connected via a real-time API backbone.
            </p>
            {[
              {
                icon: "⚡",
                title: "Real-time evaluation pipeline",
                desc: "Video frames are streamed to the AI engine mid-interview. Scores update live so admins see results the moment a session ends.",
              },
              {
                icon: "🧩",
                title: "Modular domain system",
                desc: "Institutions can configure domain-specific question banks (Tech, Management, Finance) and profile types, keeping assessments relevant per cohort.",
              },
              {
                icon: "📤",
                title: "Bulk student management",
                desc: "Admins can import hundreds of students via CSV, assign them to batches, and track completion status from a single dashboard view.",
              },
              {
                icon: "🔒",
                title: "Session integrity controls",
                desc: "Anti-refresh guards and camera/mic state monitoring ensure data integrity throughout each interview session.",
              },
            ].map((s) => (
              <div className="solution-point" key={s.title}>
                <div className="solution-point-icon">{s.icon}</div>
                <div>
                  <p className="solution-point-title">{s.title}</p>
                  <p className="solution-point-desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTS ───────────────────────────────────────── */}
      <section className="results-section" id="results">
        <div className="results-inner">
          <div className="results-header">
            <p className="section-tag">Results</p>
            <h2 className="section-title">
              Numbers that <em>speak</em>
            </h2>
          </div>
          <div className="results-grid">
            {[
              { num: "7,265", suffix: "", label: "Students onboarded" },
              { num: "3,671", suffix: "", label: "Interviews conducted" },
              { num: "94", suffix: "%", label: "Completion rate" },
              { num: "4.8", suffix: "×", label: "Faster evaluations" },
            ].map((r) => (
              <div className="result-stat" key={r.label}>
                <p className="result-num">
                  {r.num}<span>{r.suffix}</span>
                </p>
                <p className="result-label">{r.label}</p>
              </div>
            ))}
          </div>
          <div className="results-quote">
            <span className="results-quote-mark">"</span>
            <p className="results-quote-text">
              Sailyour transformed how we prepare students for campus placements.
              What used to take our team weeks of manual scheduling now runs
              itself. The AI scores are surprisingly accurate — hiring partners
              have noticed the improvement in candidate quality.
            </p>
          </div>
        </div>
      </section>

      {/* ── TAKEAWAYS ─────────────────────────────────────── */}
      <section className="takeaways-section">
        <p className="section-tag">Key Learnings</p>
        <h2 className="section-title">
          What we took <em>away</em>
        </h2>
        <div className="takeaways-grid">
          {[
            {
              n: "01",
              title: "AI scoring needs human calibration loops",
              desc: "We found that the initial CV model needed calibration against human raters for cultural and contextual nuance. Building a feedback mechanism where placement officers could flag anomalies dramatically improved score reliability.",
            },
            {
              n: "02",
              title: "Admin trust comes from transparency",
              desc: "Placement officers were initially sceptical of AI scores. Showing the breakdown — exactly which behaviours triggered which scores — built trust faster than any aggregate number ever could.",
            },
            {
              n: "03",
              title: "Simplicity beats feature density for students",
              desc: "Early prototypes had too many controls in the interview UI. Stripping back to three buttons (end call, mute camera, mute mic) reduced drop-off significantly and improved focus.",
            },
            {
              n: "04",
              title: "Offline resilience is non-negotiable in tier-2 colleges",
              desc: "Connectivity issues in smaller colleges required us to build local buffering for video and graceful degradation paths — a constraint we hadn't anticipated in the initial architecture.",
            },
          ].map((tk) => (
            <div className="takeaway-card" key={tk.n}>
              <p className="takeaway-num">{tk.n}</p>
              <p className="takeaway-title">{tk.title}</p>
              <p className="takeaway-desc">{tk.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section className="cta-section" id="contact">
        <div className="cta-inner">
          <p className="section-tag" style={{ textAlign: "center" }}>Work with us</p>
          <h2 className="section-title">
            Ready to build something <em>remarkable</em>?
          </h2>
          <p className="section-lead" style={{ textAlign: "center" }}>
            We design and build AI-powered products that solve real problems.
            If you have a platform idea, let's talk.
          </p>
          <div className="cta-buttons">
            <a href="mailto:hello@yourstudio.com" className="btn-primary">
              Start a project →
            </a>
            <a href="#screens" className="btn-secondary">
              See more work
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────── */}
      <footer className="footer">
        <a href="/" className="footer-brand">
          <span className="nav-logo-dot" />
          YourStudio
        </a>
        <p className="footer-copy">
          © {new Date().getFullYear()} YourStudio. All rights reserved.
        </p>
        <ul className="footer-links">
          <li><a href="#">Privacy</a></li>
          <li><a href="#">Terms</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </footer>
    </>
  );
}
