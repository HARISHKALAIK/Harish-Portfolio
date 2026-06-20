import {
  FaHtml5, FaCss3Alt, FaBootstrap, FaJs, FaJava, FaNodeJs, FaServer,
} from "react-icons/fa";
import { SiJquery, SiSpringboot, SiMysql, SiMongodb } from "react-icons/si";

const skills = [
  { icon: <FaHtml5 />,      name: "HTML",        color: "#e34f26", category: "Frontend" },
  { icon: <FaCss3Alt />,    name: "CSS",          color: "#1572b6", category: "Frontend" },
  { icon: <FaBootstrap />,  name: "Bootstrap",    color: "#7952b3", category: "Frontend" },
  { icon: <FaJs />,         name: "JavaScript",   color: "#f7df1e", category: "Frontend" },
  { icon: <SiJquery />,     name: "jQuery",       color: "#0769ad", category: "Frontend" },
  { icon: <FaJava />,       name: "Java",         color: "#ed2025", category: "Backend"  },
  { icon: <SiSpringboot />, name: "Spring Boot",  color: "#6db33f", category: "Backend"  },
  { icon: <FaNodeJs />,     name: "Node.js",      color: "#339933", category: "Backend"  },
  { icon: <FaServer />,     name: "Express",      color: "#555566", category: "Backend"  },
  { icon: <SiMysql />,      name: "MySQL",        color: "#4479a1", category: "Database" },
  { icon: <SiMongodb />,    name: "MongoDB",      color: "#47a248", category: "Database" },
];

const categories = ["Frontend", "Backend", "Database"];

function Skills() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;0,900;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

        .sk-section {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background: #f8f5f0;
          position: relative;
          overflow: hidden;
        }

        .sk-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
          opacity: 0.4;
        }

        .sk-deco-num {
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

        .sk-tag {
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
        .sk-tag-dot {
          width: 6px; height: 6px;
          background: #c9a96e;
          border-radius: 50%;
          animation: skBlink 2s ease-in-out infinite;
        }
        @keyframes skBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .sk-heading {
          font-family: 'Fraunces', serif;
          font-size: clamp(2.4rem, 5vw, 4rem);
          font-weight: 900;
          color: #1a1a2e;
          line-height: 1.05;
          letter-spacing: -1.5px;
        }
        .sk-heading em {
          font-style: italic;
          color: #c9a96e;
        }

        .sk-divider {
          width: 56px; height: 3px;
          background: linear-gradient(90deg, #1a1a2e, #c9a96e);
          border-radius: 2px;
        }

        .sk-cat-label {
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
        .sk-cat-label::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(26,26,46,0.1);
        }

        /* Card — wider to fit big icon */
        .sk-card {
          background: #fff;
          border: 1px solid rgba(26,26,46,0.08);
          border-radius: 20px;
          padding: 32px 20px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          cursor: default;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .sk-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(160deg, rgba(201,169,110,0.07), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .sk-card:hover {
          transform: translateY(-8px);
          border-color: rgba(201,169,110,0.45);
          box-shadow: 0 24px 48px rgba(26,26,46,0.12), 0 4px 14px rgba(201,169,110,0.18);
        }
        .sk-card:hover::before { opacity: 1; }

        /* Big icon wrap */
        .sk-icon-wrap {
          width: 88px; height: 88px;
          border-radius: 20px;
          background: #f8f5f0;
          border: 1px solid rgba(26,26,46,0.07);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 48px;
          transition: all 0.35s ease;
          position: relative;
          z-index: 1;
          flex-shrink: 0;
        }
        .sk-card:hover .sk-icon-wrap {
          background: #1a1a2e;
          border-color: #1a1a2e;
          transform: scale(1.08) rotate(-3deg);
        }

        .sk-name {
          font-size: 14px;
          font-weight: 700;
          color: #6b6b7b;
          letter-spacing: 0.3px;
          transition: color 0.3s;
          position: relative;
          z-index: 1;
          text-align: center;
        }
        .sk-card:hover .sk-name { color: #1a1a2e; }

        .sk-card-strip {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 3px;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .sk-card:hover .sk-card-strip { opacity: 1; }

        .sk-rule {
          border: none;
          border-top: 1px solid rgba(26,26,46,0.07);
          margin: 0;
        }
      `}</style>

      <section id="skills" className="sk-section min-h-screen px-6 md:px-20 py-24 relative">
        <div className="sk-deco-num">03</div>

        <div className="max-w-6xl mx-auto relative z-10">

          {/* Header */}
          <div style={{ marginBottom: "60px" }}>
            <span className="sk-tag" style={{ marginBottom: "20px", display: "inline-flex" }}>
              <span className="sk-tag-dot" />
              What I Know
            </span>
            <h2 className="sk-heading" style={{ marginTop: "16px" }}>
              My <em>Skills</em>
            </h2>
            <div className="sk-divider" style={{ marginTop: "18px" }} />
          </div>

          {/* Skills by category */}
          <div style={{ display: "flex", flexDirection: "column", gap: "52px" }}>
            {categories.map((cat, ci) => (
              <div key={cat}>
                <p className="sk-cat-label">{cat}</p>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                  gap: "20px"
                }}>
                  {skills.filter(s => s.category === cat).map((skill) => (
                    <div key={skill.name} className="sk-card">
                      <div className="sk-icon-wrap" style={{ color: skill.color }}>
                        {skill.icon}
                      </div>
                      <p className="sk-name">{skill.name}</p>
                      <div
                        className="sk-card-strip"
                        style={{ background: `linear-gradient(90deg, transparent, ${skill.color}, transparent)` }}
                      />
                    </div>
                  ))}
                </div>
                {ci < categories.length - 1 && (
                  <hr className="sk-rule" style={{ marginTop: "52px" }} />
                )}
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}

export default Skills;