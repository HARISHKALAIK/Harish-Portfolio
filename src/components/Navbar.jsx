import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  const links = [
    { label: "Home",     to: "/" },
    { label: "About",    to: "/about" },
    { label: "Skills",   to: "/skills" },
    { label: "Projects", to: "/projects" },
    { label: "Contact",  to: "/contact" },
  ];

  const isActive = (to) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;0,900;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

        @keyframes nbSlideDown {
          from { opacity: 0; transform: translateY(-14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes nbMobileOpen {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes nbBlink {
          0%,100% { opacity: 1; }
          50%     { opacity: 0.3; }
        }

        .nb-root {
          position: sticky;
          top: 0;
          z-index: 100;
          font-family: 'Plus Jakarta Sans', sans-serif;
          animation: nbSlideDown .5s ease both;
          background: rgba(26,26,46,0.96);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(201,169,110,0.12);
          box-shadow: ${scrolled ? "0 8px 32px rgba(0,0,0,0.3)" : "0 2px 12px rgba(0,0,0,0.15)"};
          transition: box-shadow 0.3s;
        }

        /* noise texture like Skills */
        .nb-root::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          opacity: 0.4;
        }

        /* gold bottom accent line */
        .nb-root::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(201,169,110,0.4), transparent);
          pointer-events: none;
        }

        .nb-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 64px;
          position: relative;
          z-index: 1;
        }

        /* Logo */
        .nb-logo {
          font-family: 'Fraunces', serif;
          font-size: 1.45rem;
          font-weight: 900;
          text-decoration: none;
          letter-spacing: -0.02em;
          line-height: 1;
        }
        .nb-logo-my   { color: #f8f5f0; }
        .nb-logo-port { font-style: italic; color: #c9a96e; }

        /* Desktop links */
        .nb-links {
          display: flex;
          align-items: center;
          gap: 2px;
          list-style: none;
          margin: 0; padding: 0;
        }

        .nb-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: .83rem;
          font-weight: 500;
          letter-spacing: .04em;
          text-decoration: none;
          color: rgba(248,245,240,0.5);
          transition: color .2s, background .2s;
        }
        .nb-link:hover {
          color: #c9a96e;
          background: rgba(201,169,110,0.07);
        }
        .nb-link.active {
          color: #1a1a2e;
          font-weight: 700;
          background: #c9a96e;
          box-shadow: 0 3px 12px rgba(201,169,110,0.3);
        }

        /* Resume CTA */
        .nb-cta {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 20px;
          border-radius: 8px;
          font-size: .75rem;
          font-weight: 700;
          letter-spacing: .12em;
          text-transform: uppercase;
          text-decoration: none;
          color: #c9a96e;
          border: 1.5px solid rgba(201,169,110,0.35);
          background: rgba(201,169,110,0.07);
          transition: all .22s ease;
          flex-shrink: 0;
          white-space: nowrap;
        }
        .nb-cta:hover {
          background: #c9a96e;
          color: #1a1a2e;
          border-color: #c9a96e;
          box-shadow: 0 4px 16px rgba(201,169,110,0.3);
          transform: translateY(-1px);
        }
        .nb-cta svg { transition: transform .2s; }
        .nb-cta:hover svg { transform: translateY(2px); }

        /* right side desktop */
        .nb-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        /* Hamburger */
        .nb-hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 38px; height: 38px;
          border-radius: 8px;
          border: 1.5px solid rgba(201,169,110,0.2);
          background: rgba(201,169,110,0.06);
          cursor: pointer;
          padding: 8px 9px;
          transition: background .2s, border-color .2s;
        }
        .nb-hamburger:hover {
          background: rgba(201,169,110,0.13);
          border-color: rgba(201,169,110,0.4);
        }
        .nb-hamburger .nb-bar {
          display: block;
          height: 1.5px;
          border-radius: 2px;
          background: #c9a96e;
          transition: transform .25s ease, opacity .25s ease;
        }
        .nb-hamburger.open .nb-bar:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
        .nb-hamburger.open .nb-bar:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .nb-hamburger.open .nb-bar:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

        /* Mobile dropdown */
        .nb-mobile {
          background: #1a1a2e;
          border-top: 1px solid rgba(201,169,110,0.1);
          padding: 12px 24px 20px;
          animation: nbMobileOpen .22s ease both;
          position: relative;
          z-index: 1;
        }

        .nb-mobile-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 10px;
          font-size: .9rem;
          font-weight: 500;
          color: rgba(248,245,240,0.5);
          text-decoration: none;
          transition: background .18s, color .18s;
          letter-spacing: .02em;
        }
        .nb-mobile-link:hover {
          background: rgba(201,169,110,0.08);
          color: #c9a96e;
        }
        .nb-mobile-link.active {
          background: rgba(201,169,110,0.12);
          color: #c9a96e;
          font-weight: 600;
        }
        .nb-mobile-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: rgba(201,169,110,0.3);
          flex-shrink: 0;
          transition: background .2s;
        }
        .nb-mobile-link.active .nb-mobile-dot,
        .nb-mobile-link:hover .nb-mobile-dot { background: #c9a96e; }

        .nb-mobile-divider {
          height: 1px;
          background: rgba(201,169,110,0.1);
          margin: 10px 0;
        }

        .nb-mobile-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 12px;
          border-radius: 10px;
          font-size: .78rem;
          font-weight: 700;
          letter-spacing: .12em;
          text-transform: uppercase;
          text-decoration: none;
          color: #1a1a2e;
          background: #c9a96e;
          transition: all .2s;
        }
        .nb-mobile-cta:hover {
          background: #d4b87a;
          box-shadow: 0 4px 14px rgba(201,169,110,0.3);
        }

        @media (max-width: 768px) {
          .nb-links        { display: none !important; }
          .nb-cta-desktop  { display: none !important; }
          .nb-hamburger    { display: flex !important; }
          .nb-inner        { padding: 0 20px; }
        }
        @media (min-width: 769px) {
          .nb-hamburger { display: none; }
          .nb-mobile    { display: none; }
        }
      `}</style>

      <nav className="nb-root">
        <div className="nb-inner">

          {/* Logo */}
          <Link to="/" className="nb-logo">
            <span className="nb-logo-my">My</span>
            <span className="nb-logo-port">Portfolio</span>
          </Link>

          {/* Desktop links */}
          <ul className="nb-links">
            {links.map(({ label, to }) => (
              <li key={label}>
                <Link to={to} className={`nb-link${isActive(to) ? " active" : ""}`}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="nb-right">
            <a href="/Hari.pdf" download className="nb-cta nb-cta-desktop">
              <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                <path d="M12 16l-4-4h3V4h2v8h3l-4 4z"/>
                <path d="M4 20h16"/>
              </svg>
              Resume
            </a>

            {/* Hamburger */}
            <button
              className={`nb-hamburger${isOpen ? " open" : ""}`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              <span className="nb-bar" />
              <span className="nb-bar" />
              <span className="nb-bar" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="nb-mobile">
            {links.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className={`nb-mobile-link${isActive(to) ? " active" : ""}`}
                onClick={() => setIsOpen(false)}
              >
                <span className="nb-mobile-dot" />
                {label}
              </Link>
            ))}
            <div className="nb-mobile-divider" />
            <a href="/Hari.pdf" download className="nb-mobile-cta" onClick={() => setIsOpen(false)}>
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                <path d="M12 16l-4-4h3V4h2v8h3l-4 4z"/>
                <path d="M4 20h16"/>
              </svg>
              Download Resume
            </a>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;