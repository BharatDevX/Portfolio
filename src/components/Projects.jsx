import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCreative, Autoplay } from "swiper/modules";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import "swiper/css";
import "swiper/css/effect-creative";

const projects = [
  {
    num: "01",
    title: "AI Disaster Management System",
    desc: "End-to-end ML system that classifies natural disasters from image/text data, calculates severity scores, and triggers automated SOS alerts with GPS coordinates via Twilio. Custom Python backend with a REST API for real-time inference.",
    tech: ["Python", "Flask", "scikit-learn", "Twilio", "REST API", "ML"],
    color1: "#FF6B6B",
    type: "Backend · ML",
    highlights: ["Real-time ML inference", "Twilio SOS integration", "GPS location tracking"],
    modelPath: "/models/AI.glb",
    lightColor: 0xFF6B6B,
    bgGradient: "linear-gradient(160deg, #0d0f16 0%, #1a0808 60%, #0d0000 100%)",
    github: "https://github.com/BharatDevX/RESQ_AI"
  },
  {
    num: "02",
    title: "Phishing Detection System",
    desc: "URL classification engine using a trained ML model, paired with a Chrome browser extension. Makes real-time API calls to the Flask backend, flagging dangerous URLs before the user visits them.",
    tech: ["Python", "ML", "Flask", "JavaScript", "Chrome Extension", "NLP"],
    color1: "#6C63FF",
    type: "Fullstack · ML",
    highlights: ["Chrome Extension", "ML classification", "Real-time detection"],
    link: "https://shramik-hnm7le866-bharats-projects-ce0030a6.vercel.app/",
    modelPath: "/models/phishing.glb",
    lightColor: 0x6C63FF,
    bgGradient: "linear-gradient(160deg, #0d0f16 0%, #08081a 60%, #000010 100%)",
    github: "https://github.com/arjunjoshitoo/SIH_2025"
  },
  {
    num: "03",
    title: "Web3 Voting DApp",
    desc: "Decentralized voting system with tamper-proof on-chain ballots using Solidity smart contracts on Ethereum. Wallet authentication, live vote tallying, React frontend integrated with MetaMask.",
    tech: ["Solidity", "Hardhat", "Ethers.js", "React", "MetaMask", "Web3"],
    color1: "#00E5C0",
    type: "Web3 · Blockchain",
    highlights: ["On-chain tamper-proof", "MetaMask auth", "Smart contracts"],
    link: "https://shramik-hnm7le866-bharats-projects-ce0030a6.vercel.app/",
    modelPath: "/models/voting.glb",
    lightColor: 0x00E5C0,
    bgGradient: "linear-gradient(160deg, #0d0f16 0%, #001a14 60%, #000d0a 100%)",
    github: "https://github.com/BharatDevX/BHARAT-BRAINWAVE/tree/master/voting-dapp",
  },
  {
    num: "04",
    title: "Shramik — Worker Platform",
    desc: "Startup mobile app connecting workers/Labours with Contractors and users. Full backend with Supabase — auth, real-time listings, push notifications, and Full frontend with React native, dynamic UI and a matching algorithm based on skill and proximity.",
    tech: ["React Native", "Supabase", "PostgreSQL", "Node.js", "Expo"],
    color1: "#FFB347",
    type: "Fullstack · Mobile",
    highlights: ["Matching algorithm", "Real-time listings", "Mobile first"],
    link: "https://shramik-hnm7le866-bharats-projects-ce0030a6.vercel.app/",
    modelPath: "/models/base.glb",
    lightColor: 0xFFB347,
    bgGradient: "linear-gradient(160deg, #0d0f16 0%, #1c1000 60%, #0d0a00 100%)",
    github: "jd",
  },
];

/* ── Shared Three.js GLB viewer — used for ALL 4 projects ── */
function ModelViewer({ modelPath, lightColor, bgGradient, color1 }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.offsetWidth  || 500;
    const H = mount.offsetHeight || 600;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    mount.appendChild(renderer.domElement);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 500);

    /* Dynamic lighting based on project accent color */
    scene.add(new THREE.HemisphereLight(0xffffff, 0x111111, 1.8));
    const key = new THREE.DirectionalLight(lightColor, 2.5);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(lightColor, 1.2);
    rim.position.set(-4, 1, -3);
    scene.add(rim);
    const fill = new THREE.PointLight(0xffffff, 0.6);
    fill.position.set(0, 3, 8);
    scene.add(fill);

    let model  = null;
    let mixer  = null;
    const clock = new THREE.Clock();
    let baseY   = 0;

    const loader = new GLTFLoader();
    loader.load(
      modelPath,
      (gltf) => {
        model = gltf.scene;
        scene.add(model);

        /* Compute bounding box after adding to scene */
        const box    = new THREE.Box3().setFromObject(model);
        const size   = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        /* Move model center to world origin */
        model.position.sub(center);

        /* Fit camera so entire model is visible with ~15% padding */
        const maxDim = Math.max(size.x, size.y, size.z);
        const fovRad = camera.fov * (Math.PI / 180);
        const aspect = camera.aspect;
        const distV  = (maxDim / 2) / Math.tan(fovRad / 2) * 1.3;
        const distH  = (maxDim / 2) / Math.tan((fovRad * aspect) / 2) * 1.3;
        const dist   = Math.max(distV, distH);

        camera.position.set(0, 0, dist);
        camera.lookAt(0, 0, 0);
        camera.far = dist * 10;
        camera.updateProjectionMatrix();

        baseY = model.position.y;

        /* Play all baked animations */
        if (gltf.animations?.length) {
          mixer = new THREE.AnimationMixer(model);
          gltf.animations.forEach((clip) => mixer.clipAction(clip).play());
        }
      },
      undefined,
      (err) => console.warn(`${modelPath} failed:`, err)
    );

    const onResize = () => {
      const w = mount.offsetWidth;
      const h = mount.offsetHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    let animId;
    function animate() {
      animId = requestAnimationFrame(animate);
      const delta   = clock.getDelta();
      const elapsed = clock.elapsedTime;

      if (mixer) mixer.update(delta);
      if (model) {
        model.rotation.y += 0.05;                              // smooth infinite spin
        model.position.y  = baseY + Math.sin(elapsed * 0.9) * 0.04; // gentle float
      }

      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement))
        mount.removeChild(renderer.domElement);
    };
  }, [modelPath, lightColor]);

  return (
    <div
      ref={mountRef}
      style={{ width: "100%", height: "100%", background: bgGradient }}
    />
  );
}

