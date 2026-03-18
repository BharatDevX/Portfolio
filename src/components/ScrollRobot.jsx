import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
  3-phase rotation per transition:

  Phase 0  (0%  → 20% of scrub)  — face user:     rotation.y → 0
  Phase 1  (20% → 45% of scrub)  — turn to travel: rotation.y → TRAVEL_ANGLE (±1.57 = 90°)
  Phase 2  (45% → 100% of scrub) — move + settle:  x position, then rotation.y → ARRIVE_FACING

  TRAVEL_ANGLE:
    Moving RIGHT  → robot turns its LEFT side toward user → rotation.y = -π/2
    Moving LEFT   → robot turns its RIGHT side toward user → rotation.y = +π/2
*/

const SECTIONS  = ["hero", "about", "skills", "projects", "experience", "contact"];

const WAYPOINTS = [
  { xPct: 0.72, arriveFacing:  0.0  }, // hero       — faces user when arrived
  { xPct: 0.12, arriveFacing:  0.0  }, // about
  { xPct: 0.78, arriveFacing:  0.0  }, // skills
  { xPct: 0.10, arriveFacing:  0.0  }, // projects
  { xPct: 0.76, arriveFacing:  0.0  }, // experience
  { xPct: 0.12, arriveFacing:  0.0  }, // contact
];

// Tilt robot slightly toward user at rest so it looks more natural
const REST_FACING = 0.0; // true front-facing

export default function ScrollRobot() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    /* ── Renderer ── */
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = false;
    mount.appendChild(renderer.domElement);

    /* ── Scene & Camera ── */
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 200);
    camera.position.set(0, 0, 10);

    /* ── Lights ── */
    scene.add(new THREE.HemisphereLight(0xffffff, 0x222222, 2.5));
    const dir = new THREE.DirectionalLight(0x6c63ff, 2.2);
    dir.position.set(3, 6, 4);
    scene.add(dir);
    const rim = new THREE.DirectionalLight(0x00e5c0, 1.2);
    rim.position.set(-4, 1, -3);
    scene.add(rim);
    const fill = new THREE.PointLight(0xffffff, 0.6);
    fill.position.set(0, 2, 8);
    scene.add(fill);

    /* ── Group that GSAP moves ── */
    const group = new THREE.Group();
    scene.add(group);

    let robot = null;
    let mixer = null;
    const clock = new THREE.Clock();

    /* proxy object that GSAP can tween freely */
    const proxy = { rotY: REST_FACING, x: 0 };

    function pctToWorldX(xPct) {
      const vFOV  = camera.fov * (Math.PI / 180);
      const worldH = 2 * Math.tan(vFOV / 2) * camera.position.z;
      const worldW = worldH * camera.aspect;
      return (xPct - 0.5) * worldW;
    }

    function loadModel(path, scale, yOffset, cb) {
      const loader = new GLTFLoader();
      loader.load(path, (gltf) => {
        robot = gltf.scene;
        robot.scale.setScalar(scale);
        robot.position.set(0, yOffset, 0);
        group.add(robot);
        if (gltf.animations?.length) {
          mixer = new THREE.AnimationMixer(robot);
          mixer.clipAction(gltf.animations[0]).play();
        }
        cb();
      }, undefined, () => {});
    }

    function init() {
      /* Place at first waypoint facing user */
      proxy.x    = pctToWorldX(WAYPOINTS[0].xPct);
      proxy.rotY = REST_FACING;
      group.position.x = proxy.x;
      group.rotation.y = proxy.rotY;

      buildTimelines();
    }

    function buildTimelines() {
      WAYPOINTS.forEach((wp, i) => {
        if (i === 0) return;

        const fromWP  = WAYPOINTS[i - 1];
        const fromEl  = document.getElementById(SECTIONS[i - 1]);
        const toEl    = document.getElementById(SECTIONS[i]);
        if (!fromEl || !toEl) return;

        const startX  = pctToWorldX(fromWP.xPct);
        const endX    = pctToWorldX(wp.xPct);
        const goingRight = endX > startX;

        /*
          Travel rotation: robot turns 90° to face its direction of travel
            Going RIGHT → robot's left shoulder faces camera → rotation.y = -π/2
            Going LEFT  → robot's right shoulder faces camera → rotation.y = +π/2
        */
        const travelAngle = goingRight ? -Math.PI / 2 : Math.PI / 2;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: toEl,
            start:   "top 92%",
            end:     "top 8%",
            scrub:   1.6,
          },
        });

        /*
          Phase 0 — 0%→18%  : face user (rotY → 0)
          Phase 1 — 18%→40% : turn to travel direction (rotY → travelAngle)
          Phase 2 — 40%→85% : travel sideways (x position moves)
          Phase 3 — 85%→100%: settle — turn back to face user (rotY → 0)
        */

        const DUR = 1; // normalized total duration

        // Phase 0: snap to face user if wasn't already
        tl.to(proxy, {
          rotY: REST_FACING,
          duration: DUR * 0.18,
          ease: "power2.out",
          onUpdate: () => { group.rotation.y = proxy.rotY; },
        }, 0);

        // Phase 1: turn sideways toward destination
        tl.to(proxy, {
          rotY: travelAngle,
          duration: DUR * 0.22,
          ease: "power2.inOut",
          onUpdate: () => { group.rotation.y = proxy.rotY; },
        }, DUR * 0.18);

        // Phase 2: move across screen
        tl.fromTo(proxy,
          { x: startX },
          {
            x: endX,
            duration: DUR * 0.45,
            ease: "power1.inOut",
            onUpdate: () => { group.position.x = proxy.x; },
          },
          DUR * 0.40
        );

        // Phase 3: arrive — rotate back to face user
        tl.to(proxy, {
          rotY: REST_FACING,
          duration: DUR * 0.15,
          ease: "power2.out",
          onUpdate: () => { group.rotation.y = proxy.rotY; },
        }, DUR * 0.85);
      });
    }

    /* Try TechCarRobot first, fall back to robot.glb */
    loadModel("/models/TechCarRobot.glb", 0.65, -1.8, init);
    // If TechCarRobot fails internally, try fallback
    const fbTimer = setTimeout(() => {
      if (!robot) {
        loadModel("/models/robot.glb", 0.95, -1.4, init);
      }
    }, 3000);

    /* ── Resize ── */
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    /* ── Render loop ── */
    let animId;

    function animate() {
      animId = requestAnimationFrame(animate);
      const delta   = clock.getDelta();
      const elapsed = clock.elapsedTime;

      if (mixer) mixer.update(delta);

      /* Bob — applied to robot child so GSAP group ownership is clean */
      if (robot) {
        const baseY = robot.userData.baseY ?? (robot.userData.baseY = robot.position.y);
        robot.position.y = baseY + Math.sin(elapsed * 0.75) * 0.07;

        /* Subtle lean in travel direction based on velocity (how fast rotY is changing) */
        const lean = (group.rotation.y / (Math.PI / 2)) * 0.05;
        robot.rotation.z = lean;
      }

      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(fbTimer);
      window.removeEventListener("resize", onResize);
      ScrollTrigger.getAll().forEach((t) => t.kill());
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position:      "fixed",
        top:           0,
        left:          0,
        width:         "100%",
        height:        "100%",
        pointerEvents: "none",
        zIndex:        50,
      }}
    />
  );
}