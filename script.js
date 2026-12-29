(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  /* ========================================================================
     0. BUILD 8 TRUE 3D GLASS PANELS (Exact 8 Technical Themes)
     ======================================================================== */
  const PANEL_DEFS = [
    {
      id: "programming",
      code: "01",
      label: "PROGRAMMING",
      badge: "ACTIVE LEARNING",
      title: "I turn logic into code.",
      edge: "#67e8f9",
      tint: "rgba(10, 22, 36, 0.4)",
      glow: "rgba(103, 232, 249, 0.26)",
      colorA: 0x67e8f9,
      colorB: 0x38bdf8,
      body: "Understanding core programming concepts, writing Java solutions and developing structured problem-solving habits.",
      html: `
        <div class="gp-visual gp-code" aria-hidden="true">
          <span class="c-muted">// Structured Java logic</span>
          <span><b class="c-accent">while</b> (left &lt; right) {</span>
          <span>&nbsp;&nbsp;<b class="c-accent">int</b> mid = left + (right - left) / 2;</span>
          <span>&nbsp;&nbsp;solve(mid);</span>
          <span>}</span>
        </div>
        <div class="gp-chips">
          <span class="gp-chip is-live">Java</span>
          <span class="gp-chip is-live">Programming Fundamentals</span>
        </div>`,
      meta: "SLIDE 01 · PROGRAMMING"
    },
    {
      id: "dsa",
      code: "02",
      label: "DSA",
      badge: "ACTIVE PRACTICE",
      title: "Think beyond brute force.",
      edge: "#f472b6",
      tint: "rgba(34, 14, 34, 0.42)",
      glow: "rgba(244, 114, 182, 0.26)",
      colorA: 0xf472b6,
      colorB: 0xa78bfa,
      body: "Learning to recognize algorithmic patterns, optimize solutions and understand time and space complexity.",
      html: `
        <div class="gp-visual gp-array" aria-hidden="true">
          <div class="gp-array-label">SLIDING WINDOW [ l .. r ]</div>
          <div class="gp-array-cells">
            <span>2</span><span class="is-win">4</span><span class="is-win">1</span><span class="is-win">7</span><span>3</span><span>5</span>
          </div>
        </div>
        <div class="gp-chips">
          <span class="gp-chip is-live">Arrays</span>
          <span class="gp-chip is-live">Strings</span>
          <span class="gp-chip is-live">Prefix Sum</span>
          <span class="gp-chip is-live">Sliding Window</span>
          <span class="gp-chip is-live">Modular Arithmetic</span>
        </div>`,
      meta: "SLIDE 02 · DATA STRUCTURES & ALGORITHMS"
    },
    {
      id: "frontend",
      code: "03",
      label: "FRONTEND",
      badge: "ACTIVE LEARNING",
      title: "From markup to experience.",
      edge: "#a78bfa",
      tint: "rgba(22, 16, 42, 0.4)",
      glow: "rgba(167, 139, 250, 0.26)",
      colorA: 0xa78bfa,
      colorB: 0x67e8f9,
      body: "Creating structured web pages and turning designs into responsive, functional interfaces.",
      html: `
        <div class="gp-visual gp-browser" aria-hidden="true">
          <div class="gp-browser-bar"><i></i><i></i><i></i><span>Semantic Layout · Responsive UI</span></div>
          <div class="gp-browser-grid">
            <span class="b-box is-hi">HTML</span>
            <span class="b-box">CSS</span>
            <span class="b-box is-hi">JS</span>
          </div>
        </div>
        <div class="gp-chips">
          <span class="gp-chip is-live">HTML</span>
          <span class="gp-chip is-live">CSS</span>
          <span class="gp-chip is-live">JavaScript</span>
        </div>`,
      meta: "SLIDE 03 · FRONTEND DEVELOPMENT"
    },
    {
      id: "interactive-web",
      code: "04",
      label: "DOM & EVENTS",
      badge: "ACTIVE LEARNING",
      title: "Make every interaction count.",
      edge: "#818cf8",
      tint: "rgba(16, 18, 44, 0.42)",
      glow: "rgba(129, 140, 248, 0.26)",
      colorA: 0x818cf8,
      colorB: 0xf472b6,
      body: "Working with browser elements, handling user interactions and building dynamic web experiences.",
      html: `
        <div class="gp-visual gp-flow" aria-hidden="true">
          <span>EVENT</span><i>→</i><span class="is-hi">HANDLER</span><i>→</i><span>DOM</span>
        </div>
        <div class="gp-chips">
          <span class="gp-chip is-live">DOM</span>
          <span class="gp-chip is-live">Events</span>
          <span class="gp-chip is-live">Event Handling</span>
          <span class="gp-chip is-live">JavaScript</span>
        </div>`,
      meta: "SLIDE 04 · INTERACTIVE WEB DEVELOPMENT"
    },
    {
      id: "math",
      code: "05",
      label: "MATH",
      badge: "FOUNDATIONS",
      title: "Understand the mathematics behind computing.",
      edge: "#38bdf8",
      tint: "rgba(10, 22, 42, 0.4)",
      glow: "rgba(56, 189, 248, 0.24)",
      colorA: 0x38bdf8,
      colorB: 0x67e8f9,
      body: "Exploring vectors, matrices, functions, counting and statistical reasoning to strengthen computational thinking.",
      html: `
        <div class="gp-visual gp-math" aria-hidden="true">
          <span class="m-sym">Ax = b</span>
          <span class="m-sym">∑ xᵢ</span>
          <span class="m-sym">∀n ∈ ℕ</span>
          <span class="m-sym">P(A|B)</span>
        </div>
        <div class="gp-chips">
          <span class="gp-chip is-live">Linear Algebra</span>
          <span class="gp-chip is-live">Discrete Mathematics</span>
          <span class="gp-chip is-live">Statistics</span>
        </div>`,
      meta: "SLIDE 05 · MATHEMATICAL FOUNDATIONS"
    },
    {
      id: "problem-solving",
      code: "06",
      label: "DEBUGGING",
      badge: "DAILY PRACTICE",
      title: "Debug. Trace. Improve.",
      edge: "#fb923c",
      tint: "rgba(38, 20, 12, 0.4)",
      glow: "rgba(251, 146, 60, 0.24)",
      colorA: 0xfb923c,
      colorB: 0xf472b6,
      body: "Breaking complex problems into smaller steps, understanding failed approaches and improving solutions through practice.",
      html: `
        <div class="gp-visual gp-flow" aria-hidden="true">
          <span>TRACE</span><i>→</i><span class="is-hi">DEBUG</span><i>→</i><span>OPTIMIZE</span>
        </div>
        <div class="gp-chips">
          <span class="gp-chip is-live">Dry Runs</span>
          <span class="gp-chip is-live">Edge Cases</span>
          <span class="gp-chip is-live">Complexity Analysis</span>
          <span class="gp-chip is-live">Logical Thinking</span>
        </div>`,
      meta: "SLIDE 06 · PROBLEM SOLVING"
    },
    {
      id: "project-dev",
      code: "07",
      label: "PROJECTS",
      badge: "SHIPPED & ACTIVE",
      title: "Knowledge means nothing without implementation.",
      edge: "#34d399",
      tint: "rgba(10, 32, 26, 0.42)",
      glow: "rgba(52, 211, 153, 0.28)",
      colorA: 0x34d399,
      colorB: 0x67e8f9,
      body: "Applying concepts through practical development, building interactive experiences and documenting my work.",
      html: `
        <div class="gp-visual gp-flow" aria-hidden="true">
          <span>CODE</span><i>→</i><span>GIT</span><i>→</i><span class="is-hi">DEPLOY</span>
        </div>
        <div class="gp-chips">
          <span class="gp-chip is-live">HTML</span>
          <span class="gp-chip is-live">CSS</span>
          <span class="gp-chip is-live">JavaScript</span>
          <span class="gp-chip is-live">Git</span>
          <span class="gp-chip is-live">GitHub</span>
        </div>`,
      projectId: "typing-speed-app",
      liveUrl: "projects/typing-app/",
      meta: "SLIDE 07 · PROJECT DEVELOPMENT"
    },
    {
      id: "future-direction",
      code: "08",
      label: "FUTURE",
      badge: "PLANNED LEARNING",
      title: "Building towards full-stack engineering.",
      edge: "#facc15",
      tint: "rgba(32, 26, 12, 0.42)",
      glow: "rgba(250, 204, 21, 0.24)",
      colorA: 0xfacc15,
      colorB: 0x67e8f9,
      body: "Expanding my current foundations into larger applications, deeper engineering concepts and real-world software projects.",
      html: `
        <div class="gp-visual gp-flow" aria-hidden="true">
          <span>CLIENT</span><i>→</i><span class="is-hi">API</span><i>→</i><span>DB</span>
        </div>
        <div class="gp-chips">
          <span class="gp-chip">Backend Development</span>
          <span class="gp-chip">Databases</span>
          <span class="gp-chip">Software Engineering</span>
          <span class="gp-chip">Advanced Projects</span>
        </div>`,
      meta: "SLIDE 08 · PLANNED LEARNING DIRECTION"
    }
  ];

  // Render glass panels & left-side rail
  const panelsWorld = document.getElementById("panels-world");
  const stageRail = document.getElementById("stage-rail");
  if (panelsWorld) {
    panelsWorld.innerHTML = PANEL_DEFS.map(
      (p, i) => `
        <article
          class="glass-panel-3d"
          data-panel-index="${i}"
          style="--panel-edge:${p.edge};--panel-tint:${p.tint};--panel-glow:${p.glow}"
        >
          <div class="gp-head">
            <span class="gp-index">${p.code} // ${p.label}</span>
            <span class="gp-badge">${p.badge}</span>
          </div>
          <div>
            <h2 class="gp-title">${p.title}</h2>
            <p class="gp-body">${p.body}</p>
            ${p.html}
          </div>
          <div class="gp-foot">
            <span class="gp-meta">${p.meta}</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${
                p.liveUrl
                  ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="gp-btn">Open App ↗</a>`
                  : ""
              }
              ${
                p.projectId
                  ? `<button type="button" class="gp-btn" data-open-proj="${p.projectId}">View Brief ↗</button>`
                  : ""
              }
            </div>
          </div>
        </article>
      `
    ).join("");

    panelsWorld.querySelectorAll("[data-open-proj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const proj = data.projects.find((pr) => pr.id === btn.dataset.openProj);
        if (proj) openModal(proj);
      });
    });
  }

  if (stageRail) {
    stageRail.innerHTML = PANEL_DEFS.map(
      (p, i) => `
        <button type="button" class="rail-dot-btn ${i === 0 ? "is-active" : ""}" data-jump="${i}">
          <span class="sq"></span>
          <span>${p.code} ${p.label}</span>
        </button>`
    ).join("");
  }

  /* ========================================================================
     1. THREE.JS WEBGL CENTRAL VERTICAL PARTICLE STRUCTURE & ORBITAL RINGS
     ======================================================================== */
  let threeState = { progress: 0, targetColorA: null, targetColorB: null };

  (function initThree() {
    const canvas = document.getElementById("webgl-canvas");
    if (!canvas || !window.THREE) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Soft glowing radial particle sprite texture (no ugly squares!)
    function makeGlowSprite() {
      const s = 64;
      const c = document.createElement("canvas");
      c.width = s;
      c.height = s;
      const cx = c.getContext("2d");
      const g = cx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.28, "rgba(255,255,255,0.72)");
      g.addColorStop(0.65, "rgba(255,255,255,0.16)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      cx.fillStyle = g;
      cx.fillRect(0, 0, s, s);
      return new THREE.CanvasTexture(c);
    }

    // Central Vertical Colourful Particle Column (Double-Helix Ribbon + Organic Nebula)
    const isMobile = window.innerWidth < 760;
    const COUNT = isMobile ? 950 : 2400;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const baseData = [];
    const palette = [
      new THREE.Color(0x67e8f9),
      new THREE.Color(0xa78bfa),
      new THREE.Color(0xf472b6),
      new THREE.Color(0xfacc15),
      new THREE.Color(0x34d399)
    ];

    for (let i = 0; i < COUNT; i++) {
      const y = (Math.random() - 0.5) * 14;
      const isCore = i < COUNT * 0.68;
      const strand = i % 2 === 0 ? 0 : Math.PI;
      const angle = y * 0.72 + strand + (Math.random() - 0.5) * (isCore ? 1.1 : 5.5);
      const radius = isCore
        ? 0.55 + Math.pow(Math.random(), 1.4) * 2.15
        : 2.2 + Math.random() * 5.2;

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * radius;

      const col = palette[i % palette.length];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      baseData.push({ angle, radius, y, speed: 0.25 + Math.random() * 0.55, isCore });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: window.innerWidth < 760 ? 0.14 : 0.115,
      map: makeGlowSprite(),
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    const column = new THREE.Points(geo, mat);
    scene.add(column);

    // Subtle 3D Orbital Rings framing the particle column
    const ringGeo1 = new THREE.TorusGeometry(2.6, 0.012, 12, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    scene.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.35, 0.01, 12, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.34;
    ring2.rotation.y = Math.PI * 0.2;
    scene.add(ring2);

    const mouse = { x: 0, y: 0 };
    window.addEventListener("mousemove", (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();
    const curTintA = new THREE.Color(0x67e8f9);
    const curTintB = new THREE.Color(0xa78bfa);

    function animate() {
      requestAnimationFrame(animate);
      if (document.hidden) return;
      const t = clock.getElapsedTime();
      const prog = threeState.progress;

      if (threeState.targetColorA) curTintA.lerp(threeState.targetColorA, 0.04);
      if (threeState.targetColorB) curTintB.lerp(threeState.targetColorB, 0.04);
      ringMat1.color.copy(curTintA);
      ringMat2.color.copy(curTintB);

      // Organic vertical turbulence + scroll-coupled rotation!
      column.rotation.y = t * 0.12 + prog * Math.PI * 2.4;
      column.rotation.z = Math.sin(t * 0.25) * 0.06 + prog * 0.25;
      ring1.rotation.z = t * 0.22 + prog * Math.PI * 3;
      ring2.rotation.z = -t * 0.16 - prog * Math.PI * 2.2;

      const posAttr = geo.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < COUNT; i++) {
        const b = baseData[i];
        const wave = Math.sin(t * b.speed + b.y * 0.65 + prog * 8) * (b.isCore ? 0.18 : 0.28);
        const r = b.radius + wave;
        arr[i * 3] = Math.cos(b.angle) * r;
        arr[i * 3 + 2] = Math.sin(b.angle) * r;
      }
      posAttr.needsUpdate = true;

      // Camera breathes softly with scroll & mouse
      camera.position.x += (mouse.x * 0.65 - camera.position.x) * 0.04;
      camera.position.y += (-mouse.y * 0.4 - camera.position.y) * 0.04;
      camera.position.z = 7.6 - Math.sin(prog * Math.PI) * 1.4;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }

    animate();
  })();

  /* ========================================================================
     2. CINEMATIC INTRO TIMELINE (Orb -> Orbital Rings -> PRADEEP -> PORTFOLIO)
     ======================================================================== */
  const introOverlay = document.getElementById("intro-overlay");
  const orbWrap = document.getElementById("intro-orb-wrap");
  const coreDot = document.getElementById("intro-core-dot");
  const introBar = document.getElementById("intro-bar");
  const rings = document.querySelectorAll(".intro-ring");
  const introMorph = document.getElementById("intro-morph");
  const introCaption = document.getElementById("intro-caption");
  const introSkip = document.getElementById("intro-skip");
  const replayBtn = document.getElementById("replay-intro");

  let introTimers = [];
  let morphTimer = null;
  let assembleDotsFn = null;
  let scatterDotsFn = null;

  function clearIntro() {
    introTimers.forEach(clearTimeout);
    introTimers = [];
    if (morphTimer) {
      clearInterval(morphTimer);
      morphTimer = null;
    }
  }

  function finishIntro() {
    clearIntro();
    introOverlay?.classList.add("is-done");
    document.body.classList.remove("is-intro");
    try {
      sessionStorage.setItem("pd_intro_seen", "1");
    } catch (_) {}
    if (assembleDotsFn) assembleDotsFn();
  }

  function morphText(from, to, ms, done) {
    let i = 0;
    const max = Math.max(from.length, to.length);
    const chars = from.padEnd(max, " ").split("");
    introMorph.textContent = from;
    morphTimer = setInterval(() => {
      i++;
      for (let k = 0; k < max; k++) if (k < i) chars[k] = to[k] || "";
      introMorph.textContent = chars.join("").trimEnd();
      if (i >= max) {
        clearInterval(morphTimer);
        morphTimer = null;
        introMorph.textContent = to;
        done?.();
      }
    }, ms);
  }

  function playIntro(force = false) {
    let seen = false;
    try {
      seen = sessionStorage.getItem("pd_intro_seen") === "1";
    } catch (_) {}
    if (
      !introOverlay ||
      (!force && seen) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      finishIntro();
      return;
    }
    clearIntro();
    document.body.classList.add("is-intro");
    introOverlay.classList.remove("is-done");
    orbWrap.classList.remove("is-fade");
    coreDot.classList.remove("is-in");
    introBar.classList.remove("is-in");
    rings.forEach((r) => r.classList.remove("is-in"));
    introMorph.classList.remove("is-visible");
    introMorph.textContent = "";
    introCaption.classList.remove("is-visible");
    if (scatterDotsFn) scatterDotsFn();

    introTimers.push(setTimeout(() => coreDot.classList.add("is-in"), 80));
    introTimers.push(setTimeout(() => rings.forEach((r) => r.classList.add("is-in")), 340));
    introTimers.push(setTimeout(() => introBar.classList.add("is-in"), 680));
    introTimers.push(
      setTimeout(() => {
        orbWrap.classList.add("is-fade");
        introMorph.textContent = "PRADEEP";
        introMorph.classList.add("is-visible");
        introCaption.classList.add("is-visible");
      }, 1220)
    );
    introTimers.push(setTimeout(() => morphText("PRADEEP", "PORTFOLIO", 75), 1840));
    introTimers.push(setTimeout(finishIntro, 2950));
  }

  introSkip?.addEventListener("click", finishIntro);
  introOverlay?.addEventListener("click", finishIntro);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && introOverlay && !introOverlay.classList.contains("is-done")) {
      finishIntro();
    }
  });
  replayBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    playIntro(true);
  });

  /* ========================================================================
     3. PERSON-ONLY DOTTED PORTRAIT (NO background!)
     ======================================================================== */
  (function initPersonDots() {
    const canvas = document.getElementById("person-canvas");
    const fallback = document.getElementById("person-fallback");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let dots = [];
    let assembled = false;
    let loaded = false;
    const img = new Image();
    img.src = "assets/pradeep-cutout.jpg";
    const mouse = { x: -999, y: -999, active: false };

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    });

    scatterDotsFn = () => {
      assembled = false;
      dots.forEach((p) => {
        const a = Math.random() * Math.PI * 2;
        const d = Math.random() * Math.max(w, h) * 0.52;
        p.sx = w * 0.5 + Math.cos(a) * d;
        p.sy = h * 0.45 + Math.sin(a) * d;
      });
    };
    assembleDotsFn = () => (assembled = true);

    function build() {
      if (!loaded || !w || !h) return;
      const off = document.createElement("canvas");
      const octx = off.getContext("2d", { willReadFrequently: true });
      const targetH = Math.min(h * 0.9, 780);
      const aspect = img.naturalWidth / img.naturalHeight;
      off.width = Math.round(targetH * aspect);
      off.height = Math.round(targetH);
      octx.drawImage(img, 0, 0, off.width, off.height);

      let px;
      try {
        px = octx.getImageData(0, 0, off.width, off.height).data;
      } catch (e) {
        fallback?.classList.add("is-visible");
        return;
      }
      fallback?.classList.remove("is-visible");
      const ox = (w - off.width) / 2;
      const oy = h - off.height + 14;
      const gap = w < 640 ? 6 : 5;
      const next = [];
      for (let y = 0; y < off.height; y += gap) {
        for (let x = 0; x < off.width; x += gap) {
          const i = (y * off.width + x) * 4;
          const lum = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
          if (lum < 0.085) continue;
          const v = Math.min(1, Math.pow(lum, 0.85) * 1.15);
          const a = Math.random() * Math.PI * 2;
          const d = Math.random() * Math.max(w, h) * 0.5;
          const sx = w * 0.5 + Math.cos(a) * d;
          const sy = h * 0.45 + Math.sin(a) * d;
          next.push({
            tx: ox + x,
            ty: oy + y,
            sx,
            sy,
            x: assembled ? ox + x : sx,
            y: assembled ? oy + y : sy,
            vx: 0,
            vy: 0,
            size: Math.max(1.05, v * 2.3),
            alpha: Math.min(0.95, v * 0.92 + 0.08),
            tint: v > 0.65 ? "255,255,255" : v > 0.38 ? "226,232,240" : "180,192,210"
          });
        }
      }
      dots = next;
    }

    function resize() {
      const p = canvas.parentElement;
      if (!p) return;
      w = p.clientWidth;
      h = p.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function tick() {
      requestAnimationFrame(tick);
      if (document.hidden) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        ctx.clearRect(0, 0, w, h);
        const mx = mouse.x - rect.left;
        const my = mouse.y - rect.top;
        for (let i = 0; i < dots.length; i++) {
          const p = dots[i];
          const tx = assembled ? p.tx : p.sx;
          const ty = assembled ? p.ty : p.sy;
          const e = assembled ? 0.072 : 0.04;
          p.vx += (tx - p.x) * e;
          p.vy += (ty - p.y) * e;
          if (assembled && mouse.active) {
            const dx = p.x - mx;
            const dy = p.y - my;
            const d2 = dx * dx + dy * dy;
            if (d2 < 10500 && d2 > 1) {
              const d = Math.sqrt(d2);
              const f = (1 - d / 102) * 5.6;
              p.vx += (dx / d) * f;
              p.vy += (dy / d) * f;
            }
          }
          p.vx *= 0.8;
          p.vy *= 0.8;
          p.x += p.vx;
          p.y += p.vy;
          ctx.fillStyle = `rgba(${p.tint},${p.alpha.toFixed(2)})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }
    }

    img.addEventListener("load", () => {
      loaded = true;
      resize();
    });
    img.addEventListener("error", () => fallback?.classList.add("is-visible"));
    window.addEventListener("resize", () => {
      clearTimeout(resize._t);
      resize._t = setTimeout(resize, 160);
    });
    resize();
    tick();
  })();

  playIntro();

  /* ========================================================================
     4. GSAP SCROLLTRIGGER — PINNED 3D ROTATING GLASS PANEL ENGINE
     Scroll forward -> advances panels smoothly through 3D space.
     Scroll backward -> reverses every rotation & depth transform cleanly!
     ======================================================================== */
  const panels = Array.from(document.querySelectorAll(".glass-panel-3d"));
  const railBtns = Array.from(document.querySelectorAll(".rail-dot-btn"));
  const counterEl = document.getElementById("stage-counter");
  const barFillEl = document.getElementById("stage-bar-fill");
  const totalPanels = panels.length;
  let scrollTriggerInstance = null;

  let targetProgress = 0;
  let smoothProgress = 0;
  let lastRenderedProgress = -1;
  let cachedIsMobile = window.innerWidth < 760;

  function applyPanelTransforms(progress) {
    threeState.progress = progress;
    const scaled = progress * (totalPanels - 1);
    const activeIdx = Math.round(scaled);

    if (counterEl) {
      counterEl.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(totalPanels).padStart(2, "0")}`;
    }
    if (barFillEl) {
      barFillEl.style.width = `${(progress * 100).toFixed(2)}%`;
    }

    railBtns.forEach((btn, idx) => btn.classList.toggle("is-active", idx === activeIdx));

    // Sync Three.js orbital ring colours with active glass panel
    const activeDef = PANEL_DEFS[activeIdx];
    if (activeDef && window.THREE) {
      threeState.targetColorA = new THREE.Color(activeDef.colorA);
      threeState.targetColorB = new THREE.Color(activeDef.colorB);
    }

    // GPU-only 3D transforms & opacity (zero per-frame filter blur repaints = silky 60fps!)
    const isMobile = cachedIsMobile;
    const spreadX = isMobile ? 44 : 340;
    const zBack = isMobile ? 360 : 520;
    const zFront = isMobile ? 290 : 440;
    const maxRotY = isMobile ? 16 : 38;

    panels.forEach((panel, i) => {
      const offset = i - scaled;
      const abs = Math.abs(offset);

      panel.classList.toggle("is-focused", abs < 0.45);

      if (abs > (isMobile ? 0.92 : 2.3)) {
        panel.style.opacity = "0";
        panel.style.visibility = "hidden";
        return;
      }
      panel.style.visibility = "visible";

      // Dynamic reflection sweeps smoothly across glass surface
      const sheenX = -26 + Math.max(-1.6, Math.min(1.6, -offset)) * 34;
      panel.style.setProperty("--sheen-x", `${sheenX.toFixed(1)}%`);

      const side = i % 2 === 0 ? 1 : -1;
      let tx = 0;
      let ty = 0;
      let tz = 0;
      let rotY = 0;
      let rotX = 0;
      let rotZ = 0;
      let scale = 1;
      let opacity = 1;

      if (offset >= 0) {
        tx = Math.sin(offset * 0.9) * spreadX * side;
        ty = -offset * (isMobile ? 18 : 28);
        tz = -offset * zBack;
        rotY = offset * maxRotY * side;
        rotX = offset * (isMobile ? 6 : 9);
        rotZ = offset * (isMobile ? 1.5 : 2.4) * side;
        scale = Math.max(0.6, 1 - offset * 0.2);
        opacity = isMobile
          ? Math.max(0, 1 - Math.pow(offset / 0.88, 1.4))
          : Math.max(0, 1 - Math.pow(offset / 2.15, 1.55));
      } else {
        const past = Math.abs(offset);
        tx = -Math.sin(past * 0.9) * spreadX * side;
        ty = past * (isMobile ? 24 : 36);
        tz = past * zFront;
        rotY = -past * (maxRotY + 4) * side;
        rotX = -past * (isMobile ? 5 : 8);
        rotZ = -past * (isMobile ? 1.4 : 2.2) * side;
        scale = 1 + past * 0.12;
        opacity = isMobile
          ? Math.max(0, 1 - Math.pow(past / 0.72, 1.3))
          : Math.max(0, 1 - Math.pow(past / 1.15, 1.4));
      }

      panel.style.opacity = opacity.toFixed(3);
      panel.style.zIndex = String(Math.round(30 - abs * 10));
      panel.style.transform = `translate3d(calc(-50% + ${tx.toFixed(2)}px), calc(-50% + ${ty.toFixed(2)}px), ${tz.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    });
  }

  // Silky damped inertia loop (melts discrete wheel ticks into fluid 60fps glide!)
  (function smoothSlideLoop() {
    requestAnimationFrame(smoothSlideLoop);
    if (document.hidden) return;
    const diff = targetProgress - smoothProgress;
    if (Math.abs(diff) > 0.00015 || Math.abs(smoothProgress - lastRenderedProgress) > 0.00015) {
      smoothProgress += diff * 0.085;
      lastRenderedProgress = smoothProgress;
      applyPanelTransforms(smoothProgress);
    }
  })();

  window.addEventListener("resize", () => {
    cachedIsMobile = window.innerWidth < 760;
    applyPanelTransforms(smoothProgress);
  });

  // Initial pose before ScrollTrigger mounts
  applyPanelTransforms(0);

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    scrollTriggerInstance = ScrollTrigger.create({
      trigger: "#experience",
      start: "top top",
      end: `+=${(totalPanels - 1) * 96}%`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        targetProgress = self.progress;
      }
    });
  } else {
    window.addEventListener(
      "scroll",
      () => {
        const sec = document.getElementById("experience");
        if (!sec) return;
        targetProgress = Math.max(0, Math.min(1, (window.scrollY - sec.offsetTop) / Math.max(1, sec.offsetHeight)));
      },
      { passive: true }
    );
  }

  // Clickable left-side chapter rail jumps smoothly to exact panel scroll position!
  railBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.jump);
      if (scrollTriggerInstance) {
        const targetP = idx / Math.max(1, totalPanels - 1);
        const y = scrollTriggerInstance.start + targetP * (scrollTriggerInstance.end - scrollTriggerInstance.start);
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    });
  });

  /* ========================================================================
     5. REDESIGNED BELOW-3D SECTIONS: Projects Gallery, Interactive Timeline,
        Skills Dashboard & Coding Profiles (All strictly real data!)
     ======================================================================== */
  const pdIcons = {
    code: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    layout: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
    server: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/></svg>`,
    database: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/></svg>`,
    cpu: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>`,
    wrench: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    target: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="5"/></svg>`,
    github: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
    linkedin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    leetcode: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 6 2 12 8 18"/><line x1="12" y1="12" x2="21" y2="12"/><path d="M16 7l3 5-3 5"/></svg>`
  };

  function pdBadgeClass(status) {
    if (status === "completed") return "is-done";
    if (status === "current" || status === "in-progress") return "is-active";
    return "";
  }

  function buildProjectPreview(type) {
    switch (type) {
      case "portfolio":
        return `
          <div class="pd-mock pd-mock-featured" aria-hidden="true">
            <div class="pd-mock-bar"><i></i><i></i><i></i><span class="pd-mock-url">dasaripradeep000.github.io/Pradeep_Dasari_portfolio</span></div>
            <div class="pd-mock-stage">
              <strong>PORTFOLIO</strong>
              <span>Three.js · GSAP ScrollTrigger · Year 01</span>
            </div>
          </div>`;
      case "typing":
        return `<div class="pd-mock" aria-hidden="true"><div class="pd-mock-bar"><i></i><i></i><i></i></div><div class="pd-mock-lines"><span class="accent"></span><span></span><span class="short"></span></div></div>`;
      case "dashboard":
        return `<div class="pd-mock" aria-hidden="true"><div class="pd-mock-bar"><i></i><i></i><i></i></div><div class="pd-mock-grid3"><span style="height:44%"></span><span style="height:76%"></span><span style="height:60%"></span></div></div>`;
      case "ecommerce":
        return `<div class="pd-mock" aria-hidden="true"><div class="pd-mock-bar"><i></i><i></i><i></i></div><div class="pd-mock-grid3"><span style="height:78%"></span><span style="height:78%"></span><span style="height:78%"></span></div></div>`;
      case "ai":
        return `<div class="pd-mock" aria-hidden="true"><div class="pd-mock-bar"><i></i><i></i><i></i></div><div class="pd-mock-chat"><div class="u">Ask concept...</div><div class="a">Structured explanation ready</div></div></div>`;
      default:
        return `<div class="pd-mock" aria-hidden="true"><div class="pd-mock-bar"><i></i><i></i><i></i></div><div class="pd-mock-arch"><span>Client</span><span class="hi">API</span><span>DB</span><span>Auth</span><span class="hi">Scale</span><span>Cloud</span></div></div>`;
    }
  }

  /* ---- 5A. Showcase.dev Inspired Project Stage (#projects ONLY) ---- */
  const roadmapPane = document.getElementById("detail-panel-roadmap");
  const skillsPane = document.getElementById("detail-panel-skills");
  const projectsPane = document.getElementById("detail-panel-projects");

  const SD_ACCENTS = [
    { rim: "#22d3ee", glow: "rgba(34,211,238,0.28)" },
    { rim: "#34d399", glow: "rgba(52,211,153,0.28)" },
    { rim: "#a855f7", glow: "rgba(168,85,247,0.28)" },
    { rim: "#60a5fa", glow: "rgba(96,165,250,0.26)" },
    { rim: "#f472b6", glow: "rgba(244,114,182,0.26)" },
    { rim: "#facc15", glow: "rgba(250,204,21,0.24)" }
  ];

  function buildShowcaseVisual(p) {
    switch (p.mockup) {
      case "portfolio":
        return `<div class="sd-art sd-art--portfolio"><span>GITHUB PAGES · 3D</span><strong>PORTFOLIO</strong><small>Three.js · GSAP · HTML/CSS/JS</small></div>`;
      case "typing":
        return `<div class="sd-art sd-art--typing"><div class="sd-t-stats"><span>WPM</span><span>ACC</span><span>TIMER</span></div><p><span>turn logic</span><i></i> into speed &amp; precision.</p></div>`;
      case "dashboard":
        return `<div class="sd-art sd-art--bars"><span style="height:40%"></span><span style="height:74%"></span><span style="height:56%"></span><span style="height:90%"></span><span style="height:64%"></span></div>`;
      case "ecommerce":
        return `<div class="sd-art sd-art--flow"><span>Auth</span><i>→</i><span>Cart</span><i>→</i><span>Orders</span></div>`;
      case "ai":
        return `<div class="sd-art sd-art--ai"><div><b>Q</b> Explain sliding window</div><div class="is-a"><b>AI</b> Step-by-step pattern breakdown</div></div>`;
      default:
        return `<div class="sd-art sd-art--flow"><span>UI</span><i>→</i><span>API</span><i>→</i><span>Cloud</span></div>`;
    }
  }

  let activeProjYear = "all";
  function renderProjectsGrid() {
    if (!projectsPane) return;
    const list =
      activeProjYear === "all"
        ? data.projects
        : data.projects.filter((p) => String(p.year) === activeProjYear);

    // Put the first completed project (Typing Speed App) first as the Featured Showcase
    const ordered = [...list].sort((a, b) => {
      const rank = (x) => (x.status === "completed" ? 0 : x.status === "in-progress" ? 1 : 2);
      return rank(a) - rank(b);
    });

    const featured = ordered[0];
    const rest = ordered.slice(1);

    const featAccent = SD_ACCENTS[featured.status === "completed" ? 1 : 0];
    const featIsPortfolio = featured.id === "personal-portfolio";
    const featStatus = featured.status === "in-progress" ? "In Development" : featured.statusLabel;

    const featuredHTML = `
      <div class="sd-frame">
        <svg class="sd-constellation" viewBox="0 0 1200 420" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <g stroke="rgba(34,211,238,0.22)" stroke-width="1">
            <line x1="60" y1="70" x2="210" y2="140"/><line x1="210" y1="140" x2="340" y2="60"/>
            <line x1="210" y1="140" x2="180" y2="290"/><line x1="890" y1="80" x2="1040" y2="160"/>
            <line x1="1040" y1="160" x2="1140" y2="90"/><line x1="1040" y1="160" x2="960" y2="330"/>
            <line x1="780" y1="310" x2="960" y2="330"/>
          </g>
          <g fill="rgba(103,232,249,0.75)">
            <circle cx="60" cy="70" r="3"/><circle cx="210" cy="140" r="4"/><circle cx="340" cy="60" r="2.5"/>
            <circle cx="180" cy="290" r="3"/><circle cx="890" cy="80" r="2.5"/><circle cx="1040" cy="160" r="4" fill="#c084fc"/>
            <circle cx="1140" cy="90" r="3"/><circle cx="960" cy="330" r="3.5" fill="#c084fc"/><circle cx="780" cy="310" r="2.5"/>
          </g>
        </svg>

        <div class="sd-featured-grid">
          <div class="sd-ide" aria-hidden="true">
            <div class="sd-ide-bar"><i></i><i></i><i></i><span>${featured.id}.js</span></div>
            <pre class="sd-ide-code"><code><span class="k">const</span> project = {
  <span class="p">name</span>: <span class="s">"${featured.title}"</span>,
  <span class="p">year</span>: <span class="s">"${featured.yearLabel}"</span>,
  <span class="p">status</span>: <span class="s">"${featStatus}"</span>,
  <span class="p">stack</span>: [${featured.targetStack.map((s) => `<span class="s">"${s}"</span>`).join(", ")}],
  <span class="p">live</span>: ${Boolean(featured.liveUrl || featIsPortfolio)}
};</code></pre>
          </div>

          <article class="sd-hero-card" style="--sd-rim:${featAccent.rim};--sd-glow:${featAccent.glow}">
            <div class="sd-hero-art">${buildShowcaseVisual(featured)}</div>
            <div class="sd-hero-body">
              <div class="sd-meta">
                <span class="ed-num">01</span>
                <span class="pd-year-tag">${featured.yearLabel}</span>
                <span class="pd-badge ${pdBadgeClass(featured.status)}">${featStatus}</span>
              </div>
              <h3 class="sd-hero-title">${featured.title}</h3>
              <p class="sd-hero-desc">${featured.longDesc}</p>
              <div class="pd-chips">
                ${featured.targetStack.map((s) => `<span class="pd-chip is-active">${s}</span>`).join("")}
              </div>
              <div class="ed-actions" style="margin-top:8px">
                ${
                  featured.liveUrl
                    ? `<a href="${featured.liveUrl}" target="_blank" rel="noopener noreferrer" class="pd-btn pd-btn--primary pd-btn--sm">Open Live App ↗</a>`
                    : featIsPortfolio
                    ? `<a href="https://dasaripradeep000.github.io/Pradeep_Dasari_portfolio/" target="_blank" rel="noopener noreferrer" class="pd-btn pd-btn--primary pd-btn--sm">Live Site ↗</a>
                       <a href="https://github.com/Dasaripradeep000/Pradeep_Dasari_portfolio" target="_blank" rel="noopener noreferrer" class="pd-btn pd-btn--ghost pd-btn--sm">GitHub ↗</a>`
                    : ""
                }
                <button type="button" class="ed-case-link" data-detail-proj="${featured.id}">
                  <span>View Case Study</span><span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>`;

    const restHTML = rest.length
      ? `<div class="sd-deck">
          ${rest
            .map((p, i) => {
              const acc = SD_ACCENTS[(i + 2) % SD_ACCENTS.length];
              const isPort = p.id === "personal-portfolio";
              const stLabel = p.status === "in-progress" ? "In Development" : p.statusLabel;
              const num = String(i + 2).padStart(2, "0");
              return `
                <article class="sd-tile" style="--sd-rim:${acc.rim};--sd-glow:${acc.glow}">
                  <div class="sd-tile-head">
                    <span class="sd-tile-code">${num} · ${p.yearLabel.toUpperCase()}</span>
                    <span class="pd-badge ${pdBadgeClass(p.status)}">${stLabel}</span>
                  </div>
                  <div class="sd-tile-art">${buildShowcaseVisual(p)}</div>
                  <h3 class="sd-tile-title">${p.title}</h3>
                  <p class="sd-tile-desc">${p.shortDesc}</p>
                  <div class="pd-chips">${p.targetStack.slice(0, 3).map((s) => `<span class="pd-chip">${s}</span>`).join("")}</div>
                  <div class="sd-tile-foot">
                    ${
                      isPort
                        ? `<a href="https://github.com/Dasaripradeep000/Pradeep_Dasari_portfolio" target="_blank" rel="noopener noreferrer" class="sd-mini-link">GitHub ↗</a>`
                        : p.liveUrl
                        ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="sd-mini-link">Open App ↗</a>`
                        : `<span class="sd-mini-muted">Planned</span>`
                    }
                    <button type="button" class="ed-case-link" data-detail-proj="${p.id}">
                      <span>Case Study</span><span aria-hidden="true">→</span>
                    </button>
                  </div>
                </article>`;
            })
            .join("")}
        </div>`
      : "";

    projectsPane.innerHTML = featuredHTML + restHTML;
    projectsPane.querySelectorAll("[data-detail-proj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const proj = data.projects.find((pr) => pr.id === btn.dataset.detailProj);
        if (proj) openModal(proj);
      });
    });
  }

  document.querySelectorAll("#project-filters .pd-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeProjYear = btn.dataset.year;
      document.querySelectorAll("#project-filters .pd-filter").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProjectsGrid();
    });
  });

  /* ---- 5B. Interactive Four-Year Learning Roadmap Timeline ---- */
  const roadmapTitles = {
    1: "Foundations",
    2: "Development & Engineering",
    3: "Advanced Engineering & Specialization",
    4: "Industry Readiness & Major Projects"
  };
  let selectedRoadmapYear = 1;

  function renderRoadmapTimeline() {
    if (!roadmapPane) return;
    const activeYear = data.roadmap.find((r) => r.year === selectedRoadmapYear) || data.roadmap[0];

    roadmapPane.innerHTML = `
      <div class="pd-timeline-track" role="tablist" aria-label="Academic year timeline">
        ${data.roadmap
          .map(
            (r) => `
              <button
                type="button"
                role="tab"
                aria-selected="${r.year === selectedRoadmapYear}"
                class="pd-year-node ${r.year === selectedRoadmapYear ? "is-active" : ""} ${r.status === "current" ? "is-current" : ""}"
                data-rm-year="${r.year}"
              >
                <div class="pd-year-top">
                  <span class="pd-year-code">${r.code}</span>
                  <i class="pd-dot ${r.status === "current" ? "is-active" : "is-plan"}"></i>
                </div>
                <div class="pd-year-node-title">${roadmapTitles[r.year] || r.title}</div>
                <div class="pd-year-status">${r.status === "current" ? "Current Stage" : r.statusLabel}</div>
              </button>`
          )
          .join("")}
      </div>

      <article class="pd-timeline-detail">
        <div>
          <span class="pd-badge ${pdBadgeClass(activeYear.status)}">${activeYear.code} · ${activeYear.status === "current" ? "Active Year" : activeYear.statusLabel}</span>
          <h3>${roadmapTitles[activeYear.year] || activeYear.title}</h3>
          <p>${activeYear.summary}</p>
        </div>
        <ul class="pd-goal-list">
          ${activeYear.goals
            .map((g) => `<li class="${g.status === "current" ? "is-current" : ""}"><i></i><span>${g.label}</span></li>`)
            .join("")}
        </ul>
      </article>
    `;

    roadmapPane.querySelectorAll("[data-rm-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedRoadmapYear = Number(btn.dataset.rmYear);
        renderRoadmapTimeline();
      });
    });
  }

  /* ---- 5C. Technical Skills Dashboard (7 Clean Categories, Zero Fake %) ---- */
  const skillDashboard = [
    {
      title: "Programming Languages",
      icon: "code",
      items: [
        { name: "Java", status: "current" },
        { name: "JavaScript", status: "current" },
        { name: "Python", status: "planned" }
      ]
    },
    {
      title: "Frontend Development",
      icon: "layout",
      items: [
        { name: "HTML5", status: "current" },
        { name: "CSS3", status: "current" },
        { name: "JavaScript", status: "current" },
        { name: "React", status: "planned" }
      ]
    },
    {
      title: "Backend Development",
      icon: "server",
      items: [
        { name: "Node.js", status: "planned" },
        { name: "Express.js", status: "planned" },
        { name: "REST APIs", status: "planned" }
      ]
    },
    {
      title: "Databases",
      icon: "database",
      items: [
        { name: "SQL", status: "planned" },
        { name: "MongoDB", status: "planned" },
        { name: "Database Design", status: "planned" }
      ]
    },
    {
      title: "Computer Science Fundamentals",
      icon: "cpu",
      items: [
        { name: "DSA", status: "current" },
        { name: "DBMS", status: "planned" },
        { name: "Operating Systems", status: "planned" },
        { name: "Computer Networks", status: "planned" }
      ]
    },
    {
      title: "Development Tools",
      icon: "wrench",
      items: [
        { name: "Git", status: "current" },
        { name: "GitHub", status: "current" },
        { name: "VS Code", status: "current" }
      ]
    },
    {
      title: "Problem Solving",
      icon: "target",
      items: [
        { name: "Algorithmic Thinking", status: "current" },
        { name: "LeetCode Practice", status: "current" },
        { name: "System Design", status: "planned" }
      ]
    }
  ];

  let activeSkillFilter = "all";
  function renderSkillsGrid() {
    if (!skillsPane) return;
    const list = skillDashboard
      .map((cat) => {
        if (activeSkillFilter === "all") return cat;
        const items = cat.items.filter((i) => i.status === activeSkillFilter);
        return items.length ? { ...cat, items } : null;
      })
      .filter(Boolean);

    skillsPane.innerHTML = list
      .map(
        (cat) => `
          <article class="pd-skill-card">
            <div class="pd-skill-head">
              <h3 class="pd-skill-title">${cat.title}</h3>
              <span class="pd-skill-icon" aria-hidden="true">${pdIcons[cat.icon] || pdIcons.code}</span>
            </div>
            <div class="pd-skill-rows">
              ${cat.items
                .map(
                  (i) => `
                    <div class="pd-skill-row">
                      <span class="pd-skill-name">${i.name}</span>
                      <span class="pd-skill-state ${i.status === "current" ? "is-current" : i.status === "completed" ? "is-done" : ""}">
                        ${i.status === "current" ? "Active Learning" : i.status === "completed" ? "Completed / Practiced" : "Planned"}
                      </span>
                    </div>`
                )
                .join("")}
            </div>
          </article>`
      )
      .join("");
  }

  document.querySelectorAll("#skill-filters .pd-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSkillFilter = btn.dataset.filter;
      document.querySelectorAll("#skill-filters .pd-filter").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderSkillsGrid();
    });
  });

  renderProjectsGrid();
  renderRoadmapTimeline();
  renderSkillsGrid();

  /* ---- 5D. Coding Profiles Showcase (No Fabricated Stats) ---- */
  const profilesEl = document.getElementById("profiles-grid");
  if (profilesEl) {
    const pattern = [0,1,0,2,1,0,0,1,2,3,1,0,1,0, 1,2,0,1,0,2,1,0,1,2,0,1,2,1, 0,0,1,2,1,0,1,2,3,1,0,0,1,2];
    const gridCells = pattern.map((l) => `<i class="${l ? "l" + l : ""}"></i>`).join("");

    profilesEl.innerHTML = `
      <article class="pd-profile-panel">
        <div class="pd-profile-top">
          <div>
            <h3 class="pd-profile-name">GitHub</h3>
            <span class="pd-profile-handle">${data.profile.profiles.github.handle}</span>
          </div>
          <span class="pd-profile-icon" aria-hidden="true">${pdIcons.github}</span>
        </div>
        <div class="pd-profile-visual" aria-hidden="true">
          <p class="pd-contrib-note">Illustrative visual · See live activity on GitHub</p>
          <div class="pd-contrib-grid">${gridCells}</div>
        </div>
        <p class="pd-profile-desc">${data.profile.profiles.github.description}</p>
        <div class="pd-profile-actions">
          <a href="${data.profile.profiles.github.url}" target="_blank" rel="noopener noreferrer" class="pd-btn pd-btn--primary pd-btn--sm">Open GitHub ↗</a>
          <a href="https://github.com/Dasaripradeep000/Pradeep_Dasari_portfolio" target="_blank" rel="noopener noreferrer" class="pd-btn pd-btn--ghost pd-btn--sm">Portfolio Repo ↗</a>
          <button type="button" class="pd-btn pd-btn--ghost pd-btn--sm copy-btn" data-copy="${data.profile.profiles.github.url}" data-label="GitHub">Copy Link</button>
        </div>
      </article>

      <article class="pd-profile-panel">
        <div class="pd-profile-top">
          <div>
            <h3 class="pd-profile-name">LinkedIn</h3>
            <span class="pd-profile-handle">${data.profile.profiles.linkedin.handle}</span>
          </div>
          <span class="pd-profile-icon" aria-hidden="true">${pdIcons.linkedin}</span>
        </div>
        <div class="pd-profile-visual" aria-hidden="true">
          <p class="pd-contrib-note">Professional network</p>
          <div class="pd-chips">
            <span class="pd-chip is-active">Connect</span>
            <span class="pd-chip is-active">Learning Journey</span>
            <span class="pd-chip">Updates</span>
          </div>
        </div>
        <p class="pd-profile-desc">${data.profile.profiles.linkedin.description}</p>
        <div class="pd-profile-actions">
          <a href="${data.profile.profiles.linkedin.url}" target="_blank" rel="noopener noreferrer" aria-label="Open LinkedIn profile (opens in new tab)" class="pd-btn pd-btn--primary pd-btn--sm">Open LinkedIn ↗</a>
          <button type="button" class="pd-btn pd-btn--ghost pd-btn--sm copy-btn" data-copy="${data.profile.profiles.linkedin.url}" data-label="LinkedIn">Copy Link</button>
        </div>
      </article>

      <article class="pd-profile-panel">
        <div class="pd-profile-top">
          <div>
            <h3 class="pd-profile-name">LeetCode</h3>
            <span class="pd-profile-handle">${data.profile.profiles.leetcode.handle}</span>
          </div>
          <span class="pd-profile-icon" aria-hidden="true">${pdIcons.leetcode}</span>
        </div>
        <div class="pd-profile-visual" aria-hidden="true">
          <p class="pd-contrib-note">Focus areas · Practice log</p>
          <div class="pd-chips">
            <span class="pd-chip is-active">Data Structures</span>
            <span class="pd-chip is-active">Algorithms</span>
            <span class="pd-chip is-active">Java</span>
            <span class="pd-chip">Consistency</span>
          </div>
        </div>
        <p class="pd-profile-desc">${data.profile.profiles.leetcode.description}</p>
        <div class="pd-profile-actions">
          <a href="${data.profile.profiles.leetcode.url}" target="_blank" rel="noopener noreferrer" class="pd-btn pd-btn--primary pd-btn--sm">Open LeetCode ↗</a>
          <button type="button" class="pd-btn pd-btn--ghost pd-btn--sm copy-btn" data-copy="${data.profile.profiles.leetcode.url}" data-label="LeetCode">Copy Link</button>
        </div>
      </article>
    `;

    profilesEl.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigator.clipboard
          ?.writeText(btn.dataset.copy)
          .then(() => showToast(`Copied ${btn.dataset.label} URL`))
          .catch(() => showToast(btn.dataset.copy));
      });
    });
  }

  /* ---- Subtle Scroll Reveal for Below-3D Sections ---- */
  const pdReveals = document.querySelectorAll(".pd-reveal");
  if ("IntersectionObserver" in window && pdReveals.length) {
    const revIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            revIO.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    pdReveals.forEach((el) => revIO.observe(el));
  } else {
    pdReveals.forEach((el) => el.classList.add("is-in"));
  }

  const footerYear = document.getElementById("footer-year");
  if (footerYear) footerYear.textContent = data.profile.lastUpdated;

  /* ========================================================================
     6. MODAL, TOAST & MOBILE MENU
     ======================================================================== */
  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-content");
  const modalClose = document.getElementById("modal-close");

  function openModal(proj) {
    if (!modal || !modalContent) return;
    const isPort = proj.id === "personal-portfolio";
    modalContent.innerHTML = `
      <div class="sd-modal-preview">${buildShowcaseVisual(proj)}</div>
      <div class="sd-meta" style="margin-top:18px">
        <span class="pd-year-tag">${proj.yearLabel}</span>
        <span class="pd-badge ${pdBadgeClass(proj.status)}">${proj.status === "in-progress" ? "In Development" : proj.statusLabel}</span>
      </div>
      <h3 class="modal-title" id="modal-title">${proj.title}</h3>
      <p style="color:#b4bccb;margin-bottom:20px;line-height:1.65">${proj.longDesc}</p>
      <div class="ed-actions" style="margin-bottom:24px">
        ${
          proj.liveUrl
            ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="pd-btn pd-btn--primary pd-btn--sm">Open Live App ↗</a>`
            : isPort
            ? `<a href="https://dasaripradeep000.github.io/Pradeep_Dasari_portfolio/" target="_blank" rel="noopener noreferrer" class="pd-btn pd-btn--primary pd-btn--sm">Live Site ↗</a>
               <a href="https://github.com/Dasaripradeep000/Pradeep_Dasari_portfolio" target="_blank" rel="noopener noreferrer" class="pd-btn pd-btn--ghost pd-btn--sm">GitHub Repo ↗</a>`
            : ""
        }
      </div>
      <p class="mono-kicker">KEY LEARNING GOALS &amp; FEATURES</p>
      <ul class="detail-list" style="margin:8px 0 22px">${proj.learningGoals.map((g) => `<li>${g}</li>`).join("")}</ul>
      <p class="mono-kicker">TECHNOLOGIES</p>
      <div class="gp-chips" style="margin-top:8px">${proj.targetStack.map((s) => `<span class="gp-chip is-live">${s}</span>`).join("")}</div>
    `;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => e.target === modal && closeModal());
  document.addEventListener("keydown", (e) => e.key === "Escape" && modal && !modal.hidden && closeModal());

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toastEl.hidden = true), 2200);
  }

  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  menuToggle?.addEventListener("click", () => {
    const exp = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!exp));
    if (mobileNav) mobileNav.hidden = exp;
  });
  mobileNav?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menuToggle?.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    })
  );

  // Top nav active-section highlight
  const hudNavLinks = document.querySelectorAll(".hud-nav a");
  if ("IntersectionObserver" in window && hudNavLinks.length) {
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            const targetHref = id === "connect" ? "#profiles" : `#${id}`;
            hudNavLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === targetHref));
          }
        }),
      { rootMargin: "-30% 0px -55% 0px" }
    );
    ["hero", "experience", "projects", "roadmap", "skills", "profiles", "connect"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }
})();
