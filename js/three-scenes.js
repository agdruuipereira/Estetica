/* ==========================================================================
   Dra. Lis Lopes | Estética Avançada — Camada 3D "Quiet Luxury"
   - Hero WebGL (Three.js): halo orbital de ouro acetinado + poeira de ouro
     flutuante com paralaxe sutil ao mouse.
   - Seção Procedimentos WebGL (Three.js): anel/arco escultórico minimalista
     girando de forma orgânica ao rolar.
   - Tilt 3D físico + reflexo especular dourado suave em cards e arcos
     (somente em dispositivos com cursor fino).
   Performance: DPR limitado a 2, pausa offscreen / document.hidden,
   fallback silencioso se WebGL ou prefers-reduced-motion estiverem ativos.
   ========================================================================== */

(function () {
  "use strict";

  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer =
    window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  function canUseWebGL() {
    if (reducedMotion || typeof window.THREE === "undefined") return false;
    try {
      const c = document.createElement("canvas");
      return !!(window.WebGLRenderingContext && (c.getContext("webgl") || c.getContext("experimental-webgl")));
    } catch {
      return false;
    }
  }

  /* Cria textura circular suave para partículas douradas (zero quadrados brutos) */
  function createGoldGlowTexture(THREE) {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const g = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255, 240, 200, 1)");
    g.addColorStop(0.28, "rgba(212, 175, 122, 0.85)");
    g.addColorStop(0.65, "rgba(201, 162, 77, 0.2)");
    g.addColorStop(1, "rgba(201, 162, 77, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }

  /* ---- 1. Cena 3D do Hero: Escultura Orbital & Poeira de Ouro ---- */
  function initHero3D() {
    const container = document.getElementById("heroCanvas");
    if (!container || !canUseWebGL()) return null;

    const THREE = window.THREE;
    const scene = new THREE.Scene();

    const getSize = () => ({
      w: Math.max(container.clientWidth, 1),
      h: Math.max(container.clientHeight, 1)
    });
    const init = getSize();
    const camera = new THREE.PerspectiveCamera(42, init.w / init.h, 0.1, 100);
    camera.position.set(0, 0, 9.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(init.w, init.h);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Luzes quentes de joalheria
    const ambient = new THREE.AmbientLight(0xfff1d6, 0.65);
    scene.add(ambient);
    const keyLight = new THREE.PointLight(0xffdfb0, 2.2, 24);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xc9a24d, 1.8, 22);
    rimLight.position.set(-5, -3, 3);
    scene.add(rimLight);

    // Onda de seda 3D escura com reflexos dourados sutis (inspiração liquid satin)
    const silkGeo = new THREE.PlaneGeometry(24, 15, 48, 32);
    const silkMat = new THREE.MeshStandardMaterial({
      color: 0x16120d,
      emissive: 0x261d11,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.38,
      transparent: true,
      opacity: 0.48,
      side: THREE.DoubleSide
    });
    const silkMesh = new THREE.Mesh(silkGeo, silkMat);
    silkMesh.rotation.x = -0.35;
    silkMesh.position.set(0, -1.2, -4.6);
    scene.add(silkMesh);
    const baseZ = new Float32Array(silkGeo.attributes.position.array.length / 3);
    for (let i = 0; i < baseZ.length; i++) {
      baseZ[i] = silkGeo.attributes.position.getZ(i);
    }

    // Grupo escultórico posicionado discretamente no lado direito (atrás do contorno facial)
    const sculpture = new THREE.Group();
    sculpture.position.set(2.8, 0.15, -1.6);
    scene.add(sculpture);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af7a,
      metalness: 0.92,
      roughness: 0.24,
      transparent: true,
      opacity: 0.34
    });

    const thinGoldMat = new THREE.MeshStandardMaterial({
      color: 0xc9a24d,
      metalness: 0.88,
      roughness: 0.32,
      transparent: true,
      opacity: 0.26
    });

    // Anel principal delicado + arco orbital secundário
    const torusGeo1 = new THREE.TorusGeometry(2.85, 0.014, 16, 128);
    const ring1 = new THREE.Mesh(torusGeo1, goldMat);
    ring1.rotation.set(0.45, -0.35, 0.2);
    sculpture.add(ring1);

    const torusGeo2 = new THREE.TorusGeometry(3.45, 0.009, 12, 128);
    const ring2 = new THREE.Mesh(torusGeo2, thinGoldMat);
    ring2.rotation.set(-0.55, 0.6, -0.15);
    sculpture.add(ring2);

    // Pequena esfera pérola-ouro orbital (ponto focal de joia)
    const orbGeo = new THREE.SphereGeometry(0.065, 20, 20);
    const orbMat = new THREE.MeshStandardMaterial({
      color: 0xf4e0b5,
      emissive: 0xc9a24d,
      emissiveIntensity: 0.55,
      metalness: 0.9,
      roughness: 0.15
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    orb.position.set(2.85, 0, 0);
    ring1.add(orb);

    // Partículas finíssimas de folha de ouro
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.35) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const glowTex = createGoldGlowTexture(THREE);
    const pMat = new THREE.PointsMaterial({
      map: glowTex,
      size: 0.16,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Estado de animação e visibilidade
    let pointerX = 0;
    let pointerY = 0;
    let visible = true;
    let rafId = 0;
    const clock = new THREE.Clock();

    const onMove = (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (finePointer) window.addEventListener("pointermove", onMove, { passive: true });

    const onResize = () => {
      const s = getSize();
      camera.aspect = s.w / s.h;
      camera.updateProjectionMatrix();
      renderer.setSize(s.w, s.h);
      sculpture.position.x = s.w < 720 ? 0.6 : 2.8;
    };
    onResize();
    window.addEventListener("resize", onResize, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0] ? entries[0].isIntersecting : true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const onVis = () => {
      if (document.hidden) visible = false;
      else visible = true;
    };
    document.addEventListener("visibilitychange", onVis);

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();
      // Ondulação orgânica lenta do tecido acetinado
      const posAttr = silkGeo.attributes.position;
      for (let i = 0; i < baseZ.length; i++) {
        const px = posAttr.getX(i);
        const py = posAttr.getY(i);
        posAttr.setZ(
          i,
          baseZ[i] +
            Math.sin(px * 0.32 + t * 0.45) * 0.42 +
            Math.cos(py * 0.38 + t * 0.35) * 0.32
        );
      }
      posAttr.needsUpdate = true;
      silkGeo.computeVertexNormals();
      ring1.rotation.z = t * 0.075;
      ring1.rotation.y = -0.35 + pointerX * 0.16 + Math.sin(t * 0.25) * 0.08;
      ring1.rotation.x = 0.45 + pointerY * 0.12;
      ring2.rotation.z = -t * 0.05;
      ring2.rotation.x = -0.55 - pointerY * 0.1;
      particles.rotation.y = t * 0.015 + pointerX * 0.04;
      particles.rotation.x = pointerY * 0.03;
      renderer.render(scene, camera);
    };
    tick();

    const onContextLost = (e) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
    };
    const onContextRestored = () => {
      tick();
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
      silkGeo.dispose();
      silkMat.dispose();
      torusGeo1.dispose();
      torusGeo2.dispose();
      orbGeo.dispose();
      pGeo.dispose();
      goldMat.dispose();
      thinGoldMat.dispose();
      orbMat.dispose();
      pMat.dispose();
      glowTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }

  /* ---- 2. Escultura 3D sutil atrás dos Procedimentos (Torus Knot minimalista) ---- */
  function initProcedures3D() {
    const container = document.getElementById("proc3dCanvas");
    if (!container || !canUseWebGL()) return null;

    const THREE = window.THREE;
    const scene = new THREE.Scene();
    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 50);
    camera.position.z = 7.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const light1 = new THREE.DirectionalLight(0xf6dfb4, 1.8);
    light1.position.set(4, 5, 5);
    scene.add(light1);
    const light2 = new THREE.AmbientLight(0x8e7142, 0.65);
    scene.add(light2);

    const knotGeo = new THREE.TorusKnotGeometry(1.55, 0.032, 160, 16, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xc9a24d,
      metalness: 0.94,
      roughness: 0.22,
      transparent: true,
      opacity: 0.28
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    scene.add(knot);

    let visible = false;
    let rafId = 0;
    const clock = new THREE.Clock();

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0] ? entries[0].isIntersecting : false;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onResize = () => {
      const nw = Math.max(container.clientWidth, 1);
      const nh = Math.max(container.clientHeight, 1);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize, { passive: true });

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();
      const scrollFactor = window.scrollY * 0.0007;
      knot.rotation.x = t * 0.12 + scrollFactor;
      knot.rotation.y = t * 0.18 + scrollFactor * 1.4;
      renderer.render(scene, camera);
    };
    tick();

    const onContextLost = (e) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
    };
    const onContextRestored = () => {
      tick();
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
      knotGeo.dispose();
      knotMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }

  /* ---- 3. Tilt 3D físico + reflexo especular em cartões e arcos ---- */
  function initTilt3D() {
    if (reducedMotion || !finePointer) return;
    const els = document.querySelectorAll("[data-tilt]");
    els.forEach((el) => {
      const maxDeg = Number(el.dataset.tilt) || 5;
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * maxDeg * 2;
        const ry = (px - 0.5) * maxDeg * 2;
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const cleanups = [initHero3D(), initProcedures3D()].filter(Boolean);
    initTilt3D();
    window.addEventListener("beforeunload", () => {
      cleanups.forEach((fn) => fn());
    });
  });
})();
