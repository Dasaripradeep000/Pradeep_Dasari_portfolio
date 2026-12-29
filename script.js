(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  /* ========================================================================
     0. BUILD 8 TRUE 3D GLASS PANELS FROM EXISTING PORTFOLIO DATA
     Every panel carries Pradeep's real content (About, Education, Roadmap,
     Skills, Proposed Projects, Contact) — zero invented achievements.
     ======================================================================== */
  const PANEL_DEFS = [
    {
      id: "about",
      code: "01",
      label: "ABOUT",
      badge: "IDENTITY · YEAR 01",
      title: "Pradeep Dasari",
      edge: "#67e8f9",
      tint: "rgba(12, 24, 38, 0.36)",
      glow: "rgba(103, 232, 249, 0.24)",
      colorA: 0x67e8f9,
      colorB: 0xa78bfa,
      body: data.profile.bio[0],
      html: `
        <div class="gp-grid">
          <div class="gp-mini-card"><strong>Location</strong><span>${data.profile.location}</span></div>
          <div class="gp-mini-card"><strong>Current Stage</strong><span>${data.profile.currentStageLabel}</span></div>
          <div class="gp-mini-card"><strong>Mission</strong><span>${data.profile.tagline}</span></div>
          <div class="gp-mini-card"><strong>Pillars</strong><span>01 Learn · 02 Build · 03 Experiment · 04 Grow</span></div>
        </div>`,
      meta: "B.TECH STUDENT · ASPIRING SOFTWARE ENGINEER"
    },
    {
      id: "education",
      code: "02",
      label: "EDUCATION",
      badge: "DUAL DEGREE TRACK",
      title: "Academic Foundations",
      edge: "#38bdf8",
      tint: "rgba(10, 22, 42, 0.38)",
      glow: "rgba(56, 189, 248, 0.24)",
      colorA: 0x38bdf8,
      colorB: 0x6366f1,
      body: "Building computer science, programming, and mathematical depth simultaneously across two rigorous programs.",
      html: `
        <div class="gp-grid">
          ${data.profile.education
            .map(
              (edu) => `
                <div class="gp-mini-card">
                  <strong>${edu.institution}</strong>
                  <span>${edu.degree} · ${edu.badge}</span>
                </div>`
            )
            .join("")}
        </div>`,
      meta: "SCALER SCHOOL OF TECHNOLOGY × IIT MADRAS BS"
    },
    {
      id: "roadmap",
      code: "03",
      label: "ROADMAP",
      badge: "FOUR-YEAR TRAJECTORY",
      title: "Learning Roadmap",
      edge: "#a78bfa",
      tint: "rgba(26, 16, 44, 0.38)",
      glow: "rgba(167, 139, 250, 0.26)",
      colorA: 0xa78bfa,
      colorB: 0xf472b6,
      body: "Structured milestones across all four years — honestly distinguishing Year 1 active foundations from future goals.",
      html: `
        <div class="gp-grid">
          ${data.roadmap
            .map(
              (r) => `
                <div class="gp-mini-card">
                  <strong>${r.code} · ${r.title}</strong>
                  <span>${r.statusLabel}</span>
                </div>`
            )
            .join("")}
        </div>`,
      meta: "YEAR 01 ACTIVE · YEARS 02–04 PLANNED"
    },
    {
      id: "skills",
      code: "04",
      label: "SKILLS",
      badge: "LEARNING ROADMAP MATRIX",
      title: "Skills I Aim to Develop",
      edge: "#34d399",
      tint: "rgba(10, 30, 28, 0.38)",
      glow: "rgba(52, 211, 153, 0.22)",
      colorA: 0x34d399,
      colorB: 0x67e8f9,
      body: "Highlighted chips show what I am actively practicing today; others are target skills planned for upcoming semesters.",
      html: `
        <div class="gp-chips">
          ${Array.from(
            new Map(data.skillAreas.flatMap((a) => a.items).map((i) => [i.name, i])).values()
          )
            .slice(0, 14)
            .map((i) => `<span class="gp-chip ${i.status === "current" ? "is-live" : ""}">${i.name}</span>`)
            .join("")}
        </div>`,
      meta: "HIGHLIGHTED = CURRENTLY LEARNING"
    },
    {
      id: "proj-1",
      code: "05",
      label: "PORTFOLIO",
      badge: "YEAR 01 · IN PROGRESS",
      title: data.projects[0].title,
      edge: "#e2e8f0",
      tint: "rgba(22, 26, 36, 0.38)",
      glow: "rgba(226, 232, 240, 0.24)",
      colorA: 0xe2e8f0,
      colorB: 0x67e8f9,
      body: data.projects[0].shortDesc,
      html: `<div class="gp-chips">${data.projects[0].targetStack.map((s) => `<span class="gp-chip is-live">${s}</span>`).join("")}</div>`,
      projectId: data.projects[0].id,
      meta: "PROPOSED PROJECT BRIEF"
    },
    {
      id: "proj-2",
      code: "06",
      label: "TYPING APP",
      badge: "YEAR 01 · PLANNED",
      title: data.projects[1].title,
      edge: "#f472b6",
      tint: "rgba(38, 16, 34, 0.38)",
      glow: "rgba(244, 114, 182, 0.26)",
      colorA: 0xf472b6,
      colorB: 0xfb923c,
      body: data.projects[1].shortDesc,
      html: `<div class="gp-chips">${data.projects[1].targetStack.map((s) => `<span class="gp-chip">${s}</span>`).join("")}</div>`,
      projectId: data.projects[1].id,
      meta: "FRONTEND MILESTONE"
    },
    {
      id: "proj-3",
      code: "07",
      label: "FULL-STACK",
      badge: "YEAR 02–04 · ROADMAP",
      title: "Systems & AI Builds",
      edge: "#facc15",
      tint: "rgba(34, 28, 12, 0.38)",
      glow: "rgba(250, 204, 21, 0.22)",
      colorA: 0xfacc15,
      colorB: 0xf472b6,
      body: "Planned full-stack, AI, and scalable system engineering projects growing in complexity across Years 2, 3, and 4.",
      html: `
        <div class="gp-grid">
          ${data.projects
            .slice(2)
            .map(
              (p) => `
                <div class="gp-mini-card">
                  <strong>${p.title}</strong>
                  <span>${p.yearLabel} · ${p.statusLabel}</span>
                </div>`
            )
            .join("")}
        </div>`,
      projectId: data.projects[2].id,
      meta: "STUDENT MGMT · E-COMMERCE · AI · CAPSTONE"
    },
    {
      id: "contact",
      code: "08",
      label: "CONNECT",
      badge: "LIVE PROFILES",
      title: "Follow the Journey",
      edge: "#67e8f9",
      tint: "rgba(12, 24, 34, 0.42)",
      glow: "rgba(103, 232, 249, 0.28)",
      colorA: 0x67e8f9,
      colorB: 0x34d399,
      body: "Every commit, practice repository, and solved DSA problem updates my real coding profiles as I evolve.",
      html: `
        <div class="gp-grid">
          <a class="gp-mini-card" href="${data.profile.profiles.github.url}" target="_blank" rel="noopener noreferrer">
            <strong>GitHub ↗</strong>
            <span>${data.profile.profiles.github.handle}</span>
          </a>
          <a class="gp-mini-card" href="${data.profile.profiles.leetcode.url}" target="_blank" rel="noopener noreferrer">
            <strong>LeetCode ↗</strong>
            <span>${data.profile.profiles.leetcode.handle}</span>
          </a>
        </div>`,
      meta: "GITHUB & LEETCODE ACTIVE"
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
            ${
              p.projectId
                ? `<button type="button" class="gp-btn" data-open-proj="${p.projectId}">View Brief ↗</button>`
                : ""
            }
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

  function applyPanelTransforms(progress) {
    threeState.progress = progress;
    const scaled = progress * (totalPanels - 1);
    const activeIdx = Math.round(scaled);

    if (counterEl) {
      counterEl.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(totalPanels).padStart(2, "0")}`;
    }
    if (barFillEl) {
      barFillEl.style.width = `${(progress * 100).toFixed(1)}%`;
    }

    railBtns.forEach((btn, idx) => btn.classList.toggle("is-active", idx === activeIdx));

    // Sync Three.js orbital ring colours with active glass panel
    const activeDef = PANEL_DEFS[activeIdx];
    if (activeDef && window.THREE) {
      threeState.targetColorA = new THREE.Color(activeDef.colorA);
      threeState.targetColorB = new THREE.Color(activeDef.colorB);
    }

    // Continuous physical 3D rotation, Z-depth, dynamic reflection sweep & depth blur per panel
    const isMobile = window.innerWidth < 760;
    const spreadX = isMobile ? 110 : 340;
    const zBack = isMobile ? 360 : 520;
    const zFront = isMobile ? 290 : 440;
    const maxRotY = isMobile ? 22 : 40;

    panels.forEach((panel, i) => {
      // offset: 0 = dead-center focused, negative = already rotated past camera, positive = emerging from deep behind
      const offset = i - scaled;
      const abs = Math.abs(offset);

      const isFocused = abs < 0.45;
      panel.classList.toggle("is-focused", isFocused);

      if (abs > 2.3) {
        panel.style.opacity = "0";
        panel.style.visibility = "hidden";
        return;
      }
      panel.style.visibility = "visible";

      // Dynamic reflection sweeps across glass surface as panel rotates in 3D
      const sheenX = -26 + Math.max(-1.6, Math.min(1.6, -offset)) * 34;
      const depthBlur = abs < 0.35 ? 0 : Math.min(5.5, (abs - 0.35) * 3.4);
      panel.style.setProperty("--sheen-x", `${sheenX.toFixed(1)}%`);
      panel.style.setProperty("--depth-blur", `${depthBlur.toFixed(2)}px`);

      // Dramatic alternating emergence angles in true 3D space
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
        // Emerging from deep inside the particle column toward viewer
        tx = Math.sin(offset * 0.9) * spreadX * side;
        ty = -offset * (isMobile ? 18 : 28);
        tz = -offset * zBack;
        rotY = offset * maxRotY * side;
        rotX = offset * (isMobile ? 6 : 9);
        rotZ = offset * (isMobile ? 1.5 : 2.6) * side;
        scale = Math.max(0.58, 1 - offset * 0.2);
        opacity = Math.max(0, 1 - Math.pow(offset / 2.15, 1.55));
      } else {
        // Rotating smoothly past the viewer and exiting out of frame
        const past = Math.abs(offset);
        tx = -Math.sin(past * 0.9) * spreadX * side;
        ty = past * (isMobile ? 24 : 36);
        tz = past * zFront;
        rotY = -past * (maxRotY + 4) * side;
        rotX = -past * (isMobile ? 5 : 8);
        rotZ = -past * (isMobile ? 1.4 : 2.4) * side;
        scale = 1 + past * 0.12;
        opacity = Math.max(0, 1 - Math.pow(past / 1.15, 1.4));
      }

      panel.style.opacity = opacity.toFixed(3);
      panel.style.zIndex = String(Math.round(30 - abs * 10));
      panel.style.transform = `translate(-50%, -50%) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    });
  }

  // Initial pose before ScrollTrigger mounts
  applyPanelTransforms(0);

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    scrollTriggerInstance = ScrollTrigger.create({
      trigger: "#experience",
      start: "top top",
      end: `+=${(totalPanels - 1) * 78}%`,
      pin: true,
      scrub: 0.9,
      anticipatePin: 1,
      onUpdate: (self) => applyPanelTransforms(self.progress)
    });
  } else {
    // Graceful scroll fallback if CDN blocked
    window.addEventListener(
      "scroll",
      () => {
        const sec = document.getElementById("experience");
        if (!sec) return;
        const p = Math.max(0, Math.min(1, (window.scrollY - sec.offsetTop) / Math.max(1, sec.offsetHeight)));
        applyPanelTransforms(p);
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

  window.addEventListener("resize", () => applyPanelTransforms(threeState.progress));

  /* ========================================================================
     5. IMMEDIATELY VISIBLE PROJECTS, ROADMAP & SKILLS SECTIONS
     ======================================================================== */
  const roadmapPane = document.getElementById("detail-panel-roadmap");
  const skillsPane = document.getElementById("detail-panel-skills");
  const projectsPane = document.getElementById("detail-panel-projects");

  function statusClass(status) {
    if (status === "completed") return "is-done";
    if (status === "current" || status === "in-progress") return "is-live";
    return "";
  }

  let activeProjYear = "all";
  function renderProjectsGrid() {
    if (!projectsPane) return;
    const list =
      activeProjYear === "all"
        ? data.projects
        : data.projects.filter((p) => String(p.year) === activeProjYear);

    projectsPane.innerHTML = `<div class="detail-grid detail-grid--3">${list
      .map(
        (p) => `
          <article class="detail-card ${p.status === "in-progress" ? "is-current-card" : ""}">
            <span class="status-pill-inline ${statusClass(p.status)}">${p.yearLabel} · ${p.statusLabel}</span>
            <h3>${p.title}</h3>
            <p>${p.shortDesc}</p>
            <div class="gp-chips" style="margin-bottom:14px">${p.targetStack.map((s) => `<span class="gp-chip">${s}</span>`).join("")}</div>
            <button type="button" class="pill-btn" data-detail-proj="${p.id}">View Brief ↗</button>
          </article>`
      )
      .join("")}</div>`;

    projectsPane.querySelectorAll("[data-detail-proj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const proj = data.projects.find((pr) => pr.id === btn.dataset.detailProj);
        if (proj) openModal(proj);
      });
    });
  }

  document.querySelectorAll("#project-filters .d-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeProjYear = btn.dataset.year;
      document.querySelectorAll("#project-filters .d-tab").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProjectsGrid();
    });
  });

  if (roadmapPane) {
    roadmapPane.innerHTML = `<div class="detail-grid">${data.roadmap
      .map(
        (r) => `
          <article class="detail-card ${r.status === "current" ? "is-current-card" : ""}">
            <span class="status-pill-inline ${statusClass(r.status)}">${r.code} · ${r.statusLabel}</span>
            <h3>${r.title}</h3>
            <p>${r.summary}</p>
            <ul class="detail-list">${r.goals
              .map(
                (g) =>
                  `<li><span style="color:${g.status === "completed" ? "#34d399" : g.status === "current" ? "#67e8f9" : "inherit"}">${g.label}</span></li>`
              )
              .join("")}</ul>
          </article>`
      )
      .join("")}</div>`;
  }

  let activeSkillFilter = "all";
  function renderSkillsGrid() {
    if (!skillsPane) return;
    const list = data.skillAreas
      .map((a) => {
        if (activeSkillFilter === "all") return a;
        const items = a.items.filter((i) => i.status === activeSkillFilter);
        return items.length ? { ...a, items } : null;
      })
      .filter(Boolean);

    skillsPane.innerHTML = `<div class="detail-grid detail-grid--3">${list
      .map(
        (a) => `
          <article class="detail-card">
            <h3>${a.area}</h3>
            <div class="gp-chips">
              ${a.items.map((i) => `<span class="gp-chip ${i.status === "current" ? "is-live" : ""}">${i.name}</span>`).join("")}
            </div>
          </article>`
      )
      .join("")}</div>`;
  }

  document.querySelectorAll("#skill-filters .d-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSkillFilter = btn.dataset.filter;
      document.querySelectorAll("#skill-filters .d-tab").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderSkillsGrid();
    });
  });

  renderProjectsGrid();
  renderSkillsGrid();

  // Coding Profiles
  const profilesEl = document.getElementById("profiles-grid");
  if (profilesEl) {
    profilesEl.innerHTML = Object.values(data.profile.profiles)
      .map(
        (prof) => `
          <article class="detail-card">
            <h3>${prof.name}</h3>
            <span class="prof-handle">${prof.handle}</span>
            <p>${prof.description}</p>
            <div class="prof-actions">
              <a href="${prof.url}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn--white">Open ${prof.name} ↗</a>
              <button type="button" class="pill-btn copy-btn" data-copy="${prof.url}" data-label="${prof.name}">Copy Link</button>
            </div>
          </article>`
      )
      .join("");

    profilesEl.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigator.clipboard
          ?.writeText(btn.dataset.copy)
          .then(() => showToast(`Copied ${btn.dataset.label} URL`))
          .catch(() => showToast(btn.dataset.copy));
      });
    });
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
    modalContent.innerHTML = `
      <span class="gp-badge">${proj.yearLabel} · ${proj.statusLabel}</span>
      <h3 class="modal-title" id="modal-title">${proj.title}</h3>
      <p style="color:#bcc2d2;margin-bottom:20px">${proj.longDesc}</p>
      <p class="mono-kicker">WHAT I AIM TO LEARN</p>
      <ul class="detail-list" style="margin-bottom:20px">${proj.learningGoals.map((g) => `<li>${g}</li>`).join("")}</ul>
      <p class="mono-kicker">PLANNED STACK</p>
      <div class="gp-chips">${proj.targetStack.map((s) => `<span class="gp-chip">${s}</span>`).join("")}</div>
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
            hudNavLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
          }
        }),
      { rootMargin: "-30% 0px -55% 0px" }
    );
    ["hero", "experience", "projects", "roadmap", "skills", "profiles"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }
})();
