import { useState, useRef, useEffect, useCallback } from "react";

/* ───────────────────────────────────────────
   Web3Forms — free, no OAuth, no backend
   1. Go to https://web3forms.com
   2. Enter lalwanibharat74@gmail.com
   3. Click "Create Access Key"
   4. Paste the key below
─────────────────────────────────────────── */
const WEB3FORMS_KEY = "5d4a408f-506f-4776-8383-a5b6706f38f9";

const contactLinks = [
  { href: "mailto:lalwanibharat74@gmail.com", icon: "✉", label: "Email",    value: "lalwanibharat74@gmail.com",     target: "_self"   },
  { href: "https://github.com/BharatDevX?tab=repositories", icon: "⌥", label: "GitHub",   value: "github.com/BharatDevX",         target: "_blank"  },
  { href: "https://www.linkedin.com/in/bharat-lalwani-1b2b92314/", icon: "in", label: "LinkedIn", value: "linkedin.com/in/bharat-lalwani", target: "_blank"  },
];

/* ─────────────────────────────────────────────
   Canvas-based particle disintegration engine
───────────────────────────────────────────── */
function useParticleDisintegration() {
  const canvasRef   = useRef(null);
  const particleRef = useRef([]);
  const rafRef      = useRef(null);
  const runningRef  = useRef(false);

  // Rasterise one DOM element into canvas pixels → explode them
  const disintegrate = useCallback((el) => {
    const canvas = canvasRef.current;
    if (!canvas || !el) return;

    const rect = el.getBoundingClientRect();
    const containerRect = canvas.parentElement.getBoundingClientRect();

    // Size canvas to full form-wrapper
    canvas.width  = containerRect.width;
    canvas.height = containerRect.height;
    canvas.style.left = "0px";
    canvas.style.top  = "0px";

    // Draw element text into an offscreen canvas to sample pixels
    const off = document.createElement("canvas");
    off.width  = rect.width;
    off.height = rect.height;
    const octx = off.getContext("2d");

    // Mirror the input's styles
    const cs = window.getComputedStyle(el);
    octx.fillStyle = cs.color || "#f0eefc";
    octx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    octx.textBaseline = "top";

    const val   = el.value || el.placeholder || "";
    const lines = val.split("\n");
    const lh    = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4;
    lines.forEach((line, i) => octx.fillText(line, parseFloat(cs.paddingLeft) || 16, (parseFloat(cs.paddingTop) || 14) + i * lh));

    const imgData = octx.getImageData(0, 0, off.width, off.height).data;

    // Sample every Nth pixel that has alpha > 30
    const STEP = 3;
    const offsetX = rect.left - containerRect.left;
    const offsetY = rect.top  - containerRect.top;

    particleRef.current = [];
    for (let y = 0; y < off.height; y += STEP) {
      for (let x = 0; x < off.width; x += STEP) {
        const idx = (y * off.width + x) * 4;
        if (imgData[idx + 3] < 30) continue;

        const r = imgData[idx], g = imgData[idx+1], b = imgData[idx+2];
        const angle  = Math.random() * Math.PI * 2;
        const speed  = 0.6 + Math.random() * 3.5;
        const spin   = (Math.random() - 0.5) * 0.25;
        const size   = 0.8 + Math.random() * 2.2;
        const wobble = (Math.random() - 0.5) * 0.08;

        particleRef.current.push({
          x:  offsetX + x,
          y:  offsetY + y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,  // slight upward bias
          ax: wobble,
          ay: 0.07 + Math.random() * 0.05,    // gravity
          rot: Math.random() * Math.PI * 2,
          spin,
          size,
          alpha: 1,
          color: `rgb(${r},${g},${b})`,
        });
      }
    }
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let alive = false;
    particleRef.current.forEach((p) => {
      if (p.alpha <= 0) return;
      alive = true;

      p.vx += p.ax;
      p.vy += p.ay;
      p.x  += p.vx;
      p.y  += p.vy;
      p.rot += p.spin;
      p.alpha -= 0.016;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    });

    if (alive) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      runningRef.current = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  const burst = useCallback((elements) => {
    if (runningRef.current) return;
    runningRef.current = true;
    particleRef.current = [];

    elements.forEach((el) => el && disintegrate(el));
    animate();
  }, [disintegrate, animate]);

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

  return { canvasRef, burst };
}

/* ─────────────────────────────────────────────
   Main Contact component
───────────────────────────────────────────── */
export default function Contact() {
  const [sent,      setSent]      = useState(false);
  const [sending,   setSending]   = useState(false);
  const [exploding, setExploding] = useState(false);

  const formRef     = useRef(null);
  const nameRef     = useRef(null);
  const emailRef    = useRef(null);
  const subjectRef  = useRef(null);
  const messageRef  = useRef(null);

  const { canvasRef, burst } = useParticleDisintegration();

  const sendEmail = (e) => {
    e.preventDefault();
    if (sending || exploding) return;
    setSending(true);
    setExploding(true);

    // Fire particle burst on all inputs immediately
    burst([nameRef.current, emailRef.current, subjectRef.current, messageRef.current]);

    // Fade out the input borders while particles fly
    [nameRef, emailRef, subjectRef, messageRef].forEach((r) => {
      if (r.current) {
        r.current.style.transition = "opacity 0.4s ease, border-color 0.4s ease";
        r.current.style.opacity    = "0";
        r.current.style.color      = "transparent";
      }
    });

    // Send via Web3Forms (free, no OAuth)
    const formData = new FormData();
    formData.append("access_key", WEB3FORMS_KEY);
    formData.append("name",    nameRef.current?.value    || "");
    formData.append("email",   emailRef.current?.value   || "");
    formData.append("subject", subjectRef.current?.value || "Portfolio Contact");
    formData.append("message", messageRef.current?.value || "");
    formData.append("from_name", "Portfolio Contact Form");

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setTimeout(() => { setSent(true); setSending(false); setExploding(false); }, 1600);
        } else {
          throw new Error(data.message || "Send failed");
        }
      })
      .catch((err) => {
        console.error("Web3Forms error:", err);
        setSending(false);
        setExploding(false);
        [nameRef, emailRef, subjectRef, messageRef].forEach((r) => {
          if (r.current) { r.current.style.opacity = "1"; r.current.style.color = ""; }
        });
        alert("Something went wrong — please email lalwanibharat74@gmail.com directly.");
      });
  };

  return (
    <section id="contact">
      <div className="section-tag">Let's Talk</div>

      <div className="contact-grid">

        {/* ── Left ── */}
        <div className="contact-info">
          <div className="contact-avail reveal">
            <span className="contact-avail-dot" />
            Open to new opportunities
          </div>

          <h3 className="reveal">
            Open to great <em>opportunities</em>
          </h3>

          <p className="reveal">
            Whether you're building a product, need a backend architect,
            or want a Frontend expert or a Full-Stack — I'm interested.
            Let's create something worth using.
          </p>

          <div className="contact-links">
            {contactLinks.map((link, i) => (
              <a key={i} href={link.href} target={link.target}
                 rel={link.target === "_blank" ? "noreferrer" : undefined}
                 className="contact-link reveal">
                <div className="contact-link-icon">{link.icon}</div>
                <div className="contact-link-text">
                  <div className="contact-link-label">{link.label}</div>
                  <div className="contact-link-value">{link.value}</div>
                </div>
                <span className="contact-link-arrow">→</span>
              </a>
            ))}
          </div>
        </div>

        {/* ── Right — form ── */}
        <div className="contact-form-wrapper reveal" style={{ position: "relative" }}>

          {/* Particle canvas — absolute overlay, pointer-events none */}
          <canvas
            ref={canvasRef}
            style={{
              position:      "absolute",
              pointerEvents: "none",
              zIndex:        10,
              borderRadius:  "inherit",
            }}
          />

          <div className="contact-form-header">
            <div className="contact-form-title">Send a Message</div>
            <div className="contact-form-sub">
              {exploding && !sent ? "Launching your message…" : "Usually reply within 24 hours"}
            </div>
          </div>

          {sent ? (
            <div className="contact-success">
              <div className="contact-success-icon">✓</div>
              <div className="contact-success-title">Message sent!</div>
              <div className="contact-success-sub">I'll get back to you soon.</div>
            </div>
          ) : (
            <form ref={formRef} className="contact-form" onSubmit={sendEmail}>

              <div className="form-row">
                <div className="form-group">
                  <input ref={nameRef}  name="name"  placeholder="Your name"      required />
                  <span className="form-label">Name</span>
                </div>
                <div className="form-group">
                  <input ref={emailRef} name="email" type="email" placeholder="your@email.com" required />
                  <span className="form-label">Email</span>
                </div>
              </div>

              <div className="form-group">
                <input ref={subjectRef} name="subject" placeholder="What's this about?" />
                <span className="form-label">Subject</span>
              </div>

              <div className="form-group">
                <textarea ref={messageRef} name="message" rows={6}
                  placeholder="Tell me about your project, timeline, and what you're looking for..."
                  required />
                <span className="form-label">Message</span>
              </div>

              <button type="submit" className="btn-send" disabled={sending || exploding}>
                <span>{sending ? "Sending…" : "Send Message"}</span>
                <span className="btn-send-arrow"
                  style={{ animation: sending ? "arrowBounce 0.6s ease infinite" : "none" }}>
                  →
                </span>
              </button>

            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes arrowBounce {
          0%,100% { transform: translateX(0); }
          50%      { transform: translateX(8px); }
        }
      `}</style>
    </section>
  );
}