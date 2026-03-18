import * as THREE from "three";

export default function makeProjectScene(canvasId, color1, color2) {

  const canvas = document.getElementById(canvasId);

  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true
  });

  renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    55,
    canvas.offsetWidth / canvas.offsetHeight,
    0.1,
    50
  );

  camera.position.z = 4;

  const geometry = new THREE.IcosahedronGeometry(1.2, 1);

  const material = new THREE.MeshStandardMaterial({
    color: color1
  });

  const mesh = new THREE.Mesh(geometry, material);

  scene.add(mesh);

  const light = new THREE.PointLight(color1, 5);

  light.position.set(3, 3, 3);

  scene.add(light);
  scene.add(new THREE.AmbientLight(0xffffff, 0.3));

  function animate() {

    mesh.rotation.x += 0.01;
    mesh.rotation.y += 0.02;

    renderer.render(scene, camera);

    requestAnimationFrame(animate);
  }

  animate();
}