import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cards";
import System_image from "../assets/system.png"
import frontend from "../assets/frontend.png"
import full from "../assets/full.png"
import backend from "../assets/backend.png"
import web3 from "../assets/web3.png"
/* ── 1. Animated counter ── */
function AnimatedNumber({ target, suffix = "", duration = 2000 }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(ease * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/* ── 2. About cards data ── */
const aboutCards = [
  {
    img: frontend,
    tag: "Full Stack",
    title: "Full Stack Builder",
    body: "I build complete digital products — not just interfaces. From database schema to on-chain logic, I own the entire stack end to end.",
    accent: "#6C63FF",
  },
  {
    img: backend,
    tag: "Backend",
    title: "Backend First",
    body: "My core strength is backend architecture, Node.js and problem-solving. RESTful APIs, real-time systems, ML pipelines, and blockchain apps that handle real users and real data.",
    accent: "#00E5C0",
  },
  {
    img: System_image,
    tag: "Systems",
    title: "System Thinker",
    body: "I think deeply about system design, data structures, and performance. Every project starts with the right architecture, not just the fastest framework.",
    accent: "#FFB347",
  },
  {
    img: full,
    tag: "Frontend",
    title: "Frontend Craft",
    body: "I build modern, responsive, and interactive UIs using React. Clean layouts, smooth animations, and intuitive experiences that are as functional as they look.",
    accent: "#FF6B6B",
  },
  {
    img: web3,
    tag: "Web3",
    title: "Web3 Native",
    body: "Smart contracts in Solidity, DApp frontends with Ethers.js, on-chain voting, token systems — I've shipped real blockchain products on Ethereum testnets.",
    accent: "#A855F7",
  },
];

/* ── 3. Tech icon carousel data ── */
const techIcons = [
  { name: "HTML5",      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3",       src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React",      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js",    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "Node.js",    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Express",    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  { name: "MongoDB",    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "PostgreSQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "Redis",      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
  { name: "Python",     src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Git",        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "GitHub",     src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Docker",     src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "AWS",        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
  { name: "Java",       src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "Three.js",   src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg" },
  { name: "GraphQL",    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" },
  { name: "Solidity",   src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/solidity/solidity-original.svg" },
  { name: "Tailwind",   src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
];

/* duplicate for seamless loop */
const loopedIcons = [...techIcons, ...techIcons];

export default function About() {
  return (
    <section id="about">
      <div className="section-tag">Who I Am</div>
      <h2 className="section-title">
        About <span>Me</span>
      </h2>

      {/* ── Top grid: Swiper cards + Stat counters ── */}
      <div className="about-grid">

        {/* Left — Swiper card carousel */}
        <div className="reveal" style={{ display: "flex", justifyContent: "center" }}>
          <style>{`
            .about-swiper { width: 360px; height: 420px; }
            .about-swiper .swiper-slide {
              border-radius: 20px;
              overflow: hidden;
              position: relative;
              user-select: none;
              cursor: grab;
            }
            .about-swiper .swiper-slide:active { cursor: grabbing; }
            .about-swiper .swiper-slide .card-img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              display: block;
              transition: transform 0.5s ease;
            }
            .about-swiper .swiper-slide:hover .card-img {
              transform: scale(1.06);
            }
            .about-swiper .swiper-slide .card-overlay {
              position: absolute;
              inset: 0;
              background: linear-gradient(
                to top,
                rgba(5,6,8,0.97) 0%,
                rgba(5,6,8,0.6) 45%,
                rgba(5,6,8,0.1) 100%
              );
            }
            .about-swiper .swiper-slide .card-content {
              position: absolute;
              bottom: 0; left: 0; right: 0;
              padding: 32px 28px;
              display: flex;
              flex-direction: column;
              gap: 10px;
            }
            .about-swiper .swiper-slide .card-tag {
              font-family: 'DM Mono', monospace;
              font-size: 9px;
              letter-spacing: 0.25em;
              text-transform: uppercase;
              padding: 5px 12px;
              border-radius: 2px;
              width: fit-content;
              font-weight: 500;
            }
            .about-swiper .swiper-slide .card-title {
              font-size: 22px;
              font-weight: 800;
              color: #fff;
              letter-spacing: -0.03em;
              line-height: 1.1;
            }
            .about-swiper .swiper-slide .card-body {
              font-size: 13px;
              line-height: 1.7;
              color: rgba(255,255,255,0.65);
            }
          `}</style>

          <Swiper
            effect="cards"
            grabCursor={true}
            loop={true}
            autoplay={{ delay: 2800, disableOnInteraction: false }}
            modules={[EffectCards, Autoplay]}
            className="about-swiper"
          >
            {aboutCards.map((card, i) => (
              <SwiperSlide key={i}>
                <img className="card-img" src={card.img} alt={card.title} />
                <div className="card-overlay" />
                <div className="card-content">
                  <span
                    className="card-tag"
                    style={{
                      background: card.accent + "22",
                      color: card.accent,
                      border: `1px solid ${card.accent}44`,
                    }}
                  >
                    {card.tag}
                  </span>
                  <div className="card-title">{card.title}</div>
                  <div className="card-body">{card.body}</div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Right — Animated stat counters */}
        <div className="about-stats">
          <div className="stat-card reveal">
            <div className="stat-num">
              <AnimatedNumber target={3} suffix="+" />
            </div>
            <div className="stat-label">Years of Building</div>
          </div>
          <div className="stat-card reveal">
            <div className="stat-num">
              <AnimatedNumber target={20} suffix="+" />
            </div>
            <div className="stat-label">Projects Shipped</div>
          </div>
          <div className="stat-card reveal">
            <div className="stat-num">
              <AnimatedNumber target={4} />
            </div>
            <div className="stat-label">Domains Mastered</div>
          </div>
          <div className="stat-card reveal">
            <div className="stat-num">∞</div>
            <div className="stat-label">Problems Solved</div>
          </div>
        </div>
      </div>

      {/* ── Bottom — Infinite looping tech icon carousel ── */}
      <div className="reveal" style={{ marginTop: 80 }}>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--text3)",
            marginBottom: 32,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span style={{ width: 24, height: 1, background: "var(--accent)", display: "inline-block" }} />
          Full Technology Stack
        </div>

        <style>{`
          .icon-carousel-wrap {
            position: relative;
            overflow: hidden;
            padding: 16px 0;
          }
          .icon-carousel-wrap::before,
          .icon-carousel-wrap::after {
            content: '';
            position: absolute;
            top: 0;
            width: 120px;
            height: 100%;
            z-index: 2;
            pointer-events: none;
          }
          .icon-carousel-wrap::before {
            left: 0;
            background: linear-gradient(to right, var(--bg), transparent);
          }
          .icon-carousel-wrap::after {
            right: 0;
            background: linear-gradient(to left, var(--bg), transparent);
          }
          .icon-track {
            display: flex;
            gap: 56px;
            animation: iconScroll 32s linear infinite;
            width: max-content;
          }
          .icon-track:hover { animation-play-state: paused; }
          @keyframes iconScroll {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .icon-item {
            flex: 0 0 auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
            opacity: 0.45;
            transform: scale(0.85);
            transition: opacity 0.3s ease, transform 0.3s ease;
            cursor: default;
          }
          .icon-item:hover {
            opacity: 1;
            transform: scale(1.15);
          }
          .icon-item img {
            width: 64px;
            height: 64px;
            object-fit: contain;
            filter: grayscale(30%);
            transition: filter 0.3s ease;
          }
          .icon-item:hover img { filter: grayscale(0%); }
          .icon-item span {
            font-family: var(--font-mono);
            font-size: 10px;
            letter-spacing: 0.1em;
            color: var(--text3);
            text-transform: uppercase;
            white-space: nowrap;
          }
          .icon-item:hover span { color: var(--text2); }
        `}</style>

        <div className="icon-carousel-wrap">
          <div className="icon-track">
            {loopedIcons.map((icon, i) => (
              <div className="icon-item" key={i}>
                <img src={icon.src} alt={icon.name} />
                <span>{icon.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}