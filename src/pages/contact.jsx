function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for contacting me 😊");
    e.target.reset();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;0,900;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

        .ct-section {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background: #f8f5f0;
          position: relative;
          overflow: hidden;
        }

        .ct-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
          opacity: 0.4;
        }

        .ct-deco-num {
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

        .ct-tag-badge {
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
        .ct-tag-dot {
          width: 6px; height: 6px;
          background: #c9a96e;
          border-radius: 50%;
          animation: ctBlink 2s ease-in-out infinite;
        }
        @keyframes ctBlink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
        }

        .ct-heading {
          font-family: 'Fraunces', serif;
          font-size: clamp(2.4rem, 5vw, 4rem);
          font-weight: 900;
          color: #1a1a2e;
          line-height: 1.05;
          letter-spacing: -1.5px;
        }
        .ct-heading em {
          font-style: italic;
          color: #c9a96e;
        }

        .ct-divider {
          width: 56px; height: 3px;
          background: linear-gradient(90deg, #1a1a2e, #c9a96e);
          border-radius: 2px;
        }

        .ct-cat-label {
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
        .ct-cat-label::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(26,26,46,0.1);
        }

        /* Info card — mirrors sk-card */
        .ct-info-card {
          background: #fff;
          border: 1px solid rgba(26,26,46,0.08);
          border-radius: 20px;
          padding: 22px 22px 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          cursor: default;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .ct-info-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(160deg, rgba(201,169,110,0.07), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .ct-info-card:hover {
          transform: translateY(-6px);
          border-color: rgba(201,169,110,0.45);
          box-shadow: 0 20px 40px rgba(26,26,46,0.10), 0 4px 12px rgba(201,169,110,0.16);
        }
        .ct-info-card:hover::before { opacity: 1; }

        .ct-info-strip {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, transparent, #c9a96e, transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .ct-info-card:hover .ct-info-strip { opacity: 1; }

        .ct-icon-wrap {
          width: 44px; height: 44px;
          border-radius: 12px;
          background: #f8f5f0;
          border: 1px solid rgba(26,26,46,0.07);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          transition: all 0.35s ease;
          flex-shrink: 0;
        }
        .ct-info-card:hover .ct-icon-wrap {
          background: #1a1a2e;
          border-color: #1a1a2e;
          transform: scale(1.08) rotate(-3deg);
        }

        .ct-info-label {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #c9a96e;
        }

        .ct-info-value {
          font-size: 0.875rem;
          font-weight: 600;
          color: #1a1a2e;
          text-decoration: none;
          transition: color 0.2s;
        }
        a.ct-info-value:hover { color: #c9a96e; }

        /* Map */
        .ct-map {
          width: 100%;
          height: 240px;
          border-radius: 20px;
          border: 1px solid rgba(26,26,46,0.08);
          box-shadow: 0 4px 20px rgba(26,26,46,0.06);
          display: block;
        }

        /* Form card */
        .ct-form-card {
          background: #fff;
          border: 1px solid rgba(26,26,46,0.08);
          border-radius: 20px;
          padding: 36px 32px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(26,26,46,0.06);
        }
        .ct-form-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, #1a1a2e, #c9a96e);
          border-radius: 20px 20px 0 0;
        }

        .ct-form-title {
          font-family: 'Fraunces', serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #1a1a2e;
          letter-spacing: -0.5px;
          margin-bottom: 28px;
        }
        .ct-form-title em {
          font-style: italic;
          color: #c9a96e;
        }

        /* Inputs */
        .ct-field-label {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #c9a96e;
          display: block;
          margin-bottom: 6px;
        }

        .ct-input {
          width: 100%;
          padding: 12px 16px;
          border: 1.5px solid rgba(26,26,46,0.12);
          border-radius: 12px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.9rem;
          font-weight: 400;
          color: #1a1a2e;
          background: #fafaf8;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .ct-input::placeholder { color: #b0b0be; }
        .ct-input:focus {
          border-color: #c9a96e;
          box-shadow: 0 0 0 3px rgba(201,169,110,0.12);
          background: #fff;
        }

        .ct-textarea {
          resize: vertical;
          min-height: 110px;
        }

        .ct-submit {
          width: 100%;
          padding: 13px;
          border-radius: 12px;
          border: none;
          background: #1a1a2e;
          color: #c9a96e;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.25s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .ct-submit:hover {
          background: #c9a96e;
          color: #1a1a2e;
          box-shadow: 0 6px 20px rgba(201,169,110,0.3);
          transform: translateY(-1px);
        }

        .ct-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
          align-items: start;
        }

        .ct-info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        @media (max-width: 900px) {
          .ct-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 500px) {
          .ct-info-grid { grid-template-columns: 1fr; }
          .ct-form-card { padding: 28px 20px; }
        }
      `}</style>

      <section id="contact" className="ct-section min-h-screen px-6 md:px-20 py-24 relative">
        <div className="ct-deco-num">05</div>

        <div className="max-w-6xl mx-auto relative" style={{ zIndex: 10 }}>

          {/* Header */}
          <div style={{ marginBottom: "60px" }}>
            <span className="ct-tag-badge" style={{ marginBottom: "20px", display: "inline-flex" }}>
              <span className="ct-tag-dot" />
              Let's Talk
            </span>
            <h2 className="ct-heading" style={{ marginTop: "16px" }}>
              Get in <em>Touch</em>
            </h2>
            <div className="ct-divider" style={{ marginTop: "18px" }} />
          </div>

          {/* Two-col grid */}
          <div className="ct-grid">

            {/* LEFT — map + info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <p className="ct-cat-label">Find Me Here</p>

              {/* Map */}
              <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2383.6783373939397!2d77.38448830709905!3d8.13658897353659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04f073eb88b3e9%3A0x3a03f779e673c9e1!2sC.S.I%20CHURCH.%20Vyrakudy!5e1!3m2!1sen!2sin!4v1764827334895!5m2!1sen!2sin"
                className="ct-map"
                loading="lazy"
                allowFullScreen
              />

              {/* Info cards */}
              <div className="ct-info-grid">

                <div className="ct-info-card">
                  <div className="ct-icon-wrap">📞</div>
                  <span className="ct-info-label">Phone</span>
                  <span className="ct-info-value">+91 63695 64771</span>
                  <div className="ct-info-strip" />
                </div>

                <div className="ct-info-card">
                  <div className="ct-icon-wrap">✉️</div>
                  <span className="ct-info-label">Email</span>
                  <span className="ct-info-value">kharish23k@gmail.com</span>
                  <div className="ct-info-strip" />
                </div>

                <div className="ct-info-card">
                  <div className="ct-icon-wrap">📍</div>
                  <span className="ct-info-label">Location</span>
                  <span className="ct-info-value">Vyrakudy, Nagercoil</span>
                  <div className="ct-info-strip" />
                </div>

                <div className="ct-info-card">
                  <div className="ct-icon-wrap">🐙</div>
                  <span className="ct-info-label">GitHub</span>
                  <a
                    href="https://github.com/HARISHKALAIK"
                    target="_blank"
                    rel="noreferrer"
                    className="ct-info-value"
                  >
                    View Profile →
                  </a>
                  <div className="ct-info-strip" />
                </div>

              </div>
            </div>

            {/* RIGHT — form */}
            <div>
              <p className="ct-cat-label">Send a Message</p>
              <div className="ct-form-card">
                <h3 className="ct-form-title">
                  Let's <em>Connect</em>
                </h3>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>

                  <div>
                    <label className="ct-field-label">Your Name</label>
                    <input type="text" placeholder="Harish K" required className="ct-input" />
                  </div>

                  <div>
                    <label className="ct-field-label">Email Address</label>
                    <input type="email" placeholder="hello@example.com" required className="ct-input" />
                  </div>

                  <div>
                    <label className="ct-field-label">Message</label>
                    <textarea
                      placeholder="Tell me about your project or just say hi..."
                      required
                      className="ct-input ct-textarea"
                    />
                  </div>

                  <button type="submit" className="ct-submit">
                    Send Message
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>

                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;