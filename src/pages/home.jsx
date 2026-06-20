import { BsLinkedin, BsGithub, BsEnvelopeFill } from "react-icons/bs";
import About from "./about";
import Skills from "./skills";
import Projects from "./projects";
import Contact from "./contact";
import { useEffect, useRef } from "react";

function PlaneAnimation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    class Plane {
      constructor(delay = 0) { this.reset(true, delay); }
      reset(initial = false, delay = 0) {
        this.size = Math.random() * 18 + 10;
        this.y = Math.random() * canvas.height;
        this.x = initial ? Math.random() * canvas.width : -100;
        this.speed = Math.random() * 1.0 + 0.4;
        this.opacity = Math.random() * 0.25 + 0.08;
        this.trailLength = Math.random() * 90 + 40;
        this.delay = delay;
        this.wobble = Math.random() * Math.PI * 2;
        this.wobbleSpeed = Math.random() * 0.018 + 0.004;
        this.wobbleAmp = Math.random() * 0.5 + 0.1;
        this.trail = [];
      }
      drawPlane(x, y, size, opacity) {
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.translate(x, y);
        ctx.beginPath();
        ctx.moveTo(size * 1.2, 0);
        ctx.lineTo(-size * 0.6, -size * 0.22);
        ctx.lineTo(-size * 0.8, 0);
        ctx.lineTo(-size * 0.6, size * 0.22);
        ctx.closePath();
        ctx.fillStyle = "rgba(26,26,46,0.7)";
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(size * 0.1, 0);
        ctx.lineTo(-size * 0.1, -size * 0.9);
        ctx.lineTo(-size * 0.5, -size * 0.85);
        ctx.lineTo(-size * 0.3, size * 0.05);
        ctx.closePath();
        ctx.fillStyle = "rgba(201,169,110,0.6)";
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-size * 0.5, 0);
        ctx.lineTo(-size * 0.6, -size * 0.45);
        ctx.lineTo(-size * 0.85, -size * 0.4);
        ctx.lineTo(-size * 0.75, size * 0.05);
        ctx.closePath();
        ctx.fillStyle = "rgba(201,169,110,0.5)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(size * 0.3, -size * 0.05, size * 0.1, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(248,245,240,0.9)";
        ctx.fill();
        ctx.restore();
      }
      update() {
        if (this.delay > 0) { this.delay--; return; }
        this.wobble += this.wobbleSpeed;
        this.y += Math.sin(this.wobble) * this.wobbleAmp;
        this.x += this.speed;
        this.trail.unshift({ x: this.x, y: this.y });
        if (this.trail.length > this.trailLength) this.trail.pop();
        if (this.x > canvas.width + 120) this.reset(false);
      }
      draw() {
        if (this.delay > 0) return;
        for (let i = 0; i < this.trail.length - 1; i++) {
          const alpha = (1 - i / this.trail.length) * this.opacity * 0.4;
          const width = (1 - i / this.trail.length) * 1.5;
          ctx.beginPath();
          ctx.moveTo(this.trail[i].x, this.trail[i].y - 4);
          ctx.lineTo(this.trail[i + 1].x, this.trail[i + 1].y - 4);
          ctx.strokeStyle = `rgba(201,169,110,${alpha})`;
          ctx.lineWidth = width;
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(this.trail[i].x, this.trail[i].y + 4);
          ctx.lineTo(this.trail[i + 1].x, this.trail[i + 1].y + 4);
          ctx.strokeStyle = `rgba(201,169,110,${alpha})`;
          ctx.lineWidth = width;
          ctx.stroke();
        }
        this.drawPlane(this.x, this.y, this.size, this.opacity);
      }
    }

    const planes = Array.from({ length: 8 }, (_, i) => new Plane(i * 55));
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      planes.forEach(p => { p.update(); p.draw(); });
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

        .hm-section {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background: #f8f5f0;
          position: relative;
          overflow: hidden;
        }

        /* Grain texture */
        .hm-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
          opacity: 0.4;
        }

        /* Large decorative number */
        .hm-deco-num {
          position: absolute;
          top: -40px;
          right: -10px;
          font-family: 'Fraunces', serif;
          font-size: 320px;
          font-weight: 900;
          color: rgba(0,0,0,0.03);
          line-height: 1;
          pointer-events: none;
          user-select: none;
          z-index: 0;
        }

        /* Tag pill */
        .hm-tag {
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
        .hm-tag-dot {
          width: 6px; height: 6px;
          background: #c9a96e;
          border-radius: 50%;
          animation: tagBlink 2s ease-in-out infinite;
        }
        @keyframes tagBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        /* Greeting */
        .hm-greeting {
          font-size: 18px;
          font-weight: 400;
          color: #9999aa;
          letter-spacing: 0.5px;
          animation: hmUp 0.7s ease both;
        }

        /* Main name */
        .hm-name {
          font-family: 'Fraunces', serif;
          font-size: clamp(4rem, 10vw, 7.5rem);
          font-weight: 900;
          line-height: 0.95;
          color: #1a1a2e;
          letter-spacing: -3px;
          animation: hmUp 0.75s ease 0.08s both;
        }
        .hm-name em {
          font-style: italic;
          color: #c9a96e;
        }

        /* Role line */
        .hm-role {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #c9a96e;
          animation: hmUp 0.8s ease 0.14s both;
        }

        /* Divider */
        .hm-divider {
          width: 56px; height: 3px;
          background: linear-gradient(90deg, #1a1a2e, #c9a96e);
          border-radius: 2px;
          animation: hmUp 0.8s ease 0.16s both;
        }

        /* Description */
        .hm-desc {
          font-size: 17px;
          color: #6b6b7b;
          line-height: 1.9;
          max-width: 500px;
          animation: hmUp 0.85s ease 0.2s both;
        }
        .hm-desc strong {
          color: #1a1a2e;
          font-weight: 600;
        }

        /* Buttons */
        .hm-btn-dark {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 34px;
          background: #1a1a2e;
          color: #f8f5f0;
          border-radius: 50px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          letter-spacing: 0.3px;
          transition: all 0.25s;
          animation: hmUp 0.9s ease 0.26s both;
        }
        .hm-btn-dark:hover {
          background: #2d2d4e;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(26,26,46,0.25);
        }

        .hm-btn-gold {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 34px;
          background: #c9a96e;
          color: #1a1a2e;
          border-radius: 50px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          letter-spacing: 0.3px;
          transition: all 0.25s;
          animation: hmUp 0.9s ease 0.3s both;
        }
        .hm-btn-gold:hover {
          background: #b8954f;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(201,169,110,0.4);
        }

        /* Social icons */
        .hm-social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px; height: 48px;
          border-radius: 12px;
          border: 1.5px solid rgba(26,26,46,0.12);
          background: #fff;
          color: #1a1a2e;
          font-size: 20px;
          text-decoration: none;
          transition: all 0.25s;
          animation: hmUp 0.95s ease 0.34s both;
        }
        .hm-social-link:hover {
          background: #1a1a2e;
          color: #c9a96e;
          border-color: #1a1a2e;
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(26,26,46,0.2);
        }

        /* Image */
        .hm-img-outer {
          position: relative;
          animation: hmUp 0.85s ease 0.18s both;
        }

        .hm-img-frame {
          position: relative;
          display: inline-block;
        }

        /* Gold corner accents */
        .hm-img-frame::before {
          content: '';
          position: absolute;
          top: -8px; left: -8px;
          width: 60px; height: 60px;
          border-top: 3px solid #c9a96e;
          border-left: 3px solid #c9a96e;
          border-radius: 4px 0 0 0;
          z-index: 3;
        }
        .hm-img-frame::after {
          content: '';
          position: absolute;
          bottom: -8px; right: -8px;
          width: 60px; height: 60px;
          border-bottom: 3px solid #c9a96e;
          border-right: 3px solid #c9a96e;
          border-radius: 0 0 4px 0;
          z-index: 3;
        }

        .hm-img {
          position: relative;
          z-index: 1;
          width: 420px;
          height: 500px;
          object-fit: cover;
          border-radius: 4px;
          display: block;
          filter: sepia(0.08) contrast(1.05);
          box-shadow: 20px 20px 0px rgba(201,169,110,0.2), 0 20px 60px rgba(0,0,0,0.1);
        }

        /* Floating badge */
        .hm-badge {
          position: absolute;
          bottom: 24px;
          left: -32px;
          z-index: 10;
          background: #1a1a2e;
          border-radius: 14px;
          padding: 14px 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 10px 30px rgba(26,26,46,0.25);
          animation: hmUp 1s ease 0.4s both;
        }
        .hm-badge-pulse {
          width: 10px; height: 10px;
          background: #22c55e;
          border-radius: 50%;
          box-shadow: 0 0 10px #22c55e;
          animation: badgePulse 2s ease-in-out infinite;
          flex-shrink: 0;
        }
        @keyframes badgePulse {
          0%, 100% { box-shadow: 0 0 5px #22c55e; }
          50% { box-shadow: 0 0 18px #22c55e; }
        }
        .hm-badge-top { font-size: 13px; font-weight: 700; color: #fff; line-height: 1.2; }
        .hm-badge-bot { font-size: 11px; color: rgba(201,169,110,0.7); letter-spacing: 0.5px; }

        /* Exp badge */
        .hm-exp-badge {
          position: absolute;
          top: 20px;
          right: -32px;
          z-index: 10;
          background: #c9a96e;
          border-radius: 14px;
          padding: 16px 20px;
          text-align: center;
          box-shadow: 0 10px 28px rgba(201,169,110,0.4);
          animation: hmUp 1s ease 0.35s both;
        }
        .hm-exp-num {
          font-family: 'Fraunces', serif;
          font-size: 2.8rem;
          font-weight: 900;
          color: #1a1a2e;
          line-height: 1;
        }
        .hm-exp-label {
          font-size: 10px;
          color: rgba(26,26,46,0.6);
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-top: 3px;
          font-weight: 700;
        }

        @keyframes hmUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .hm-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .hm-img { width: 290px !important; height: 350px !important; }
          .hm-badge { left: 0; }
          .hm-exp-badge { right: 0; }
          .hm-name { letter-spacing: -1px !important; }
        }
      `}</style>

      <section id="home" className="hm-section relative min-h-screen flex items-center overflow-hidden">
        <PlaneAnimation />
        <div className="hm-deco-num">01</div>

        <div className="max-w-6xl mx-auto px-6 md:px-20 w-full relative z-10 py-24">
          <div className="hm-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>

            {/* LEFT */}
            <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>

              <div>
                <span className="hm-tag">
                  <span className="hm-tag-dot" />
                  Portfolio
                </span>
              </div>

              <p className="hm-greeting">👋 Hello, It's me</p>

              <div>
                <h1 className="hm-name">
                  Harish<br /><em>K.</em>
                </h1>
                <p className="hm-role" style={{ marginTop: "14px" }}>
                  Java &amp; Full Stack Developer
                </p>
              </div>

              <div className="hm-divider" />

              <p className="hm-desc">
                Crafting <strong>scalable, high-performance</strong> web applications with Java, Spring Boot, React, MySQL &amp; Flutter — turning complex ideas into elegant digital experiences.
              </p>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a href="Hari.pdf" download className="hm-btn-dark">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Download Resume
                </a>
                <a href="#projects" className="hm-btn-gold">View Projects</a>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <a href="https://www.linkedin.com/in/harish2002" target="_blank" rel="noopener noreferrer" className="hm-social-link"><BsLinkedin /></a>
                <a href="https://github.com/HARISHKALAIK" target="_blank" rel="noopener noreferrer" className="hm-social-link"><BsGithub /></a>
                <a href="mailto:kharish23k@gmail.com" className="hm-social-link"><BsEnvelopeFill /></a>
              </div>

            </div>

            {/* RIGHT */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div className="hm-img-outer" style={{ padding: "40px" }}>
                <div className="hm-img-frame">
                  <img src="./haral.png" alt="Harish K" className="hm-img" />
                </div>

                <div className="hm-badge">
                  <div className="hm-badge-pulse" />
                  <div>
                    <div className="hm-badge-top">Open to Work</div>
                    <div className="hm-badge-bot">Full Stack Roles</div>
                  </div>
                </div>

                <div className="hm-exp-badge">
                  <div className="hm-exp-num">2+</div>
                  <div className="hm-exp-label">Yrs Exp.</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}

export default Home;