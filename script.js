(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* =========================================================================
     1. YEAR, SCROLL PROGRESS HAIRLINE & AMBIENT CURSOR AURA
     ========================================================================= */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const progressBar = document.getElementById('scroll-progress-bar');
  const updateProgress = () => {
    if (!progressBar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const aura = document.getElementById('cursor-aura');
  if (aura && hasFinePointer && !prefersReducedMotion) {
    let ax = -999, ay = -999, tx = -999, ty = -999;
    window.addEventListener('pointermove', (e) => {
      tx = e.clientX - 220;
      ty = e.clientY - 220;
      aura.style.opacity = '1';
    }, { passive: true });
    const tickAura = () => {
      ax += (tx - ax) * 0.12;
      ay += (ty - ay) * 0.12;
      aura.style.transform = `translate3d(${ax}px, ${ay}px, 0)`;
      requestAnimationFrame(tickAura);
    };
    requestAnimationFrame(tickAura);
  }

  /* =========================================================================
     2. TOAST FEEDBACK HELPER
     ========================================================================= */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
  }

  /* =========================================================================
     2B. INTERACTIVE 3D HEADER MEDALLION (Real-Time Tilt + 360° Coin Spin)
     ========================================================================= */
  const brandMark = document.getElementById('brand-mark');
  const brandMedallion = document.getElementById('brand-medallion');
  if (brandMark && brandMedallion) {
    if (hasFinePointer && !prefersReducedMotion) {
      brandMark.addEventListener('pointermove', (e) => {
        const r = brandMedallion.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 70));
        const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 70));
        brandMedallion.style.transform = `rotateX(${(-dy * 22).toFixed(1)}deg) rotateY(${(dx * 22).toFixed(1)}deg)`;
      });
      brandMark.addEventListener('pointerleave', () => {
        brandMedallion.style.transform = '';
      });
    }
    brandMark.addEventListener('click', () => {
      if (prefersReducedMotion) return;
      brandMedallion.classList.remove('is-spinning');
      void brandMedallion.offsetWidth;
      brandMedallion.classList.add('is-spinning');
      setTimeout(() => brandMedallion.classList.remove('is-spinning'), 820);
    });
  }

  /* =========================================================================
     3. MOBILE NAVIGATION DRAWER & SCROLL-SPY
     ========================================================================= */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    };
    menuToggle.addEventListener('click', () => {
      const next = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(next));
      mobileMenu.hidden = !next;
    });
    mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  }

  const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
  const observedSections = ['story', 'systems', 'journey', 'vault', 'perspectives', 'voices', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const updateScrollSpy = () => {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;
    let activeId = '';
    if (atBottom) {
      activeId = 'contact';
    } else {
      const triggerY = window.scrollY + window.innerHeight * 0.34;
      for (const sec of observedSections) {
        if (sec.offsetTop <= triggerY) activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
    });
  };
  window.addEventListener('scroll', updateScrollSpy, { passive: true });
  updateScrollSpy();

  /* =========================================================================
     4. REAL-TIME INTERACTIVE 3D ORBITAL CREDIT-LATTICE ENGINE (Hero Canvas)
        - Geodesic Icosahedron Wireframe + Dual Orbital Rings + Live Data Pulses
        - Responds to cursor parallax, drag-to-orbit, and 4D scroll z-depth
     ========================================================================= */
  const canvas = document.getElementById('hero-3d-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0, dpr = 1;
    let running = true;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Build Icosahedron vertices & edges for Sovereign Fintech Lattice
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return { x: x / len, y: y / len, z: z / len };
    });

    const edges = [];
    for (let i = 0; i < rawVerts.length; i++) {
      for (let j = i + 1; j < rawVerts.length; j++) {
        const d = Math.hypot(
          rawVerts[i].x - rawVerts[j].x,
          rawVerts[i].y - rawVerts[j].y,
          rawVerts[i].z - rawVerts[j].z
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    // Subtle executive data-sparks gliding quietly along 3D edges
    const pulses = Array.from({ length: 10 }, (_, idx) => ({
      edge: edges[idx % edges.length],
      t: Math.random(),
      speed: 0.0042 + Math.random() * 0.0048,
      crimson: idx % 4 === 0
    }));

    // Distant ambient starfield — refined depth, subordinate to portrait
    const stars = Array.from({ length: 72 }, () => {
      const theta = Math.random() * Math.PI * 2;
      const u = Math.random() * 2 - 1;
      const r = 1.45 + Math.random() * 1.45;
      const s = Math.sqrt(1 - u * u);
      return {
        x: r * s * Math.cos(theta),
        y: r * s * Math.sin(theta),
        z: r * u,
        size: 0.75 + Math.random() * 1.15,
        phase: Math.random() * Math.PI * 2,
        gold: Math.random() > 0.35,
        crimson: Math.random() < 0.08
      };
    });

    // Orbital ring points
    const buildRing = (radius, count, tiltX, tiltZ) => {
      const pts = [];
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        let x = Math.cos(a) * radius;
        let y = Math.sin(a) * radius;
        let z = 0;
        // Tilt X
        const y1 = y * Math.cos(tiltX) - z * Math.sin(tiltX);
        const z1 = y * Math.sin(tiltX) + z * Math.cos(tiltX);
        // Tilt Z
        const x2 = x * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
        const y2 = x * Math.sin(tiltZ) + y1 * Math.cos(tiltZ);
        pts.push({ x: x2, y: y2, z: z1 });
      }
      return pts;
    };

    const ringA = buildRing(1.38, 64, 1.15, 0.35);
    const ringB = buildRing(1.64, 72, -0.92, -0.55);

    let rotX = 0.25, rotY = 0.4;
    let targetMX = 0, targetMY = 0;
    let dragActive = false, lastX = 0, lastY = 0;
    let velX = 0, velY = 0;

    canvas.addEventListener('pointerdown', (e) => {
      dragActive = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener('pointerup', () => { dragActive = false; });
    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetMX = nx * 0.45;
      targetMY = ny * 0.32;
      if (dragActive) {
        velY = (e.clientX - lastX) * 0.007;
        velX = (e.clientY - lastY) * 0.007;
        rotY += velY;
        rotX += velX;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    }, { passive: true });

    const heroEl = document.getElementById('hero');
    if (heroEl && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        running = entries[0].isIntersecting;
      }, { threshold: 0.02 }).observe(heroEl);
    }

    const project = (pt, rx, ry, scale, cx, cy) => {
      // Rotate Y
      const cosY = Math.cos(ry), sinY = Math.sin(ry);
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;
      // Rotate X
      const cosX = Math.cos(rx), sinX = Math.sin(rx);
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;

      const fov = 4.2;
      const depth = Math.max(0.25, fov / Math.max(0.65, fov - z2));
      return {
        x: cx + x1 * scale * depth,
        y: cy + y2 * scale * depth,
        z: z2,
        depth
      };
    };

    const drawRing = (ring, rx, ry, scale, cx, cy, strokeStyle, lineWidth = 1) => {
      ctx.beginPath();
      ring.forEach((p, idx) => {
        const pr = project(p, rx, ry, scale, cx, cy);
        if (idx === 0) ctx.moveTo(pr.x, pr.y);
        else ctx.lineTo(pr.x, pr.y);
      });
      ctx.closePath();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    let lastNow = 0;

    const renderFrame = (now = 0) => {
      const dt = lastNow ? Math.min(2.2, Math.max(0.4, (now - lastNow) / 16.667)) : 1;
      lastNow = now;

      if (running) {
        ctx.clearRect(0, 0, width, height);

        const scrollWarp = Math.min(1, window.scrollY / Math.max(500, window.innerHeight));
        // Composed executive breathing rhythm (~7.6s): calm baseline with a smooth, subtle lift at peak
        const rawWave = prefersReducedMotion ? 0.35 : (Math.sin(now * 0.00082) + 1) * 0.5;
        const peak = Math.pow(rawWave, 2.0);

        if (!prefersReducedMotion && !dragActive) {
          rotY += (0.0019 + peak * 0.0028) * dt + velY * 0.92;
          rotX += (0.0006 + peak * 0.0009) * dt + velX * 0.92;
          velX *= Math.pow(0.92, dt);
          velY *= Math.pow(0.92, dt);
        }

        const rx = rotX + targetMY + scrollWarp * 0.7;
        const ry = rotY + targetMX + scrollWarp * 1.15;
        const baseScale = Math.min(width, height) * (0.28 + scrollWarp * 0.14);
        const scale = baseScale * (1 + peak * 0.055);
        const cx = width > 900 ? width * 0.69 : width * 0.5;
        const cy = width > 900 ? height * 0.5 : height * 0.34;

        // Draw Distant Ambient Starfield (whisper-soft, never steals eyes from portrait)
        for (const s of stars) {
          const wave = prefersReducedMotion ? 0 : Math.sin(now * 0.0016 + s.phase) * 0.025;
          const boosted = {
            x: s.x * (1 + wave + peak * 0.03),
            y: s.y * (1 + wave + peak * 0.03),
            z: s.z * (1 + wave + peak * 0.03)
          };
          const p = project(boosted, rx * 0.55, ry * 0.55, scale, cx, cy);
          const twinkle = prefersReducedMotion ? 0.75 : 0.55 + 0.45 * ((Math.sin(now * 0.0024 + s.phase) + 1) * 0.5);
          const alpha = Math.max(0.06, Math.min(0.46, ((p.z + 2.5) / 4.5) * (0.42 + peak * 0.22) * twinkle));
          const rad = s.size * p.depth * (0.58 + peak * 0.16);

          if (s.crimson) {
            ctx.fillStyle = `rgba(218, 72, 95, ${alpha * 0.75})`;
          } else if (s.gold) {
            ctx.fillStyle = `rgba(232, 198, 128, ${alpha * 0.78})`;
          } else {
            ctx.fillStyle = `rgba(244, 239, 230, ${alpha * 0.48})`;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw Hairline Dual Orbital Credit Rails (quiet luxury framing)
        drawRing(ringA, rx, ry, scale, cx, cy, `rgba(226, 184, 107, ${(0.12 + peak * 0.11).toFixed(3)})`, 0.9 + peak * 0.2);
        drawRing(ringB, rx * 0.9, -ry * 0.85, scale, cx, cy, `rgba(184, 41, 61, ${(0.11 + peak * 0.09).toFixed(3)})`, 0.85 + peak * 0.2);

        // Project Lattice Nodes
        const projVerts = rawVerts.map((v) => project(v, rx, ry, scale, cx, cy));

        // Draw Delicate Connected Lattice Edges (subordinate depth framing)
        edges.forEach(([a, b]) => {
          const pa = projVerts[a];
          const pb = projVerts[b];
          const avgZ = (pa.z + pb.z) * 0.5;
          const alpha = Math.max(0.04, Math.min(0.24, (avgZ + 1.4) * (0.095 + peak * 0.055)));
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.strokeStyle = `rgba(226, 184, 107, ${alpha.toFixed(3)})`;
          ctx.lineWidth = (avgZ > 0 ? 0.9 : 0.58) + peak * 0.15;
          ctx.stroke();
        });

        // Draw Refined Micro-Sparks (graceful acceleration at peak without visual noise)
        pulses.forEach((pl) => {
          if (!prefersReducedMotion) {
            pl.t += pl.speed * (0.95 + peak * 0.95) * dt;
            if (pl.t > 1) {
              pl.t = 0;
              pl.edge = edges[Math.floor(Math.random() * edges.length)];
            }
          }
          const va = rawVerts[pl.edge[0]];
          const vb = rawVerts[pl.edge[1]];
          const headPt = {
            x: va.x + (vb.x - va.x) * pl.t,
            y: va.y + (vb.y - va.y) * pl.t,
            z: va.z + (vb.z - va.z) * pl.t
          };
          const tailT = Math.max(0, pl.t - (0.09 + peak * 0.05));
          const tailPt = {
            x: va.x + (vb.x - va.x) * tailT,
            y: va.y + (vb.y - va.y) * tailT,
            z: va.z + (vb.z - va.z) * tailT
          };
          const p = project(headPt, rx, ry, scale, cx, cy);
          const ptTail = project(tailPt, rx, ry, scale, cx, cy);

          // Whisper-thin spark trail along the edge
          const streak = ctx.createLinearGradient(ptTail.x, ptTail.y, p.x, p.y);
          if (pl.crimson) {
            streak.addColorStop(0, 'rgba(184, 41, 61, 0)');
            streak.addColorStop(1, `rgba(232, 98, 120, ${(0.36 + peak * 0.2).toFixed(2)})`);
          } else {
            streak.addColorStop(0, 'rgba(226, 184, 107, 0)');
            streak.addColorStop(1, `rgba(246, 224, 168, ${(0.42 + peak * 0.22).toFixed(2)})`);
          }
          ctx.beginPath();
          ctx.moveTo(ptTail.x, ptTail.y);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = streak;
          ctx.lineWidth = (1.0 + peak * 0.35) * p.depth;
          ctx.stroke();

          // Modest soft spark head
          const radius = (4.8 + peak * 1.8) * p.depth;
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
          if (pl.crimson) {
            glow.addColorStop(0, 'rgba(245, 130, 148, 0.72)');
            glow.addColorStop(1, 'rgba(184, 41, 61, 0)');
          } else {
            glow.addColorStop(0, 'rgba(255, 240, 198, 0.76)');
            glow.addColorStop(1, 'rgba(226, 184, 107, 0)');
          }
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        });

        // Draw Understated Lattice Pinpoints
        projVerts.forEach((p) => {
          const r = Math.max(1.4, (2.2 + peak * 0.55) * p.depth);
          if (p.z > 0) {
            const haloR = r * (2.2 + peak * 0.6);
            const vGlow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
            vGlow.addColorStop(0, `rgba(246, 217, 154, ${(0.28 + peak * 0.14).toFixed(2)})`);
            vGlow.addColorStop(1, 'rgba(226, 184, 107, 0)');
            ctx.fillStyle = vGlow;
            ctx.beginPath();
            ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = p.z > 0 ? 'rgba(246, 217, 154, 0.65)' : 'rgba(226, 184, 107, 0.24)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      if (!prefersReducedMotion) requestAnimationFrame(renderFrame);
    };
    requestAnimationFrame(renderFrame);
  }

  /* =========================================================================
     5. UNIVERSAL 3D TILT & HOLOGRAPHIC SHEEN ENGINE ([data-tilt])
     ========================================================================= */
  if (hasFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      const maxTilt = parseFloat(el.dataset.tiltMax || '10');
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * maxTilt * 2;
        const ry = (px - 0.5) * maxTilt * 2;
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* =========================================================================
     6. INTERACTIVE 4D LENDING ARCHITECTURE LAB (#systems)
     ========================================================================= */
  const SYSTEMS = {
    firstmoney: {
      org: 'IDFC FIRST BANK · NATIVE D2C CREDIT ENGINE',
      year: '2024 – PRESENT',
      title: 'FIRSTmoney — Native D2C Digital Lending',
      summary: 'End-to-end digital and native personal loan journey owned from product vision through full P&L—accelerating new-to-bank acquisition and building one of IDFC FIRST Bank’s largest straight-through-processing (STP) personal loan channels.',
      metrics: ['Full P&L Ownership', 'Native STP Channel', 'NTB Acquisition Engine', 'Zero-Touch Onboarding'],
      proofImg: 'assets/photos/idfc-ace-gamechanger-award.webp',
      proofTitle: 'IDFC FIRST Bank — #ACE Game Changer Award',
      proofSub: 'Awarded for Digital Lending impact · View certificate',
      lightboxId: 'ace-award',
      nodes: [
        { step: '01', name: 'NTB Native Intake', tag: 'Frictionless D2C', detail: 'High-conversion native mobile & web acquisition funnel tailored for prime new-to-bank borrowers with real-time eligibility sensing.' },
        { step: '02', name: 'Instant eKYC & AML', tag: 'Compliance-First', detail: 'Automated KYC verification, AML screening, and regulatory consent capture baked cleanly into the API contract with zero manual intervention.' },
        { step: '03', name: 'STP Risk & Line Engine', tag: 'Real-Time Underwriting', detail: 'Straight-through-processing decisioning calibrating credit limit, tenure, and pricing dynamically while safeguarding portfolio unit economics.' },
        { step: '04', name: 'Instant Disbursal Rail', tag: 'Full P&L Scale', detail: 'Automated mandate registration, DLG-compliant disclosures, and near-instant account credit powering scalable D2C disbursal growth.' }
      ]
    },
    'fraud-rail': {
      org: 'IDFC FIRST BANK · ZERO-LEAKAGE INFRASTRUCTURE',
      year: '2021 – 2024',
      title: 'Compliance-First API, DLG & Fraud Shield',
      summary: 'High-throughput API rail unifying KYC, AML, Digital Lending Governance (DLG), CERSAI reporting, and live journey telemetry—engineered to stop mule bank accounts and account takeovers before disbursal.',
      metrics: ['DLG Governance', 'Anti-Mule Shield', 'CERSAI Reporting', 'LSP Partner Rails'],
      proofImg: 'assets/photos/idfc-ace-gamechanger-award.webp',
      proofTitle: 'Awarded #ACE Game Changer — Digital Lending',
      proofSub: 'Recognized by Retail Assets & Consumer Lending leadership',
      lightboxId: 'ace-award',
      nodes: [
        { step: '01', name: 'LSP Partner Gateway', tag: 'Multi-Sector APIs', detail: 'Standardized, high-availability lending rails connecting leading fintech, e-commerce, and insurtech Loan Service Providers.' },
        { step: '02', name: 'Anti-Mule Defense', tag: 'Zero Leakage', detail: 'Multi-signal behavioral and account-validation checks detecting mule accounts, synthetic identities, and account takeovers in real time.' },
        { step: '03', name: 'DLG & CERSAI Core', tag: 'Audit-Ready SOPs', detail: 'Automated CERSAI filing, RBI Digital Lending Guidelines enforcement, and immutable audit trails built directly into core orchestration.' },
        { step: '04', name: 'Live Funnel Telemetry', tag: 'Unit Economics', detail: 'Real-time drop-off, latency, and cohort risk instrumentation enabling continuous optimization without weakening regulatory guardrails.' }
      ]
    },
    'msme-mf': {
      org: 'IDFC FIRST BANK · MULTI-PRODUCT CREDIT EXPANSION',
      year: '2021 – 2024',
      title: 'Mutual Fund & MSME Digital Lending Stacks',
      summary: 'Expanded IDFC FIRST Bank’s digital lending architecture beyond unsecured personal loans by shipping a mutual fund-backed loan application stack and an audit-ready MSME lending journey.',
      metrics: ['Loan Against Mutual Funds', 'MSME Digital Stack', 'End-to-End Audit SOPs', 'Modular Credit Core'],
      proofImg: 'assets/photos/cmo-asia-award-portrait.webp',
      proofTitle: 'Financial Services Leadership Citation',
      proofSub: 'CMO Asia & World Marketing Congress · View citation',
      lightboxId: 'cmo-plaque',
      nodes: [
        { step: '01', name: 'Asset & GST Discovery', tag: 'Digital Pledge & SME', detail: 'Paperless mutual-fund portfolio lien discovery alongside automated MSME cashflow and entity verification flows.' },
        { step: '02', name: 'Dynamic LTV & Risk', tag: 'Secured Decisioning', detail: 'Real-time collateral valuation and eligibility rules protecting portfolio quality while offering instant borrower clarity.' },
        { step: '03', name: 'Modular Compliance', tag: 'Regulatory Spine', detail: 'Shared KYC, AML, CERSAI, and documentation primitives ensuring new credit lines launch with full audit readiness.' },
        { step: '04', name: 'Automated Servicing', tag: 'Zero Manual Ops', detail: 'Self-serve repayment, top-up, and lien management reducing servicing cost per loan across retail and SME segments.' }
      ]
    },
    abfl: {
      org: 'ADITYA BIRLA FINANCE · DIGITAL VERTICAL & PMO',
      year: '2019 – 2021',
      title: 'Integrated Top-Up, Cross-Sell & EMI Platform',
      summary: 'Founding team leader for ABFL’s digital EMI vertical. Owned P&L for the integrated top-up and cross-sell platform spanning Aditya Birla Capital cohorts, powered by reusable KYC and NACH architecture.',
      metrics: ['Cross-Sell P&L Owner', 'Reusable NACH Rails', 'Modular KYC Stack', 'Healthcare EMI Launch'],
      proofImg: 'assets/photos/abfl-world-dental-show.webp',
      proofTitle: 'ABFL × Indian Dental Association EMI Launch',
      proofSub: 'World Dental Show, BKC Mumbai · View stage photo',
      lightboxId: 'abfl-stage',
      nodes: [
        { step: '01', name: 'ABC Cohort Intelligence', tag: 'Group Cross-Sell', detail: 'Unified borrower intelligence across Aditya Birla Capital businesses to surface pre-qualified top-up and EMI offers.' },
        { step: '02', name: 'Reusable KYC Vault', tag: 'One-Time Verify', detail: 'Centralized KYC stack eliminating repetitive document uploads for returning customers across lending products.' },
        { step: '03', name: 'NACH Reusability', tag: 'Instant Mandate', detail: 'Engineered NACH instrument reusability so approved top-ups and cross-sell loans disburse without fresh mandate friction.' },
        { step: '04', name: 'Merchant & Healthcare EMI', tag: 'Vertical GTM', detail: 'Launched specialized EMI journeys—including Easy EMI for dental treatments with the Indian Dental Association.' }
      ]
    },
    kissht: {
      org: 'KISSHT (ONEMI) · CO-FOUNDING PRODUCT ENGINE',
      year: '2014 – 2019',
      title: 'Kissht 2.0, Scan & Pay POS Wallet & emi-fy AI',
      summary: 'Co-founding team member who helped scale OnEMI into Kissht (now NSE-listed at ₹926 Cr IPO)—launching India’s first Scan & Pay POS credit wallet, Kissht 2.0 (ET Now Best Lending Tech of the Year), and emi-fy ML/NLP scoring.',
      metrics: ['ET Now Best Lending Tech', 'CB Insights Top 250', 'emi-fy NLP ML Engine', 'NSE IPO Alumni'],
      proofImg: 'assets/photos/et-now-bfsi-1.webp',
      proofTitle: 'ET Now BFSI Awards — Best Lending Tech (Kissht 2.0)',
      proofSub: 'Dual BFSI Awards winner · View award trophy',
      lightboxId: 'et-now-bfsi',
      nodes: [
        { step: '01', name: 'Scan & Pay POS Wallet', tag: 'India’s 1st Retail BNPL', detail: 'Conceptualized India’s first Scan Now & Pay Later credit wallet for offline retail checkout, plus OEM tie-ups like Intex Technologies.' },
        { step: '02', name: 'emi-fy NLP Engine', tag: 'ML Credit Health', detail: 'Spearheaded an ML/NLP underwriting initiative analyzing digital footprints to assess financial health for high-ticket purchases.' },
        { step: '03', name: 'Kissht 2.0 Lending OS', tag: 'Award-Winning Core', detail: 'Launched Kissht 2.0 unifying BNPL, line-based personal loans, and IRDAI-enabled insurance add-ons—winning ET Now Best Lending Tech.' },
        { step: '04', name: 'Play Store #14 Growth', tag: '0 → Self-Sustainable', detail: 'Scaled acquisition, SEO, and strategic distribution propelling Kissht to #14 in Finance on Google Play and CB Insights Top 250 Fintech.' }
      ]
    }
  };

  const pipelineEl = document.getElementById('iso-pipeline');
  const inspectorTag = document.getElementById('inspector-tag');
  const inspectorDetail = document.getElementById('inspector-detail');
  const labOrgLabel = document.getElementById('lab-org-label');
  const labYearLabel = document.getElementById('lab-year-label');
  const labTitle = document.getElementById('lab-title');
  const labSummary = document.getElementById('lab-summary');
  const labMetrics = document.getElementById('lab-metrics');
  const labProofCard = document.getElementById('lab-proof-card');
  const labProofImg = document.getElementById('lab-proof-img');
  const labProofTitle = document.getElementById('lab-proof-title');
  const labProofSub = document.getElementById('lab-proof-sub');

  let activeLightboxIdForLab = 'ace-award';
  let activeSystemKey = 'firstmoney';
  let activeSimMode = 'prime';

  const SIM_PROFILES = {
    prime: {
      system: 'firstmoney',
      focusNode: 0,
      outcome: 'STP Approved · Zero Manual Touch · Healthy Unit Economics',
      isBlocked: false,
      nodeStates: ['sim-passed', 'sim-passed', 'sim-passed', 'sim-passed'],
      nodeBadges: ['Verified', 'eKYC Clear', 'Limit Issued', 'Disbursed'],
      inspectorTag: 'Live Flow · Prime NTB STP (FIRSTmoney)',
      inspectorDetail: 'Clean new-to-bank customer completes automated eKYC, AML, bureau risk underwriting, DLG disclosure, and instant STP disbursal with zero manual ops.'
    },
    fraud: {
      system: 'fraud-rail',
      focusNode: 1,
      outcome: 'Intercepted at Stage 02 · ₹0 Leakage · Portfolio Protected',
      isBlocked: true,
      nodeStates: ['sim-passed', 'sim-blocked', 'sim-sealed', 'sim-sealed'],
      nodeBadges: ['Ingested', 'Mule Blocked', 'Halted', 'Protected'],
      inspectorTag: 'Zero-Leakage Shield · Pre-Sanction Block',
      inspectorDetail: 'Suspicious account-takeover & mule-account telemetry flagged in real time during Stage 02; sanction and disbursal rails stay locked so zero capital leaks from the P&L.'
    },
    xsell: {
      system: 'abfl',
      focusNode: 0,
      outcome: 'KYC & NACH Reused · Lower CAC · Instant Cross-Sell',
      isBlocked: false,
      nodeStates: ['sim-fast', 'sim-fast', 'sim-fast', 'sim-passed'],
      nodeBadges: ['Pre-Qualified', 'KYC Reused', 'NACH Active', 'Top-Up Live'],
      inspectorTag: 'Lifecycle Growth · Cohort Cross-Sell & Reusable NACH',
      inspectorDetail: 'Returning cohort customer skips repeat KYC uploads and mandate registration via modular KYC and reusable NACH rails—maximizing conversion and lifetime P&L margin.'
    },
    'msme-mf': {
      system: 'msme-mf',
      focusNode: 0,
      outcome: 'Secured & SME Credit · Audit-Ready Modular Spine',
      isBlocked: false,
      nodeStates: ['sim-fast', 'sim-passed', 'sim-passed', 'sim-passed'],
      nodeBadges: ['Lien Verified', 'LTV Priced', 'Audit Ready', 'Self-Serve'],
      inspectorTag: 'Multi-Product Expansion · MF & MSME Lending',
      inspectorDetail: 'Paperless mutual-fund lien discovery and automated MSME cashflow underwriting built on shared KYC, AML, and CERSAI rails.'
    },
    kissht: {
      system: 'kissht',
      focusNode: 0,
      outcome: 'ET Now Best Lending Tech · CB Insights Global Top 250',
      isBlocked: false,
      nodeStates: ['sim-fast', 'sim-fast', 'sim-passed', 'sim-passed'],
      nodeBadges: ['POS Live', 'AI Scored', 'Award Core', 'Rank #14'],
      inspectorTag: 'Co-Founding Scale · Kissht 2.0 & emi-fy AI',
      inspectorDetail: 'India’s first Scan & Pay POS credit wallet, emi-fy ML/NLP digital footprint underwriting, and Kissht 2.0 Lending OS driving #14 Play Store Finance scale.'
    }
  };

  const simOutcomeEl = document.getElementById('sim-outcome');
  const simPulseDot = document.getElementById('sim-pulse-dot');
  const simPills = Array.from(document.querySelectorAll('.sim-pill'));

  function applySimOverlay(mode) {
    activeSimMode = mode;
    const sim = SIM_PROFILES[mode];
    if (!sim || !pipelineEl) return;

    simPills.forEach((p) => p.classList.toggle('is-active', p.dataset.sim === mode));
    if (simOutcomeEl) {
      simOutcomeEl.textContent = sim.outcome;
      simOutcomeEl.classList.toggle('is-blocked', sim.isBlocked);
    }
    if (simPulseDot) {
      simPulseDot.classList.toggle('is-alert', sim.isBlocked);
    }

    const nodeBtns = Array.from(pipelineEl.querySelectorAll('.iso-node'));
    nodeBtns.forEach((btn, idx) => {
      btn.classList.remove('sim-passed', 'sim-blocked', 'sim-sealed', 'sim-fast');
      btn.classList.toggle('is-selected', idx === (sim.focusNode ?? 0));
      const cls = sim.nodeStates[idx];
      if (cls) btn.classList.add(cls);
      let badge = btn.querySelector('.iso-status-chip');
      if (!badge) {
        badge = document.createElement('em');
        badge.className = 'iso-status-chip';
        btn.appendChild(badge);
      }
      badge.textContent = sim.nodeBadges[idx] || '';
    });

    if (inspectorTag) inspectorTag.textContent = sim.inspectorTag;
    if (inspectorDetail) inspectorDetail.textContent = sim.inspectorDetail;
  }

  function renderSystem(key, keepSim = false) {
    const sys = SYSTEMS[key];
    if (!sys || !pipelineEl) return;
    activeSystemKey = key;

    labOrgLabel.textContent = sys.org;
    labYearLabel.textContent = sys.year;
    labTitle.textContent = sys.title;
    labSummary.textContent = sys.summary;
    labMetrics.innerHTML = sys.metrics.map((m) => `<li>${m}</li>`).join('');
    labProofImg.src = sys.proofImg;
    labProofImg.alt = sys.proofTitle;
    labProofTitle.textContent = sys.proofTitle;
    labProofSub.textContent = sys.proofSub;
    activeLightboxIdForLab = sys.lightboxId;

    pipelineEl.innerHTML = sys.nodes
      .map(
        (node, i) => `
        <button class="iso-node ${i === 0 ? 'is-selected' : ''}" type="button" data-node-idx="${i}">
          <span class="iso-step">0${i + 1}</span>
          <h4>${node.name}</h4>
          <span>${node.tag}</span>
        </button>`
      )
      .join('');

    const selectNode = (idx) => {
      const n = sys.nodes[idx];
      if (!n) return;
      pipelineEl.querySelectorAll('.iso-node').forEach((btn, bIdx) => {
        btn.classList.toggle('is-selected', bIdx === idx);
      });
      inspectorTag.textContent = `${n.step} · ${n.name}`;
      inspectorDetail.textContent = n.detail;
    };

    pipelineEl.querySelectorAll('.iso-node').forEach((btn) => {
      btn.addEventListener('click', () => selectNode(Number(btn.dataset.nodeIdx)));
    });
    selectNode(0);

    if (keepSim) {
      applySimOverlay(activeSimMode);
    } else {
      const defaultMode = key === 'fraud-rail'
        ? 'fraud'
        : key === 'abfl'
          ? 'xsell'
          : key === 'msme-mf'
            ? 'msme-mf'
            : key === 'kissht'
              ? 'kissht'
              : 'prime';
      applySimOverlay(defaultMode);
    }
  }

  simPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const mode = pill.dataset.sim;
      const targetSys = SIM_PROFILES[mode]?.system;
      if (targetSys && targetSys !== activeSystemKey) {
        document.querySelectorAll('.sys-tab').forEach((t) => {
          const active = t.dataset.system === targetSys;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        activeSimMode = mode;
        renderSystem(targetSys, true);
      } else {
        applySimOverlay(mode);
      }
    });
  });

  document.querySelectorAll('.sys-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.sys-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderSystem(tab.dataset.system);
    });
  });
  renderSystem('firstmoney');

  /* =========================================================================
     7. 3D SPATIAL CAREER COVERFLOW (#journey)
     ========================================================================= */
  const cfCards = Array.from(document.querySelectorAll('.cf-card'));
  const yearStops = Array.from(document.querySelectorAll('.year-stop'));
  const deckCounter = document.getElementById('deck-counter');
  const deckPrev = document.getElementById('deck-prev');
  const deckNext = document.getElementById('deck-next');
  const coverflowStage = document.getElementById('coverflow-stage');

  let activeChapter = 0;

  function updateCoverflow(idx) {
    activeChapter = (idx + cfCards.length) % cfCards.length;
    if (deckCounter) {
      deckCounter.textContent = `0${activeChapter + 1} / 0${cfCards.length}`;
    }

    yearStops.forEach((stop, i) => {
      stop.classList.toggle('is-active', i === activeChapter);
    });

    cfCards.forEach((card, i) => {
      const offset = i - activeChapter;
      const abs = Math.abs(offset);
      card.classList.toggle('is-active', offset === 0);

      if (offset === 0) {
        card.style.transform = 'translate3d(0, 0, 0) rotateY(0deg) scale(1)';
        card.style.opacity = '1';
        card.style.zIndex = '10';
        card.style.filter = 'none';
        card.style.pointerEvents = 'auto';
      } else if (abs === 1) {
        const dir = offset > 0 ? 1 : -1;
        card.style.transform = `translate3d(${dir * 42}%, 0, -210px) rotateY(${dir * -26}deg) scale(0.86)`;
        card.style.opacity = '0.46';
        card.style.zIndex = '5';
        card.style.filter = 'brightness(0.68)';
        card.style.pointerEvents = 'auto';
      } else if (abs === 2) {
        const dir = offset > 0 ? 1 : -1;
        card.style.transform = `translate3d(${dir * 72}%, 0, -380px) rotateY(${dir * -38}deg) scale(0.74)`;
        card.style.opacity = '0.16';
        card.style.zIndex = '2';
        card.style.filter = 'brightness(0.5)';
        card.style.pointerEvents = 'none';
      } else {
        card.style.transform = `translate3d(${offset > 0 ? 95 : -95}%, 0, -500px) scale(0.65)`;
        card.style.opacity = '0';
        card.style.zIndex = '1';
        card.style.pointerEvents = 'none';
      }
    });
  }

  cfCards.forEach((card, i) => {
    card.addEventListener('click', () => {
      if (i !== activeChapter) updateCoverflow(i);
    });
  });
  yearStops.forEach((stop, i) => stop.addEventListener('click', () => updateCoverflow(i)));
  if (deckPrev) deckPrev.addEventListener('click', () => updateCoverflow(activeChapter - 1));
  if (deckNext) deckNext.addEventListener('click', () => updateCoverflow(activeChapter + 1));
  if (coverflowStage) {
    coverflowStage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') updateCoverflow(activeChapter + 1);
      if (e.key === 'ArrowLeft') updateCoverflow(activeChapter - 1);
    });
  }
  updateCoverflow(0);

  /* =========================================================================
     8. VAULT OF PROOF FILTER & FULL-SCREEN INTERACTIVE LIGHTBOX INSPECTOR
     ========================================================================= */
  const PROOF_ITEMS = [
    {
      id: 'ace-award',
      src: 'assets/photos/idfc-ace-gamechanger-award.webp',
      issuer: 'IDFC FIRST Bank · Digital Lending',
      title: '#ACE Award — Game Changer Category',
      desc: 'Certificate of Appreciation signed by Head of Retail Assets, Business Head of Consumer Lending, and Head HR for making a positive impact through innovative ideas at IDFC FIRST Bank.'
    },
    {
      id: 'cmo-stage',
      src: 'assets/photos/cmo-asia-stage-hd.webp',
      issuer: 'CMO Asia & World Marketing Congress · Taj Lands End, Mumbai',
      title: 'India’s Top 50 Financial Services Marketing Professional (Stage Award)',
      desc: 'Vinay Kumar Singh accepting recognition on stage at the Financial Services Marketing Summit & Awards in November 2018.'
    },
    {
      id: 'cmo-plaque',
      src: 'assets/photos/cmo-asia-award-portrait.webp',
      issuer: 'World Marketing Congress · Nov 27, 2018',
      title: 'Most Influential Financial Services Marketing Professional — Framed Citation',
      desc: 'Official framed citation highlighting Vinay’s leadership across digital lending, product innovation, ML/NLP customer insights, NEN mentorship, and Banaras Hindu University Silver Medal.'
    },
    {
      id: 'et-now-bfsi',
      src: 'assets/photos/et-now-bfsi-1.webp',
      issuer: 'ET Now World BFSI Awards · Feb 2019 · Taj Lands End, Mumbai',
      title: 'Best Lending Tech of the Year (Kissht 2.0) & Most Innovative Fintech Product',
      desc: 'Dual BFSI industry trophies awarded to Kissht Lending OS (Kissht 2.0) during Vinay’s tenure heading products and strategic tie-ups.'
    },
    {
      id: 'kissht-ipo',
      src: 'assets/photos/kissht-ipo-reflection.webp',
      issuer: 'ET Entrepreneur · NSE Public Market Debut',
      title: 'Kissht Parent NSE IPO — ₹926 Crore Issue & 11.7% Listing Premium',
      desc: 'Milestone marking the journey from Vinay joining OnEMI as an intern & co-founding team member in 2014 to Kissht ringing the bell on India’s National Stock Exchange.'
    },
    {
      id: 'cb-insights',
      src: 'assets/photos/kissht-cb-insights-250.webp',
      issuer: 'CB Insights Global Fintech 250',
      title: 'Top 250 Fintech Worldwide & Top 15 POS Lending',
      desc: 'Kissht named alongside global leaders Affirm, SoFi, and Upgrade during Vinay’s co-founding leadership across POS BNPL and partnerships.'
    },
    {
      id: 'major-dar',
      src: 'assets/certificates/major-sl-dar-award.webp',
      issuer: 'Banaras Hindu University · Jan 26, 2012',
      title: 'Major S. L. Dar Silver Medal — Best NCC Cadet of the University',
      desc: 'Certified that SUO Vinay Kumar Singh (3 UP Armoured Squadron NCC, BHU, Varanasi) was adjudged Best NCC Cadet of the University for outstanding proficiency, character, and conduct.'
    },
    {
      id: 'ncc-b',
      src: 'assets/certificates/ncc-bc-certificate.webp',
      issuer: 'Ministry of Defence, Government of India · Jun 2011',
      title: 'NCC Certificate ‘B’ — Grade ‘A’ (Senior Under Officer)',
      desc: 'Issued under the authority of the Ministry of Defence to Senior Under Officer Vinay Kumar Singh, 3 UP Armd Sqn NCC, BHU Varanasi.'
    },
    {
      id: 'ncc-c',
      src: 'assets/certificates/ncc-c-certificate.webp',
      issuer: 'Ministry of Defence, Government of India · 2012',
      title: 'NCC Certificate ‘C’ — Grade ‘A’ (Senior Under Officer)',
      desc: 'Highest National Cadet Corps examination passed with top ‘A’ grading, earned alongside Best Cadet Award, Group HQ ‘A’, BHU.'
    },
    {
      id: 'army-camp',
      src: 'assets/certificates/army-attachment-camp.webp',
      issuer: 'Indian Army · 84 Armoured Regiment, Kanpur',
      title: 'Attachment of NCC Personnel to Regular Army Unit',
      desc: 'Selected from Varanasi for 15-day regular army attachment training with the 84 Armoured Regiment.'
    },
    {
      id: 'abfl-stage',
      src: 'assets/photos/abfl-world-dental-show.webp',
      issuer: 'Aditya Birla Finance Limited · World Dental Show, BKC Mumbai',
      title: 'ABFL × Indian Dental Association — Easy EMI Launch on Stage',
      desc: 'Vinay Kumar Singh (second from left) on stage with Aditya Birla Finance and IDA leadership launching Easy EMI financing for dental treatments.'
    },
    {
      id: 'kanara-biz',
      src: 'assets/certificates/kanara-biz-plan.webp',
      issuer: 'Kanara Entrepreneurs & Christ University, Bangalore · Dec 2013',
      title: 'EntrepreNet 2014 Business Plan Contest — Semifinalist',
      desc: 'National entrepreneurship recognition for Padhaku Joker, Vinay’s student-centric platform connecting colleges, coaching institutes, and education-loan banks.'
    },
    {
      id: 'tata-dot',
      src: 'assets/certificates/tata-first-dot.webp',
      issuer: 'TATA First Dot powered by Wadhwani NEN',
      title: 'TATA First Dot National Student Startup Competition',
      desc: 'Awarded to Vinay Kumar Singh as Founder of Padhaku Joker in India’s premier national student startup mentoring competition.'
    },
    {
      id: 'nen-leader',
      src: 'assets/certificates/nen-leadership.webp',
      issuer: 'Wadhwani Foundation · National Entrepreneurship Network · 2013–14',
      title: 'NEN E-Leaders Certificate of Leadership',
      desc: 'Recognized for building a vibrant entrepreneurship ecosystem at ITM Business School Mumbai and winning its first E-Week Premier Trophy.'
    },
    {
      id: 'onemi-team',
      src: 'assets/photos/onemi-team-lunch.webp',
      issuer: 'ONEMi.in (now Kissht) · Mumbai',
      title: 'ONEMi.in Early Co-Founding Team Strategy Table',
      desc: 'Vinay Kumar Singh with the founding leadership team during the hyper-growth early days of building ONEMi.in into Kissht.'
    },
    {
      id: 'google-adwords',
      src: 'assets/certificates/google-adwords.webp',
      issuer: 'Google Partners',
      title: 'Google AdWords Search Certification',
      desc: 'Certified in AdWords Fundamentals and Search Advertising exams powering performance-driven fintech acquisition.'
    },
    {
      id: 'google-analytics',
      src: 'assets/certificates/google-analytics.webp',
      issuer: 'Google Partners',
      title: 'Google Analytics Certification',
      desc: 'Certified in digital attribution, funnel diagnostics, and real-time conversion analytics.'
    }
  ];

  // Vault Category Filter
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const vaultCards = Array.from(document.querySelectorAll('.vault-card'));
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      vaultCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(/\s+/);
        const match = cat === 'all' || cats.includes(cat);
        card.hidden = !match;
      });
    });
  });

  // Lightbox Inspector
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbIssuer = document.getElementById('lightbox-issuer');
  const lbTitle = document.getElementById('lightbox-title');
  const lbDesc = document.getElementById('lightbox-desc');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbStage = document.getElementById('lightbox-stage');
  const lbZoom = document.getElementById('lb-zoom');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  const lbClose = document.getElementById('lb-close');
  const lbBackdrop = document.getElementById('lightbox-backdrop');

  let currentLbIndex = 0;

  function showLightboxAt(index) {
    currentLbIndex = (index + PROOF_ITEMS.length) % PROOF_ITEMS.length;
    const item = PROOF_ITEMS[currentLbIndex];
    if (!item || !lightbox) return;

    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbIssuer.textContent = item.issuer;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
    lbCounter.textContent = `${String(currentLbIndex + 1).padStart(2, '0')} / ${String(PROOF_ITEMS.length).padStart(2, '0')}`;
    lbStage.classList.remove('is-zoomed');
    lbZoom.textContent = 'Zoom 1.6×';

    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openLightboxById(id) {
    const idx = PROOF_ITEMS.findIndex((p) => p.id === id);
    showLightboxAt(idx >= 0 ? idx : 0);
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  vaultCards.forEach((card) => {
    card.addEventListener('click', () => openLightboxById(card.dataset.lightboxId));
  });

  document.querySelectorAll('[data-lightbox-trigger]').forEach((el) => {
    el.addEventListener('click', () => openLightboxById(el.dataset.lightboxTrigger));
  });

  if (labProofCard) {
    labProofCard.addEventListener('click', () => openLightboxById(activeLightboxIdForLab));
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => showLightboxAt(currentLbIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => showLightboxAt(currentLbIndex + 1));
  if (lbZoom) {
    lbZoom.addEventListener('click', () => {
      const zoomed = lbStage.classList.toggle('is-zoomed');
      lbZoom.textContent = zoomed ? 'Reset 1×' : 'Zoom 1.6×';
    });
  }

  window.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showLightboxAt(currentLbIndex + 1);
    if (e.key === 'ArrowLeft') showLightboxAt(currentLbIndex - 1);
  });

  /* =========================================================================
     9. INTERACTIVE 3D FLIP-ABLE SOVEREIGN METAL EXECUTIVE CARD
     ========================================================================= */
  const metalScene = document.getElementById('metal-card-scene');
  const metalCard = document.getElementById('metal-card');
  const flipBtn = document.getElementById('flip-card-btn');
  let isFlipped = false;

  const toggleMetalFlip = () => {
    if (!metalCard) return;
    isFlipped = !isFlipped;
    metalCard.classList.toggle('is-flipped', isFlipped);
    metalCard.setAttribute('aria-pressed', String(isFlipped));
    if (flipBtn) {
      const lbl = flipBtn.querySelector('span');
      if (lbl) lbl.textContent = isFlipped ? 'Show Front' : 'Turn Card Over';
    }
    if (!isFlipped) {
      metalCard.style.transform = '';
    } else {
      metalCard.style.transform = 'rotateY(180deg)';
    }
  };

  if (metalCard) {
    metalCard.addEventListener('click', toggleMetalFlip);
    metalCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleMetalFlip();
      }
    });
  }
  if (flipBtn) flipBtn.addEventListener('click', toggleMetalFlip);

  if (metalScene && metalCard && hasFinePointer && !prefersReducedMotion) {
    metalScene.addEventListener('pointermove', (e) => {
      const rect = metalScene.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 18;
      const ry = (px - 0.5) * 22 + (isFlipped ? 180 : 0);
      metalCard.querySelectorAll('.metal-sheen').forEach((s) => {
        s.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        s.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      });
      metalCard.style.transition = 'transform 120ms ease-out';
      metalCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
    metalScene.addEventListener('pointerleave', () => {
      metalCard.style.transition = 'transform 760ms cubic-bezier(0.34, 1.32, 0.64, 1)';
      metalCard.style.transform = isFlipped ? 'rotateY(180deg)' : '';
    });
  }

  /* =========================================================================
     10. CLIPBOARD COPY & OFFICIAL VCARD (.VCF) GENERATOR
     ========================================================================= */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      const label = btn.dataset.copyLabel || `Copied ${text}`;
      try {
        await navigator.clipboard.writeText(text);
        showToast(label);
      } catch {
        const tmp = document.createElement('input');
        tmp.value = text;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
        showToast(label);
      }
    });
  });

  function downloadVCard() {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Singh;Vinay Kumar;;;',
      'FN:Vinay Kumar Singh',
      'ORG:IDFC FIRST Bank',
      'TITLE:Product Head - Digital Lending (FIRSTmoney) & P&L',
      'EMAIL;TYPE=PREF,INTERNET:vinaysingh151291@gmail.com',
      'ADR;TYPE=WORK:;;Mumbai;Maharashtra;;India',
      'URL:https://vinaykumarsingh.web.app/',
      'X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/vinaysinghindia/',
      'NOTE:Product Head - Digital Lending (FIRSTmoney) at IDFC FIRST Bank. Ex-Aditya Birla Finance. Co-founding team member, Kissht. IDFC #ACE Game Changer & CMO Asia Top 50 Financial Services.',
      'END:VCARD'
    ].join('\r\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Vinay-Kumar-Singh.vcf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Saved Vinay-Kumar-Singh.vcf');
  }

  ['download-vcard-hero', 'download-vcard-footer'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', downloadVCard);
  });

  /* =========================================================================
     11. LIVE MUMBAI (IST) CLOCK & EXECUTIVE ⌘K QUICK COMMAND PALETTE
     ========================================================================= */
  const mumbaiClock = document.getElementById('mumbai-clock');
  if (mumbaiClock) {
    const updateIST = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }).format(new Date());
        mumbaiClock.textContent = `${formatted} IST`;
      } catch {
        mumbaiClock.textContent = 'IST';
      }
    };
    updateIST();
    setInterval(updateIST, 30000);
  }

  const cmdModal = document.getElementById('cmd-modal');
  const cmdInput = document.getElementById('cmd-input');
  const cmdBackdrop = document.getElementById('cmd-backdrop');
  const cmdClose = document.getElementById('cmd-close');
  const openCmdBtn = document.getElementById('open-cmd-palette');
  const cmdItems = Array.from(document.querySelectorAll('.cmd-item'));

  const openCmd = () => {
    if (!cmdModal) return;
    cmdModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (cmdInput) {
      cmdInput.value = '';
      cmdItems.forEach((i) => { i.hidden = false; });
      setTimeout(() => cmdInput.focus(), 20);
    }
  };

  const closeCmd = () => {
    if (!cmdModal || cmdModal.hidden) return;
    cmdModal.hidden = true;
    document.body.style.overflow = '';
  };

  if (openCmdBtn) openCmdBtn.addEventListener('click', openCmd);
  if (cmdClose) cmdClose.addEventListener('click', closeCmd);
  if (cmdBackdrop) cmdBackdrop.addEventListener('click', closeCmd);

  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      const q = cmdInput.value.trim().toLowerCase();
      cmdItems.forEach((item) => {
        item.hidden = q.length > 0 && !item.textContent.toLowerCase().includes(q);
      });
    });
  }

  cmdItems.forEach((item) => {
    item.addEventListener('click', async () => {
      const action = item.dataset.cmd || '';
      closeCmd();
      if (action.startsWith('scroll:')) {
        const target = document.querySelector(action.slice(7));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      } else if (action.startsWith('nav:')) {
        window.location.href = action.slice(4);
      } else if (action.startsWith('external:')) {
        window.open(action.slice(9), '_blank', 'noopener,noreferrer');
      } else if (action === 'copy-email') {
        try {
          await navigator.clipboard.writeText('vinaysingh151291@gmail.com');
          showToast('Copied email: vinaysingh151291@gmail.com');
        } catch {
          showToast('vinaysingh151291@gmail.com');
        }
      } else if (action === 'vcard') {
        downloadVCard();
      }
    });
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal && !cmdModal.hidden) closeCmd();
      else openCmd();
    } else if (e.key === 'Escape' && cmdModal && !cmdModal.hidden) {
      closeCmd();
    }
  });
})();
