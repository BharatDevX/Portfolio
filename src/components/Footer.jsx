export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollTo  = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer id="footer">

      {/* ── main 3-col grid ── */}
      <div className="footer-main">

        {/* col 1 — big CTA */}
        <div className="footer-cta-col">
          <div className="footer-big-text">
            Let's build<br />something<br /><em>great.</em>
          </div>
          <a href="mailto:bharat@example.com" className="footer-cta-btn">
            <span>Start a Conversation</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* col 2 — site nav */}
        <div className="footer-nav-col">
          <div className="footer-col-label">Navigation</div>
          <nav className="footer-nav-links">
            {[
              { id: "about",      label: "About"      },
              { id: "skills",     label: "Stack"      },
              { id: "projects",   label: "Work"       },
              { id: "experience", label: "Experience" },
              { id: "contact",    label: "Contact"    },
            ].map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className="footer-nav-link"
                onClick={(e) => { e.preventDefault(); scrollTo(id); }}
              >
                {label}
                <span className="footer-nav-arrow">→</span>
              </a>
            ))}
          </nav>
        </div>

        {/* col 3 — socials */}
        <div className="footer-social-col">
          <div className="footer-col-label">Find Me</div>
          <div className="footer-social-links">
            <a href="https://github.com/BharatDevX?tab=repositories" target="_blank" rel="noreferrer" className="footer-social-link">
              <div className="footer-social-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.6-4.04-1.6-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013.01-.4c1.02 0 2.05.14 3.01.4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </div>
              <span className="footer-social-name">GitHub</span>
              <span className="footer-social-handle">@bharat</span>
            </a>

            <a href="https://www.linkedin.com/in/bharat-lalwani-1b2b92314/" target="_blank" rel="noreferrer" className="footer-social-link">
              <div className="footer-social-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.57V9h3.55v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.22 0z"/>
                </svg>
              </div>
              <span className="footer-social-name">LinkedIn</span>
              <span className="footer-social-handle">@bharat</span>
            </a>

            <a href="https://x.com/BharatLalw30022" target="_blank" rel="noreferrer" className="footer-social-link">
              <div className="footer-social-icon">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.24 2h3.27l-7.14 8.16L23 22h-6.58l-5.15-6.73L5.1 22H1.82l7.64-8.73L1 2h6.75l4.65 6.15L18.24 2zm-1.15 18h1.81L6.97 3.84H5.03L17.09 20z"/>
                </svg>
              </div>
              <span className="footer-social-name">Twitter</span>
              <span className="footer-social-handle">@bharat</span>
            </a>

            <a href="mailto:bharat@example.com" className="footer-social-link">
              <div className="footer-social-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="M2 7l10 7 10-7"/>
                </svg>
              </div>
              <span className="footer-social-name">Email</span>
              <span className="footer-social-handle">lalwanibharat74@gmail.com</span>
            </a>
          </div>
        </div>

      </div>

      {/* ── ghost watermark text ── */}
      <div className="footer-ghost-text">BHARAT</div>

      {/* ── bottom bar ── */}
      <div className="footer-bottom">
        <div className="footer-copy">
          © 2026 <strong>Bharat Lalwani</strong> — Designed & Built from scratch
        </div>

        <div className="footer-status">
          <span className="footer-status-dot" />
          Available for freelance &amp; full-time
        </div>

        <button className="footer-back-top" onClick={scrollTop}>
          Back to top ↑
        </button>
      </div>

    </footer>
  );
}