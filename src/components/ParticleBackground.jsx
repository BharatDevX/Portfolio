import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let W, H;

    /* ── resize ── */
    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    /* ── particle factory ── */
    const TOTAL = 90;

    function mkParticle(i) {
      const layer = i < 30 ? 0 : i < 65 ? 1 : 2; // 0=back, 1=mid, 2=front
      return {
        x:     Math.random() * W,
        y:     Math.random() * H,
        vx:    (Math.random() - 0.5) * (0.12 + layer * 0.1),
        vy:    (Math.random() - 0.5) * (0.08 + layer * 0.06),
        r:     0.5 + layer * 0.9 + Math.random() * 0.8,
        alpha: 0.15 + layer * 0.18 + Math.random() * 0.15,
        layer,
        /* trail */
        trail: [],
        trailLen: layer === 2 ? 14 : layer === 1 ? 8 : 4,
        /* pulse */
        pulseSpeed: 0.003 + Math.random() * 0.005,
        pulsePhase: Math.random() * Math.PI * 2,
        /* colour */
        hue: layer === 2
          ? (Math.random() < 0.55 ? "108,99,255" : "0,229,192")   // front: accent mix
          : layer === 1
          ? (Math.random() < 0.4  ? "108,99,255" : "155,153,184") // mid: accent + muted
          : "92,90,122",                                            // back: dim purple-grey
      };
    }

    const particles = Array.from({ length: TOTAL }, (_, i) => mkParticle(i));

    /* ── horizon glow bands ── */
    // We'll draw 2 soft elliptical glows — one low-centre, one upper-right
    function drawHorizon(t) {
      /* ── lower horizon bloom ── */
      const grd = ctx.createRadialGradient(
        W * 0.5, H * 0.78, 0,
        W * 0.5, H * 0.78, W * 0.55
      );
      const pulse = 0.5 + 0.5 * Math.sin(t * 0.0004);
      grd.addColorStop(0,   `rgba(108,99,255,${0.055 + pulse * 0.025})`);
      grd.addColorStop(0.45, `rgba(108,99,255,${0.018 + pulse * 0.008})`);
      grd.addColorStop(1,    "rgba(108,99,255,0)");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);

      /* ── upper-right accent bloom (teal) ── */
      const grd2 = ctx.createRadialGradient(
        W * 0.82, H * 0.18, 0,
        W * 0.82, H * 0.18, W * 0.42
      );
      const pulse2 = 0.5 + 0.5 * Math.sin(t * 0.00028 + 1.8);
      grd2.addColorStop(0,    `rgba(0,229,192,${0.04 + pulse2 * 0.018})`);
      grd2.addColorStop(0.5,  `rgba(0,229,192,${0.012 + pulse2 * 0.006})`);
      grd2.addColorStop(1,    "rgba(0,229,192,0)");
      ctx.fillStyle = grd2;
      ctx.fillRect(0, 0, W, H);

      /* ── left-side deep violet bloom ── */
      const grd3 = ctx.createRadialGradient(
        W * 0.08, H * 0.5, 0,
        W * 0.08, H * 0.5, W * 0.38
      );
      const pulse3 = 0.5 + 0.5 * Math.sin(t * 0.00035 + 3.5);
      grd3.addColorStop(0,   `rgba(80,60,200,${0.03 + pulse3 * 0.015})`);
      grd3.addColorStop(1,   "rgba(80,60,200,0)");
      ctx.fillStyle = grd3;
      ctx.fillRect(0, 0, W, H);

      /* ── thin horizon line ── */
      const horizY = H * 0.78;
      const lineGrd = ctx.createLinearGradient(0, horizY, W, horizY);
      lineGrd.addColorStop(0,    "rgba(108,99,255,0)");
      lineGrd.addColorStop(0.2,  `rgba(108,99,255,${0.12 + pulse * 0.06})`);
      lineGrd.addColorStop(0.5,  `rgba(150,120,255,${0.22 + pulse * 0.1})`);
      lineGrd.addColorStop(0.8,  `rgba(0,229,192,${0.1 + pulse2 * 0.05})`);
      lineGrd.addColorStop(1,    "rgba(0,229,192,0)");
      ctx.beginPath();
      ctx.moveTo(0, horizY);
      ctx.lineTo(W, horizY);
      ctx.strokeStyle = lineGrd;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    /* ── connection lines between close particles ── */
    function drawConnections() {
      // Only draw mid + front layer connections
      const subset = particles.filter(p => p.layer >= 1);
      for (let i = 0; i < subset.length; i++) {
        for (let j = i + 1; j < subset.length; j++) {
          const a = subset[i], b = subset[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          const maxDist = a.layer === 2 && b.layer === 2 ? 130 : 90;
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.07;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(108,99,255,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    /* ── draw one particle + trail ── */
    function drawParticle(p, t) {
      // pulse alpha
      const pa = p.alpha * (0.75 + 0.25 * Math.sin(t * p.pulseSpeed * 60 + p.pulsePhase));

      // trail
      if (p.trail.length > 1) {
        for (let i = 1; i < p.trail.length; i++) {
          const tAlpha = (i / p.trail.length) * pa * 0.35;
          const tW = p.r * (i / p.trail.length) * 1.2;
          ctx.beginPath();
          ctx.moveTo(p.trail[i-1].x, p.trail[i-1].y);
          ctx.lineTo(p.trail[i].x,   p.trail[i].y);
          ctx.strokeStyle = `rgba(${p.hue},${tAlpha})`;
          ctx.lineWidth = tW;
          ctx.lineCap = "round";
          ctx.stroke();
        }
      }

      // glow halo (front layer only)
      if (p.layer === 2) {
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        halo.addColorStop(0,   `rgba(${p.hue},${pa * 0.5})`);
        halo.addColorStop(1,   `rgba(${p.hue},0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
        ctx.fillStyle = halo;
        ctx.fill();
      }

      // core dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue},${pa})`;
      ctx.fill();
    }

    /* ── main loop ── */
    let t = 0;
    function draw() {
      t++;
      // Clear with very slight persistence for motion-blur feel
      ctx.fillStyle = "rgba(5,6,8,0.82)";
      ctx.fillRect(0, 0, W, H);

      // Horizon glows
      drawHorizon(t);

      // Update + draw back layer (no connections)
      particles.filter(p => p.layer === 0).forEach(p => {
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > p.trailLen) p.trail.shift();
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
        drawParticle(p, t);
      });

      // Connections (mid + front)
      drawConnections();

      // Mid + front particles
      particles.filter(p => p.layer >= 1).forEach(p => {
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > p.trailLen) p.trail.shift();
        // gentle drift + slight sine wave drift
        p.x += p.vx + Math.sin(t * 0.006 + p.pulsePhase) * 0.04;
        p.y += p.vy + Math.cos(t * 0.005 + p.pulsePhase) * 0.03;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
        drawParticle(p, t);
      });

      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="particle-bg"
      style={{
        position: "fixed",
        top: 0, left: 0,
        width: "100%", height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}