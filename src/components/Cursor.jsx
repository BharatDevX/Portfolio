import { useEffect } from "react";

export default function Cursor() {
  useEffect(() => {
    const cursor = document.getElementById("cursor");
    const ring = document.getElementById("cursor-ring");
    if (!cursor || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let isHovering = false;

    const moveCursor = (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx - 4 + "px";
      cursor.style.top = my - 4 + "px";
    };

    document.addEventListener("mousemove", moveCursor);

    let rafId;
    function animateRing() {
      const ease = isHovering ? 0.08 : 0.12;
      rx += (mx - rx) * ease;
      ry += (my - ry) * ease;
      ring.style.left = rx - 18 + "px";
      ring.style.top = ry - 18 + "px";
      rafId = requestAnimationFrame(animateRing);
    }
    animateRing();

    const updateHover = () => {
      document.querySelectorAll("a, button, .project-card, .skill-card, .stat-card").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          isHovering = true;
          cursor.style.transform = "scale(3)";
          cursor.style.background = "var(--accent)";
          ring.style.transform = "scale(1.8)";
          ring.style.borderColor = "rgba(108,99,255,0.6)";
        });
        el.addEventListener("mouseleave", () => {
          isHovering = false;
          cursor.style.transform = "scale(1)";
          cursor.style.background = "var(--accent2)";
          ring.style.transform = "scale(1)";
          ring.style.borderColor = "rgba(108,99,255,0.5)";
        });
      });
    };

    // Delay to allow DOM elements to mount
    setTimeout(updateHover, 500);

    return () => {
      document.removeEventListener("mousemove", moveCursor);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div id="cursor" />
      <div id="cursor-ring" />
    </>
  );
}