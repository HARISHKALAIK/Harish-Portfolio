import { useState } from "react";

function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Cabinet+Grotesk:wght@300;400;500;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,700;1,300;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');

        .ab-section {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background: #f8f5f0;
          position: relative;
          overflow: hidden;
        }

        /* Warm grain texture */
        .ab-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
          opacity: 0.4;
        }

        /* Large decorative number */
        .ab-deco-num {
          position: absolute;
          top: -20px;
          right: -20px;
          font-family: 'Fraunces', serif;
          font-size: 280px;
          font-weight: 700;
          color: rgba(0,0,0,0.03);
          line-height: 1;
          pointer-events: none;
          user-select: none;
          z-index: 0;
        }

        /* Left accent bar */
        .ab-accent-bar {
          width: 4px;
          border-radius: 2px;
          background: linear-gradient(180deg, #c9a96e, #e8c99a, #c9a96e);
          flex-shrink: 0;
          align-self: stretch;
          min-height: 100%;
        }

        /* Tag pill */
        .ab-tag {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 16px;
          background: #1a1a2e;
          color: #c9a96e;
          border-radius: 50px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
        }
        .ab-tag-dot {
          width: 6px; height: 6px;
          background: #c9a96e;
          border-radius: 50%;
          animation: tagBlink 2s ease-in-out infinite;
        }
        @keyframes tagBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        /* Main heading */
        .ab-heading {
          font-family: 'Fraunces', serif;
          font-size: clamp(3rem, 7vw, 5.5rem);
          font-weight: 700;
          color: #1a1a2e;
          line-height: 1.0;
          letter-spacing: -2px;
        }
        .ab-heading em {
          font-style: italic;
          color: #c9a96e;
        }

        /* Body text */
        .ab-body {
          font-size: 16px;
          color: #6b6b7b;
          line-height: 1.9;
          font-weight: 400;
        }
        .ab-body strong {
          color: #1a1a2e;
          font-weight: 600;
        }

        /* Info grid */
        .ab-info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: rgba(0,0,0,0.08);
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(0,0,0,0.08);
        }
        .ab-info-cell {
          background: #fff;
          padding: 20px 22px;
          transition: background 0.2s;
        }
        .ab-info-cell:hover { background: #fdf9f3; }
        .ab-info-cell-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #c9a96e;
          margin-bottom: 5px;
        }
        .ab-info-cell-val {
          font-size: 14px;
          font-weight: 600;
          color: #1a1a2e;
        }

        /* Stat numbers */
        .ab-stats {
          display: flex;
          gap: 0;
        }
        .ab-stat {
          flex: 1;
          padding: 28px 20px;
          border-right: 1px solid rgba(0,0,0,0.07);
          text-align: center;
        }
        .ab-stat:last-child { border-right: none; }
        .ab-stat-num {
          font-family: 'Fraunces', serif;
          font-size: 3rem;
          font-weight: 700;
          color: #1a1a2e;
          line-height: 1;
          display: block;
        }
        .ab-stat-label {
          font-size: 11px;
          color: #9999aa;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-top: 6px;
          font-weight: 500;
        }

        /* Timeline */
        .ab-timeline {
          position: relative;
          padding-left: 28px;
        }
        .ab-timeline::before {
          content: '';
          position: absolute;
          left: 0; top: 8px; bottom: 8px;
          width: 1px;
          background: linear-gradient(180deg, #c9a96e, rgba(201,169,110,0.1));
        }
        .ab-timeline-item {
          position: relative;
          margin-bottom: 32px;
        }
        .ab-timeline-item:last-child { margin-bottom: 0; }
        .ab-timeline-dot {
          position: absolute;
          left: -33px; top: 6px;
          width: 10px; height: 10px;
          border-radius: 50%;
          background: #c9a96e;
          border: 2px solid #f8f5f0;
          box-shadow: 0 0 0 3px rgba(201,169,110,0.2);
        }
        .ab-timeline-year {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          color: #c9a96e;
          text-transform: uppercase;
          margin-bottom: 4px;
        }
        .ab-timeline-title {
          font-family: 'Fraunces', serif;
          font-size: 18px;
          font-weight: 600;
          color: #1a1a2e;
          margin-bottom: 4px;
        }
        .ab-timeline-sub {
          font-size: 13px;
          color: #9999aa;
          font-weight: 500;
        }

        /* Skills tags */
        .ab-skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .ab-skill-tag {
          padding: 7px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          background: #fff;
          color: #1a1a2e;
          border: 1px solid rgba(0,0,0,0.1);
          transition: all 0.2s;
          cursor: default;
        }
        .ab-skill-tag:hover {
          background: #1a1a2e;
          color: #c9a96e;
          border-color: #1a1a2e;
          transform: translateY(-2px);
        }

        /* Internship panel */
        .ab-intern-panel {
          background: #1a1a2e;
          border-radius: 20px;
          padding: 32px;
          position: relative;
          overflow: hidden;
        }
        .ab-intern-panel::before {
          content: '🏢';
          position: absolute;
          right: 24px; top: 20px;
          font-size: 64px;
          opacity: 0.08;
        }
        .ab-intern-company {
          font-family: 'Fraunces', serif;
          font-size: 26px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 4px;
        }
        .ab-intern-role {
          font-size: 14px;
          color: #c9a96e;
          font-weight: 600;
          letter-spacing: 1px;
          margin-bottom: 16px;
        }
        .ab-intern-body {
          font-size: 15px;
          color: rgba(255,255,255,0.55);
          line-height: 1.8;
        }
        .ab-intern-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 14px;
          background: rgba(34,197,94,0.15);
          border: 1px solid rgba(34,197,94,0.3);
          border-radius: 50px;
          font-size: 11px;
          font-weight: 700;
          color: #86efac;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        /* Expand section */
        .ab-extra {
          overflow: hidden;
          transition: max-height 0.55s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease;
          max-height: 0;
          opacity: 0;
        }
        .ab-extra.open {
          max-height: 1000px;
          opacity: 1;
        }

        /* Buttons */
        .ab-btn-dark {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 30px;
          background: #1a1a2e;
          color: #f8f5f0;
          border: none;
          border-radius: 50px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          letter-spacing: 0.3px;
          transition: all 0.25s;
          text-decoration: none;
        }
        .ab-btn-dark:hover {
          background: #2d2d4e;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(26,26,46,0.25);
        }

        .ab-btn-gold {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 30px;
          background: #c9a96e;
          color: #1a1a2e;
          border: none;
          border-radius: 50px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          letter-spacing: 0.3px;
          transition: all 0.25s;
          text-decoration: none;
        }
        .ab-btn-gold:hover {
          background: #b8954f;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(201,169,110,0.35);
        }

        .ab-expand-arrow {
          display: inline-block;
          transition: transform 0.35s ease;
        }
        .ab-expand-arrow.open { transform: rotate(180deg); }

        /* Divider */
        .ab-rule {
          border: none;
          border-top: 1px solid rgba(0,0,0,0.07);
          margin: 0;
        }
      `}</style>

      <section id="about" className="ab-section min-h-screen w-full py-24 px-6 md:px-20 relative">
        <div className="ab-deco-num">02</div>

        <div className="max-w-6xl mx-auto relative z-10">

          {/* Top tag */}
          <div style={{ marginBottom: "48px" }}>
            <span className="ab-tag">
              <span className="ab-tag-dot" />
              About Me
            </span>
          </div>

          {/* Two-column layout */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }} className="about-grid">

            {/* LEFT column */}
            <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>

              <div>
                <h2 className="ab-heading">
                  Building things<br />
                  that <em>matter.</em>
                </h2>
              </div>

              <p className="ab-body">
                I'm <strong>Harish K</strong> — a Full Stack Developer pursuing
                my <strong>MCA at Mepco Schlenk Engineering College</strong> (2023–2025),
                Sivakasi. My B.Sc. in Computer Science gave me the foundation;
                curiosity and obsession with craft keep me growing.
              </p>

              {/* Info grid */}
              <div className="ab-info-grid">
                <div className="ab-info-cell">
                  <div className="ab-info-cell-label">Degree</div>
                  <div className="ab-info-cell-val">MCA (2023–2025)</div>
                </div>
                <div className="ab-info-cell">
                  <div className="ab-info-cell-label">College</div>
                  <div className="ab-info-cell-val">Mepco Schlenk Engg.</div>
                </div>
                <div className="ab-info-cell">
                  <div className="ab-info-cell-label">Location</div>
                  <div className="ab-info-cell-val">Sivakasi, Tamil Nadu</div>
                </div>
                <div className="ab-info-cell">
                  <div className="ab-info-cell-label">Status</div>
                  <div className="ab-info-cell-val" style={{ color: "#22c55e" }}>✦ Open to Work</div>
                </div>
              </div>

              {/* Stats */}
              <div style={{ background: "#fff", borderRadius: "16px", border: "1px solid rgba(0,0,0,0.07)", overflow: "hidden" }}>
                <div className="ab-stats">
                  <div className="ab-stat">
                    <span className="ab-stat-num">2+</span>
                    <div className="ab-stat-label">Yrs Exp.</div>
                  </div>
                  <div className="ab-stat">
                    <span className="ab-stat-num">15+</span>
                    <div className="ab-stat-label">Projects</div>
                  </div>
                  <div className="ab-stat">
                    <span className="ab-stat-num">6</span>
                    <div className="ab-stat-label">Mo Intern</div>
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT column */}
            <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>

              {/* Timeline */}
              <div>
                <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "2.5px", textTransform: "uppercase", color: "#c9a96e", marginBottom: "24px" }}>Education Journey</p>
                <div className="ab-timeline">
                  <div className="ab-timeline-item">
                    <div className="ab-timeline-dot" />
                    <div className="ab-timeline-year">2023 – 2025</div>
                    <div className="ab-timeline-title">Master of Computer Applications</div>
                    <div className="ab-timeline-sub">Mepco Schlenk Engineering College, Sivakasi</div>
                  </div>
                  <div className="ab-timeline-item">
                    <div className="ab-timeline-dot" />
                    <div className="ab-timeline-year">2020 – 2023</div>
                    <div className="ab-timeline-title">B.Sc. Computer Science</div>
                    <div className="ab-timeline-sub">S.T. Hindu College</div>
                  </div>
                </div>
              </div>

              <hr className="ab-rule" />

              {/* Skills */}
              <div>
                <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "2.5px", textTransform: "uppercase", color: "#c9a96e", marginBottom: "16px" }}>Tech I Work With</p>
                <div className="ab-skill-tags">
                  {["Java", "Spring Boot", "React", "Node.js", "MySQL", "JavaScript", "HTML/CSS", "Flutter", "Bootstrap"].map(s => (
                    <span key={s} className="ab-skill-tag">{s}</span>
                  ))}
                </div>
              </div>

              {/* Expand: internship */}
              <div className={`ab-extra${showMore ? " open" : ""}`}>
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  <hr className="ab-rule" />

                  <div className="ab-intern-panel">
                    <div className="ab-intern-badge">✓ Completed</div>
                    <div className="ab-intern-company">Madusoft Solutions</div>
                    <div className="ab-intern-role">Full Stack Developer Intern · Coimbatore</div>
                    <p className="ab-intern-body">
                      Six months developing and maintaining web applications in a professional team. Sharpened skills in frontend and backend technologies, and learned the discipline of writing clean, maintainable production code.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", paddingTop: "4px" }}>
                <button
                  className="ab-btn-dark"
                  onClick={() => setShowMore(!showMore)}
                >
                  {showMore ? "Show Less" : "Read More"}
                  <span className={`ab-expand-arrow${showMore ? " open" : ""}`}>↓</span>
                </button>

                <a href="interncertificate.pdf" download className="ab-btn-gold">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Download Certificate
                </a>
              </div>

            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .about-grid {
              grid-template-columns: 1fr !important;
              gap: 40px !important;
            }
          }
        `}</style>
      </section>
    </>
  );
}

export default About;