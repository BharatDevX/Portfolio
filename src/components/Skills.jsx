import { useEffect, useRef } from "react";

const skills = [
  {
    cls:        "sk-backend",
    icon:       "⬡",
    title:      "Backend",
    proficiency: 95,
    accent:     "#6C63FF",
    glow:       "rgba(108,99,255,0.14)",
    desc:       "Scalable server architecture, REST/GraphQL APIs, real-time systems, auth flows, microservices, and database optimisation.",
    tech:       ["Node.js", "Express", "Python", "Flask", "PostgreSQL", "MongoDB", "Java", "C/C++"],
  },
  {
    cls:        "sk-frontend",
    icon:       "◈",
    title:      "Frontend",
    proficiency: 88,
    accent:     "#00E5C0",
    glow:       "rgba(0,229,192,0.12)",
    desc:       "Performant, accessible UIs with smooth animations — from component architecture to WebGL 3D.",
    tech:       ["React", "Next.js", "Three.js", "GSAP", "Tailwind"],
  },
  {
    cls:        "sk-web3",
    icon:       "◎",
    title:      "Web3",
    proficiency: 82,
    accent:     "#FF6B6B",
    glow:       "rgba(255,107,107,0.12)",
    desc:       "Smart contracts, DApp architecture, token systems, on-chain voting, wallet integrations.",
    tech:       ["Solidity", "Hardhat", "Ethers.js", "MetaMask", "IPFS"],
  },
  {
    cls:        "sk-dsa",
    icon:       "⬟",
    title:      "Problem Solving",
    proficiency: 90,
    accent:     "#FFB347",
    glow:       "rgba(255,179,71,0.12)",
    desc:       "Strong DSA fundamentals and competitive-programming mindset applied to real-world bottlenecks.",
    tech:       ["DSA", "Algorithms", "System Design", "Competitive Prog.", "Optimisation"],
  },
  {
    cls:        "sk-ml",
    icon:       "⬠",
    title:      " AI & ML",
    proficiency: 75,
    accent:     "#A855F7",
    glow:       "rgba(168,85,247,0.12)",
    desc:       "End-to-end ML pipelines, classification models, NLP integration, AI-augmented backends.",
    tech:       ["Python", "scikit-learn", "Pandas", "NumPy", "Twilio API"],
  },
  {
    cls:        "sk-devops",
    icon:       "⬡",
    title:      "DevOps & Tools",
    proficiency: 78,
    accent:     "#22D3EE",
    glow:       "rgba(34,211,238,0.12)",
    desc:       "Containerisation, cloud deployment, CI/CD workflows, version control, and developer tooling.",
    tech:       ["Git", "Docker", "AWS", "Vercel", "Linux"],
  },
];

