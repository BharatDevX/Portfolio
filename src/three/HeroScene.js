import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

export default function initHeroScene() {

  const canvas = document.getElementById("three-canvas");

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  });

  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );

  camera.position.set(0, 1.2, 4);

  const loader = new GLTFLoader();

  loader.load("/models/robot.glb", (gltf) => {

    const robot = gltf.scene;

    robot.scale.set(1.2,1.2,1.2);

    scene.add(robot);

    function animate() {

      robot.rotation.y += 0.01;

      renderer.render(scene, camera);

      requestAnimationFrame(animate);
    }

    animate();
  });

  const light = new THREE.HemisphereLight(0xffffff, 0x444444, 2);

  scene.add(light);
}