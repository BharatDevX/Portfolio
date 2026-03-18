/*
  Hero.jsx — text content only.
  The robot is now rendered globally in ScrollRobot.jsx (fixed canvas)
  so it can smoothly travel across all sections as you scroll.
*/
export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero">
      <div className="hero-content">
        <div className="hero-tag reveal">Available for hire</div>

        <h1 className="hero-name reveal">
          Bharat <br />
          <span>Lalwani</span>
        </h1>

        <p className="hero-role reveal">Full Stack · Web3 · Problem Solver</p>

        <p className="hero-desc reveal">
          I architect end-to-end systems — from optimized backend APIs and
          smart contracts to pixel-perfect frontends. Strong in algorithms,
          system design, and on-chain logic.
        </p>

        <div className="hero-btns reveal">
          <button className="btn-primary" onClick={() => scrollTo("projects")}>
            <span>View My Work</span>
          </button>
          <button className="btn-outline" onClick={() => scrollTo("contact")}>
            Get in Touch
          </button>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}