/* SVG radar chart drawn with pure maths — no lib needed */
function RadarChart({ skills: data }) {
  const cx = 140, cy = 140, r = 100;
  const n = data.length;
  const angle = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;

  const pts = (scale) =>
    data.map((_, i) => [
      cx + Math.cos(angle(i)) * r * scale,
      cy + Math.sin(angle(i)) * r * scale,
    ]);

  const poly = (scale) =>
    pts(scale).map((p) => p.join(",")).join(" ");

  const dataPoly = data.map((s, i) => [
    cx + Math.cos(angle(i)) * r * (s.proficiency / 100),
    cy + Math.sin(angle(i)) * r * (s.proficiency / 100),
  ]).map((p) => p.join(",")).join(" ");

  return (
    <svg viewBox="0 0 280 280" width="100%" style={{ maxWidth: 280 }}>
      {/* grid rings */}
      {[0.25, 0.5, 0.75, 1].map((sc, i) => (
        <polygon
          key={i}
          points={poly(sc)}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
      ))}
      {/* spokes */}
      {data.map((_, i) => {
        const [x, y] = pts(1)[i];
        return (
          <line
            key={i}
            x1={cx} y1={cy} x2={x} y2={y}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        );
      })}
      {/* data polygon */}
      <polygon
        points={dataPoly}
        fill="rgba(108,99,255,0.15)"
        stroke="#6C63FF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* data dots */}
      {data.map((s, i) => {
        const [x, y] = [
          cx + Math.cos(angle(i)) * r * (s.proficiency / 100),
          cy + Math.sin(angle(i)) * r * (s.proficiency / 100),
        ];
        return (
          <circle key={i} cx={x} cy={y} r="4" fill={s.accent} stroke="var(--bg)" strokeWidth="2" />
        );
      })}
      {/* axis labels */}
      {data.map((s, i) => {
        const labelR = r + 22;
        const x = cx + Math.cos(angle(i)) * labelR;
        const y = cy + Math.sin(angle(i)) * labelR;
        const anchor =
          Math.cos(angle(i)) > 0.1 ? "start" :
          Math.cos(angle(i)) < -0.1 ? "end" : "middle";
        return (
          <text
            key={i}
            x={x} y={y}
            textAnchor={anchor}
            dominantBaseline="central"
            fill={s.accent}
            fontSize="9"
            fontFamily="'DM Mono', monospace"
            letterSpacing="0.08em"
          >
            {s.title.toUpperCase()}
          </text>
        );
      })}
    </svg>
  );
}

export default function Skills() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("in-view");
      }),
      { threshold: 0.15 }
    );
    cardsRef.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills">

      {/* ── header ── */}
      <div className="skills-intro">
        <div>
          <div className="section-tag">Tech Stack</div>
          <h2 className="section-title reveal" style={{ marginBottom: 0 }}>
            What I <span>Build With</span>
          </h2>
        </div>
        <p className="skills-intro-right reveal">
          6 domains · {skills.reduce((a, s) => a + s.tech.length, 0)}+ technologies ·
          built through real products, not tutorials.
        </p>
      </div>

      {/* ── bento grid ── */}
      <div className="skills-bento">

        {/* top-left: radar chart */}
        <div
          className="sk-card reveal"
          style={{
            gridColumn: "1 / 4",
            gridRow: "1 / 3",
            "--sk-accent": "#6C63FF",
            "--sk-glow":   "rgba(108,99,255,0.12)",
          }}
        >
          <div className="sk-inner" style={{ alignItems: "center", justifyContent: "center", gap: 16 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.25em", color: "var(--text3)", textTransform: "uppercase" }}>
              Skill Radar
            </div>
            <RadarChart skills={skills} />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
              {skills.map((s, i) => (
                <span key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--text3)", letterSpacing: "0.08em" }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.accent, display: "inline-block", flexShrink: 0 }} />
                  {s.proficiency}%
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 6 skill cards */}
        {skills.map((s, i) => (
          <div
            key={i}
            className={`sk-card ${s.cls} reveal`}
            ref={(el) => (cardsRef.current[i] = el)}
            style={{ "--sk-accent": s.accent, "--sk-glow": s.glow }}
          >
            <div className="sk-inner">

              {/* big proficiency number */}
              <div className="sk-num">{s.proficiency}</div>

              {/* title row */}
              <div className="sk-title-row">
                <div className="sk-icon">
                  <span style={{ fontSize: 15, color: s.accent }}>{s.icon}</span>
                </div>
                <div className="sk-title">{s.title}</div>
              </div>

              {/* desc */}
              <div className="sk-desc">{s.desc}</div>

              {/* pills */}
              <div className="sk-pills">
                {s.tech.map((t, j) => (
                  <span key={j} className="sk-pill">{t}</span>
                ))}
              </div>

              {/* proficiency bar */}
              <div className="sk-prof">
                <div className="sk-prof-header">
                  <span className="sk-prof-label">Proficiency</span>
                  <span className="sk-prof-pct">{s.proficiency}%</span>
                </div>
                <div className="sk-prof-track">
                  <div
                    className="sk-prof-fill"
                    style={{ width: `${s.proficiency}%` }}
                  />
                </div>
              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}