import { BsLinkedin, BsGithub, BsEnvelopeFill } from "react-icons/bs";

function Footer() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;0,900;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

        .ft-footer {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background: #1a1a2e;
          position: relative;
          overflow: hidden;
        }

        /* noise texture */
        .ft-footer::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
          opacity: 0.5;
        }

        /* top gold border */
        .ft-footer::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, transparent, #c9a96e, #1a1a2e, #c9a96e, transparent);
        }

        .ft-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 64px 48px 36px;
          position: relative;
          z-index: 1;
        }

        /* ── top row ── */
        .ft-top {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr;
          gap: 48px;
          padding-bottom: 48px;
          border-bottom: 1px solid rgba(201,169,110,0.12);
          margin-bottom: 36px;
        }

        /* brand col */
        .ft-brand-name {
          font-family: 'Fraunces', serif;
          font-size: 2rem;
          font-weight: 900;
          color: #f8f5f0;
          letter-spacing: -0.03em;
          line-height: 1;
          margin-bottom: 6px;
        }
        .ft-brand-name em {
          font-style: italic;
          color: #c9a96e;
        }

        .ft-brand-role {
          font-size: .72rem;
          font-weight: 700;
          letter-spacing: .2em;
          text-transform: uppercase;
          color: #c9a96e;
          margin-bottom: 16px;
        }

        .ft-brand-desc {
          font-size: .875rem;
          font-weight: 300;
          color: rgba(248,245,240,0.45);
          line-height: 1.8;
          max-width: 280px;
          margin-bottom: 24px;
        }

        /* social icons */
        .ft-socials { display: flex; gap: 10px; }
        .ft-social-btn {
          width: 38px; height: 38px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 10px;
          font-size: 1rem;
          border: 1px solid rgba(201,169,110,0.2);
          background: rgba(201,169,110,0.06);
          color: rgba(248,245,240,0.5);
          text-decoration: none;
          transition: all .22s ease;
        }
        .ft-social-btn:hover {
          background: #c9a96e;
          color: #1a1a2e;
          border-color: #c9a96e;
          transform: translateY(-3px);
          box-shadow: 0 6px 16px rgba(201,169,110,0.25);
        }

        /* col titles */
        .ft-col-title {
          font-size: .68rem;
          font-weight: 700;
          letter-spacing: .22em;
          text-transform: uppercase;
          color: #c9a96e;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ft-col-title::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(201,169,110,0.15);
        }

        /* nav links */
        .ft-links { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
        .ft-link {
          font-size: .875rem;
          font-weight: 400;
          color: rgba(248,245,240,0.45);
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: color .2s, gap .2s;
        }
        .ft-link::before {
          content: '';
          width: 14px; height: 1px;
          background: rgba(201,169,110,0.3);
          border-radius: 1px;
          transition: width .2s, background .2s;
          flex-shrink: 0;
        }
        .ft-link:hover { color: #c9a96e; gap: 12px; }
        .ft-link:hover::before { width: 20px; background: #c9a96e; }

        /* contact items */
        .ft-contact-list { display: flex; flex-direction: column; gap: 12px; }
        .ft-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: .85rem;
          color: rgba(248,245,240,0.45);
          font-weight: 300;
          line-height: 1.5;
          text-decoration: none;
          transition: color .2s;
        }
        .ft-contact-item:hover { color: #c9a96e; }
        .ft-contact-icon {
          font-size: .9rem;
          flex-shrink: 0;
          margin-top: 1px;
          opacity: 0.7;
        }

        /* ── bottom bar ── */
        .ft-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .ft-copy {
          font-size: .75rem;
          font-weight: 400;
          color: rgba(248,245,240,0.25);
          letter-spacing: .04em;
        }
        .ft-copy span { color: #c9a96e; }

        .ft-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 14px;
          background: rgba(201,169,110,0.07);
          border: 1px solid rgba(201,169,110,0.15);
          border-radius: 50px;
          font-size: .68rem;
          font-weight: 600;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: rgba(201,169,110,0.6);
        }
        .ft-badge-dot {
          width: 5px; height: 5px;
          background: #c9a96e;
          border-radius: 50%;
          animation: ftBlink 2s ease-in-out infinite;
        }
        @keyframes ftBlink { 0%,100%{opacity:1} 50%{opacity:.3} }

        @media (max-width: 860px) {
          .ft-top { grid-template-columns: 1fr 1fr; }
          .ft-inner { padding: 52px 24px 32px; }
        }
        @media (max-width: 560px) {
          .ft-top { grid-template-columns: 1fr; gap: 36px; }
          .ft-bottom { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <footer className="ft-footer">
        <div className="ft-inner">

          {/* Top grid */}
          <div className="ft-top">

            {/* Brand */}
            <div>
              <h2 className="ft-brand-name">Harish <em>K</em></h2>
              <p className="ft-brand-role">Java &amp; Full Stack Developer</p>
              <p className="ft-brand-desc">
                Building scalable, production-ready applications with clean
                architecture and great user experiences.
              </p>
              <div className="ft-socials">
                <a href="https://www.linkedin.com/in/harish2002" target="_blank" rel="noreferrer" className="ft-social-btn">
                  <BsLinkedin />
                </a>
                <a href="https://github.com/HARISHKALAIK" target="_blank" rel="noreferrer" className="ft-social-btn">
                  <BsGithub />
                </a>
                <a href="mailto:kharish23k@gmail.com" className="ft-social-btn">
                  <BsEnvelopeFill />
                </a>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <p className="ft-col-title">Navigation</p>
              <ul className="ft-links">
                {[
                  { label: "Home",     href: "#home" },
                  { label: "About",    href: "#about" },
                  { label: "Skills",   href: "#skills" },
                  { label: "Projects", href: "#projects" },
                  { label: "Contact",  href: "#contact" },
                ].map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="ft-link">{label}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact info */}
            <div>
              <p className="ft-col-title">Contact</p>
              <div className="ft-contact-list">
                <a href="mailto:kharish23k@gmail.com" className="ft-contact-item">
                  <span className="ft-contact-icon">✉️</span>
                  kharish23k@gmail.com
                </a>
                <a href="tel:+916369564771" className="ft-contact-item">
                  <span className="ft-contact-icon">📞</span>
                  +91 63695 64771
                </a>
                <span className="ft-contact-item">
                  <span className="ft-contact-icon">📍</span>
                  Vyrakudy, Nagercoil,<br />Tamil Nadu, India
                </span>
                <a href="https://github.com/HARISHKALAIK" target="_blank" rel="noreferrer" className="ft-contact-item">
                  <span className="ft-contact-icon">🐙</span>
                  github.com/HARISHKALAIK
                </a>
              </div>
            </div>

          </div>

          {/* Bottom bar */}
          <div className="ft-bottom">
            <p className="ft-copy">
              © {new Date().getFullYear()} <span>Harish K</span>. All rights reserved.
            </p>
            <div className="ft-badge">
              <span className="ft-badge-dot" />
              Open to Work
            </div>
          </div>

        </div>
      </footer>
    </>
  );
}

export default Footer;