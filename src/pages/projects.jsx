function Projects() {
  const projects = [
    {
      number: "01",
      title: "College Website",
      tags: ["HTML", "CSS", "jQuery", "Responsive"],
      desc: "Developed a fully responsive college website with pages like Home, About, Courses, and Contact. Built with media queries for smooth adaptation across all screen sizes and devices.",
      link: "https://resplendent-rolypoly-f76704.netlify.app",
      emoji: "🎓",
    },
    {
      number: "02",
      title: "Restaurant Table Reservation",
      tags: ["React", "Spring Boot", "REST API", "Full Stack"],
      desc: "Full-stack reservation system allowing customers to book tables by selecting date, time, and guests. Modern React UI integrated with Spring Boot REST APIs for efficient management.",
      link: "https://magenta-kringle-5a9812.netlify.app",
      emoji: "🍽️",
    },
    {
      number: "03",
      title: "Coffee Website",
      tags: ["HTML", "CSS", "UI Design"],
      desc: "A café-themed website showcasing coffee products and varieties with Home, Menu, About, and Contact sections. Features a modern design with smooth navigation.",
      link: "https://magenta-kringle-5a9812.netlify.app",
      emoji: "☕",
    },
    {
      number: "04",
      title: "KTM Website Clone",
      tags: ["HTML", "CSS", "Responsive"],
      desc: "A KTM-themed website showcasing bike models and features with a bold orange-black design. Includes Home, Models, Gallery, and Contact sections with a responsive layout.",
      link: "https://reliable-valkyrie-f1db10.netlify.app",
      emoji: "🏍️",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;0,900;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

        .pj-section {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background: #f8f5f0;
          position: relative;
          overflow: hidden;
        }

        .pj-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
          opacity: 0.4;
        }

        .pj-deco-num {
          position: absolute;
          top: -40px; right: -10px;
          font-family: 'Fraunces', serif;
          font-size: 320px;
          font-weight: 900;
          color: rgba(0,0,0,0.03);
          line-height: 1;
          pointer-events: none;
          user-select: none;
          z-index: 0;
        }

        /* Tag badge — matches Skills */
        .pj-tag-badge {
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
        .pj-tag-dot {
          width: 6px; height: 6px;
          background: #c9a96e;
          border-radius: 50%;
          animation: pjBlink 2s ease-in-out infinite;
        }
        @keyframes pjBlink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
        }

        /* Heading — matches Skills */
        .pj-heading {
          font-family: 'Fraunces', serif;
          font-size: clamp(2.4rem, 5vw, 4rem);
          font-weight: 900;
          color: #1a1a2e;
          line-height: 1.05;
          letter-spacing: -1.5px;
        }
        .pj-heading em {
          font-style: italic;
          color: #c9a96e;
        }

        .pj-divider {
          width: 56px; height: 3px;
          background: linear-gradient(90deg, #1a1a2e, #c9a96e);
          border-radius: 2px;
        }

        /* Category label — matches Skills */
        .pj-cat-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #c9a96e;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .pj-cat-label::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(26,26,46,0.1);
        }

        .pj-rule {
          border: none;
          border-top: 1px solid rgba(26,26,46,0.07);
          margin: 0;
        }

        /* Project Card — mirrors sk-card */
        .pj-card {
          background: #fff;
          border: 1px solid rgba(26,26,46,0.08);
          border-radius: 20px;
          padding: 32px 28px 28px;
          display: flex;
          flex-direction: column;
          gap: 0;
          cursor: default;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .pj-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(160deg, rgba(201,169,110,0.07), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .pj-card:hover {
          transform: translateY(-8px);
          border-color: rgba(201,169,110,0.45);
          box-shadow: 0 24px 48px rgba(26,26,46,0.12), 0 4px 14px rgba(201,169,110,0.18);
        }
        .pj-card:hover::before { opacity: 1; }

        /* Top strip on hover */
        .pj-card-strip {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, #1a1a2e, #c9a96e);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .pj-card:hover .pj-card-strip { opacity: 1; }

        /* Big deco number inside card */
        .pj-card-num {
          position: absolute;
          top: 12px; right: 20px;
          font-family: 'Fraunces', serif;
          font-size: 5rem;
          font-weight: 900;
          color: rgba(26,26,46,0.04);
          line-height: 1;
          user-select: none;
        }

        /* Icon box — mirrors sk-icon-wrap */
        .pj-icon-wrap {
          width: 64px; height: 64px;
          border-radius: 16px;
          background: #f8f5f0;
          border: 1px solid rgba(26,26,46,0.07);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          transition: all 0.35s ease;
          position: relative;
          z-index: 1;
          flex-shrink: 0;
          margin-bottom: 20px;
        }
        .pj-card:hover .pj-icon-wrap {
          background: #1a1a2e;
          border-color: #1a1a2e;
          transform: scale(1.08) rotate(-3deg);
        }

        /* Title */
        .pj-title {
          font-family: 'Fraunces', serif;
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a1a2e;
          line-height: 1.3;
          letter-spacing: -0.3px;
          margin-bottom: 14px;
          position: relative;
          z-index: 1;
        }

        /* Tech pills — mirrors sk-cat-label style */
        .pj-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 16px;
          position: relative;
          z-index: 1;
        }
        .pj-pill {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #c9a96e;
          background: rgba(201,169,110,0.1);
          border: 1px solid rgba(201,169,110,0.28);
          border-radius: 30px;
          padding: 3px 10px;
        }

        /* Description */
        .pj-desc {
          font-size: 0.875rem;
          font-weight: 400;
          color: #6b6b7b;
          line-height: 1.8;
          margin-bottom: 24px;
          flex: 1;
          position: relative;
          z-index: 1;
        }

        /* Link button — gold outlined pill */
        .pj-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #1a1a2e;
          text-decoration: none;
          padding: 10px 20px;
          border: 1.5px solid rgba(26,26,46,0.2);
          border-radius: 50px;
          transition: all 0.25s ease;
          position: relative;
          z-index: 1;
          width: fit-content;
        }
        .pj-link:hover {
          background: #1a1a2e;
          color: #c9a96e;
          border-color: #1a1a2e;
          box-shadow: 0 4px 14px rgba(26,26,46,0.2);
          gap: 10px;
        }
        .pj-link svg { transition: transform 0.2s; }
        .pj-link:hover svg { transform: translateX(3px); }
      `}</style>

      <section id="projects" className="pj-section min-h-screen px-6 md:px-20 py-24 relative">
        <div className="pj-deco-num">04</div>

        <div className="max-w-6xl mx-auto relative" style={{ zIndex: 10 }}>

          {/* Header */}
          <div style={{ marginBottom: "60px" }}>
            <span className="pj-tag-badge" style={{ marginBottom: "20px", display: "inline-flex" }}>
              <span className="pj-tag-dot" />
              What I've Built
            </span>
            <h2 className="pj-heading" style={{ marginTop: "16px" }}>
              My <em>Projects</em>
            </h2>
            <div className="pj-divider" style={{ marginTop: "18px" }} />
          </div>

          {/* Category */}
          <div>
            <p className="pj-cat-label">Featured Work</p>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "24px",
            }}>
              {projects.map((p) => (
                <div className="pj-card" key={p.number}>
                  <div className="pj-card-strip" />
                  <span className="pj-card-num">{p.number}</span>

                  <div className="pj-icon-wrap">{p.emoji}</div>

                  <h3 className="pj-title">{p.title}</h3>

                  <div className="pj-pills">
                    {p.tags.map(tag => (
                      <span className="pj-pill" key={tag}>{tag}</span>
                    ))}
                  </div>

                  <p className="pj-desc">{p.desc}</p>

                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pj-link"
                  >
                    View Project
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Projects;