import { useEffect, useState } from "react";
import useThemeToggle from "../hooks/useThemeToggle";

const links = [
  { id: "about",      label: "About"      },
  { id: "skills",     label: "Stack"      },
  { id: "projects",   label: "Work"       },
  { id: "experience", label: "Experience" },
  { id: "contact",    label: "Contact"    },
];

/* ── Animated sun / moon SVG toggle button ── */
function ThemeButton({ isDark, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        width: 40,
        height: 40,
        borderRadius: "50%",
        border: `1px solid ${isDark ? "rgba(108,99,255,0.35)" : "rgba(80,72,229,0.25)"}`,
        background: isDark ? "rgba(108,99,255,0.08)" : "rgba(255,251,230,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "none",
        flexShrink: 0,
        transition: "background 0.3s ease, border-color 0.3s ease, transform 0.2s ease",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
      onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
    >
      {/* Glow ring on hover */}
      <span style={{
        position: "absolute",
        inset: 0,
        borderRadius: "50%",
        background: isDark
          ? "radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)"
          : "radial-gradient(circle, rgba(255,200,50,0.2) 0%, transparent 70%)",
        opacity: 1,
        transition: "opacity 0.3s ease",
      }} />

      {/* Sun icon (light mode) */}
      <svg
        width="18" height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          position: "absolute",
          color: "#f59e0b",
          opacity: isDark ? 0 : 1,
          transform: isDark ? "scale(0.4) rotate(-90deg)" : "scale(1) rotate(0deg)",
          transition: "opacity 0.4s ease, transform 0.4s ease",
        }}
      >
        <circle cx="12" cy="12" r="5"/>
        <line x1="12" y1="1" x2="12" y2="3"/>
        <line x1="12" y1="21" x2="12" y2="23"/>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
        <line x1="1" y1="12" x2="3" y2="12"/>
        <line x1="21" y1="12" x2="23" y2="12"/>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
      </svg>

      {/* Moon icon (dark mode) */}
      <svg
        width="16" height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        style={{
          position: "absolute",
          color: "#a5b4fc",
          opacity: isDark ? 1 : 0,
          transform: isDark ? "scale(1) rotate(0deg)" : "scale(0.4) rotate(90deg)",
          transition: "opacity 0.4s ease, transform 0.4s ease",
        }}
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
      </svg>
    </button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active,   setActive]   = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggle }      = useThemeToggle();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);

    const observers = links.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      return obs;
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observers.forEach((o) => o?.disconnect());
    };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav id="navbar" className={scrolled ? "scrolled" : ""}>

        {/* Logo */}
        <div className="nav-logo">BL.</div>

        {/* Desktop links */}
        <ul className="nav-links">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={active === id ? "active-link" : ""}
                onClick={(e) => { e.preventDefault(); scrollTo(id); }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side: theme toggle + CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <ThemeButton isDark={isDark} onToggle={toggle} />
          <button className="nav-cta" onClick={() => scrollTo("contact")}>
            <span>Hire Me</span>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`nav-hamburger${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile full-screen drawer */}
      <div className={`nav-mobile-drawer${menuOpen ? " open" : ""}`}>
        {links.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => { e.preventDefault(); scrollTo(id); }}
          >
            {label}
          </a>
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 24 }}>
          <ThemeButton isDark={isDark} onToggle={toggle} />
          <button className="nav-cta" onClick={() => scrollTo("contact")}>
            <span>Hire Me</span>
          </button>
        </div>
      </div>
    </>
  );
}