export default function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);
  const swiperRef = useRef(null);
  const current   = projects[activeIdx];

  return (
    <section id="projects">

      {/* ── header ── */}
      <div className="projects-header">
        <div>
          <div className="section-tag">Selected Work</div>
          <h2 className="section-title reveal" style={{ marginBottom: 0 }}>
            What I've <span>Built</span>
          </h2>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <span className="projects-count reveal">
            {String(activeIdx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <div className="proj-nav reveal">
            <button className="proj-nav-btn" onClick={() => swiperRef.current?.slidePrev()}>←</button>
            <button className="proj-nav-btn" onClick={() => swiperRef.current?.slideNext()}>→</button>
          </div>
        </div>
      </div>

      {/* ── creative carousel ── */}
      <div className="projects-carousel-wrap reveal">
        <Swiper
          onSwiper={(sw) => (swiperRef.current = sw)}
          onSlideChange={(sw) => setActiveIdx(sw.realIndex)}
          effect="creative"
          grabCursor={true}
          loop={true}
          speed={700}
          autoplay={{ delay: 4500, disableOnInteraction: true, pauseOnMouseEnter: true }}
          creativeEffect={{
            prev: { shadow: true, translate: [0, 0, -480] },
            next: { translate: ["100%", 0, 0] },
          }}
          modules={[EffectCreative, Autoplay]}
          className="proj-swiper"
        >
          {projects.map((p, i) => (
            <SwiperSlide key={i}>
              <div className="proj-slide-inner">

                {/* LEFT — 3D GLB model for every project */}
                <div className="proj-slide-visual">
                  <ModelViewer
                    modelPath={p.modelPath}
                    lightColor={p.lightColor}
                    bgGradient={p.bgGradient}
                    color1={p.color1}
                  />

                  {/* type badge */}
                  <div
                    className="proj-type-badge"
                    style={{
                      background: p.color1 + "18",
                      border: `1px solid ${p.color1}44`,
                      color: p.color1,
                    }}
                  >
                    {p.type}
                  </div>

                  {/* ghost number */}
                  <div style={{
                    position: "absolute",
                    bottom: -16, left: 20,
                    fontSize: "clamp(80px, 10vw, 140px)",
                    fontWeight: 800,
                    letterSpacing: "-0.05em",
                    color: p.color1,
                    opacity: 0.06,
                    lineHeight: 1,
                    userSelect: "none",
                    pointerEvents: "none",
                  }}>
                    {p.num}
                  </div>
                </div>

                {/* RIGHT — content */}
                <div className="proj-slide-content">
                  <div className="proj-slide-top">
                    <div className="proj-slide-num">{p.num} / {String(projects.length).padStart(2, "00")}</div>
                    <div className="proj-slide-title">{p.title}</div>
                    <div className="proj-slide-desc">{p.desc}</div>

                    <div className="proj-highlights">
                      {p.highlights.map((h, j) => (
                        <div key={j} className="proj-highlight-item">
                          <span className="proj-highlight-dot" style={{ background: p.color1 }} />
                          {h}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="proj-slide-bottom">
                    <div className="proj-tech-row">
                      {p.tech.map((t, j) => (
                        <span
                          key={j}
                          className="proj-tech-pill"
                          style={{
                            color: p.color1,
                            borderColor: p.color1 + "33",
                            background: p.color1 + "0a",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="proj-slide-links">
                      <a href={p?.github} className="proj-link-btn">
                        <span>GitHub</span>
                        <span style={{ fontSize: 14 }}>↗</span>
                      </a>
                      <a href={p.link || "#"} className="proj-link-btn">
                        <span>Live Demo</span>
                        <span style={{ fontSize: 14 }}>↗</span>
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* ── progress bar ── */}
        <div className="proj-progress-bar">
          <div
            className="proj-progress-fill"
            style={{ width: `${((activeIdx + 1) / projects.length) * 100}%` }}
          />
        </div>

        {/* ── dot pagination ── */}
        <div className="proj-pagination">
          {projects.map((_, i) => (
            <button
              key={i}
              className={`proj-dot${i === activeIdx ? " active" : ""}`}
              style={i === activeIdx ? { background: current.color1 } : {}}
              onClick={() => swiperRef.current?.slideToLoop(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}