import { useEffect, useRef } from "react";

// Subtle Three.js layer for the hero: a slowly rotating architectural
// wireframe (room volumes + ring lights echoing Nahom's pendants) with
// drifting bronze dust. Pauses off-screen / on hidden tab, respects
// prefers-reduced-motion, caps pixel ratio, cleans up on unmount.
export default function ThreeHero() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let renderer, scene, camera, group, dust, raf, disposed = false;
    let mouseX = 0, mouseY = 0, visible = true;

    (async () => {
      const THREE = await import("three");
      if (disposed) return;
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(w, h);
      mount.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
      camera.position.set(0, 0.4, 11);

      group = new THREE.Group();
      const line = (geo, color, opacity) =>
        new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));

      // Nested room volumes
      const rooms = [
        [5.6, 3.6, 3.2, 0.5], [4.2, 2.7, 2.4, 0.38], [2.8, 1.8, 1.6, 0.3],
      ];
      rooms.forEach(([rw, rh, rd, op], i) => {
        const m = line(new THREE.BoxGeometry(rw, rh, rd), i === 0 ? 0xc9a15a : 0xf5f1e8, op);
        m.position.set(2.6, 0.1, -i * 0.4);
        group.add(m);
      });
      // Ring pendants
      [1.15, 0.85, 0.55].forEach((r, i) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r, 0.012, 8, 90),
          new THREE.MeshBasicMaterial({ color: 0xc9a15a, transparent: true, opacity: 0.75 - i * 0.15 })
        );
        ring.rotation.x = Math.PI / 2.25;
        ring.position.set(2.6, 1.5 - i * 0.34, 0.6);
        group.add(ring);
      });
      // Bronze dust
      const count = 260;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 16;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
      }
      const dg = new THREE.BufferGeometry();
      dg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xc9a15a, size: 0.035, transparent: true, opacity: 0.65 }));
      scene.add(dust);
      scene.add(group);

      const onMove = (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      const onResize = () => {
        const nw = mount.clientWidth, nh = mount.clientHeight;
        camera.aspect = nw / nh; camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      };
      const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.02 });
      io.observe(mount);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("resize", onResize);

      const clock = new THREE.Clock();
      const animate = () => {
        raf = requestAnimationFrame(animate);
        if (!visible || document.hidden) return;
        const t = clock.getElapsedTime();
        group.rotation.y = Math.sin(t * 0.12) * 0.32 + mouseX * 0.14;
        group.rotation.x = Math.cos(t * 0.09) * 0.06 - mouseY * 0.05;
        group.position.y = Math.sin(t * 0.35) * 0.12;
        dust.rotation.y = t * 0.016;
        renderer.render(scene, camera);
      };
      animate();

      mount._cleanup = () => {
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("resize", onResize);
      };
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      mount._cleanup?.();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
      scene?.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
    };
  }, []);

  return <div ref={mountRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />;
}
