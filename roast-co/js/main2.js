// Roast & Co. – scroll-story (index2.html)
// Beeldlaag: een canvas waarop we frames (losse WebP-beelden) tekenen volgens de scroll.
// Tekstlaag: gewone HTML die GSAP laat in- en uitschuiven.
// Alles hangt aan één master-tijdlijn in "referentie-seconden" (de tijd uit de reel).

(() => {
  const portfolioLanguage = new URLSearchParams(window.location.search).get("lang");
  if (["en", "fr"].includes(portfolioLanguage)) {
    document.querySelector(".portfolio-context a").href = `../${portfolioLanguage}/projecten.html#roastco`;
  }

  const story = document.querySelector(".story");
  if (!story) return;

  // Minder beweging gevraagd, of GSAP niet geladen? Dan blijft de statische versie staan.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduceMotion.matches || !window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  story.classList.add("is-animated");

  const header = document.querySelector("header");
  const stage = story.querySelector(".story-stage");
  const visual = story.querySelector(".story-visual");
  const floatEl = story.querySelector(".story-float");
  const canvas = story.querySelector(".story-canvas");
  const ctx = canvas.getContext("2d");
  const panels = [...story.querySelectorAll(".story-panel")];
  const labels = [...story.querySelectorAll(".story-label")];
  const dots = [...story.querySelectorAll(".story-dots li")];

  const portrait = window.matchMedia("(orientation: portrait)");

  // ---------------------------------------------------------------------------
  // 1. Header-hoogte meten (de scène begint net onder de sticky header)
  // ---------------------------------------------------------------------------
  let headerH = header.offsetHeight;
  function measureHeader() {
    // Alleen meten als het mobiele menu dicht is, anders is de header te hoog
    if (
      document.querySelector("#navMenu").classList.contains("hidden") ||
      window.innerWidth >= 1024
    ) {
      headerH = header.offsetHeight;
      document.documentElement.style.setProperty("--header-h", `${headerH}px`);
    }
  }
  measureHeader();

  // ---------------------------------------------------------------------------
  // 2. Lenis: zachte scroll, gekoppeld aan de klok van GSAP
  // ---------------------------------------------------------------------------
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0); // geen sprongen na een trage frame

  // Ankerlinks (#menu, #visit, …) via Lenis, met ruimte voor de header
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute("href");
    if (id === "#") return;
    const target = id === "#home" ? 0 : document.querySelector(id);
    if (target === null) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: -headerH });
    history.replaceState(null, "", id);
  });

  // ---------------------------------------------------------------------------
  // 3. Beeldreeksen: welke frames horen bij welke referentietijd
  // ---------------------------------------------------------------------------
  const SEQUENCES = [
    { dir: "v1/v01", count: 48, from: 3.5, to: 4.45 },
    { dir: "v2/v02", count: 48, from: 4.45, to: 5.4 },
    { dir: "v2/v04", count: 16, from: 5.4, to: 6.4 },
    { dir: "v3/v03", count: 48, from: 6.9, to: 9.1 },
    { dir: "v5/v05", count: 48, from: 9.3, to: 11.0 },
  ];
  let loadToken = 0;
  const FRAMES_VERSIE = 28;
  function frameUrl(seq, i) {
    return `assets/seq/${seq.dir}/frame_${String(i).padStart(4, "0")}.webp?v=${FRAMES_VERSIE}`;
  }
  function loadFrame(seq, i, token, priority = "auto") {
    if (seq.images[i]) return Promise.resolve();
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.fetchPriority = priority;
      img.onload = () => {
        if (token === loadToken) {
          seq.images[i] = img;
          requestDraw();
        }
        resolve();
      };
      img.onerror = () => {
        console.error("Frame niet gevonden:", img.src);
        resolve();
      };
      img.src = frameUrl(seq, i);
    });
  }

  // Volgorde per reeks: eerst grof (elke 8e frame), dan steeds fijner.
  function loadOrder(count, steps) {
    const order = [];
    const seen = new Set();
    for (const step of steps) {
      for (let i = 0; i < count; i += step) {
        if (!seen.has(i)) {
          seen.add(i);
          order.push(i);
        }
      }
    }
    return order;
  }

  // Wanneer laden we de rest? Pas als de bezoeker iets doet (scrollen, muis, aanraken,
  // toets) of na 10 s rust. Zo laadt de pagina razendsnel (alleen het eerste frame),
  // en komen de ±450 frames pas binnen als ze nodig zijn. Goed voor PageSpeed én data.
  function whenNeeded(start) {
    let gestart = false;
    const go = () => {
      if (gestart) return;
      gestart = true;
      [
        "scroll",
        "wheel",
        "touchstart",
        "pointerdown",
        "pointermove",
        "keydown",
      ].forEach((e) => window.removeEventListener(e, go));
      start();
    };
    [
      "scroll",
      "wheel",
      "touchstart",
      "pointerdown",
      "pointermove",
      "keydown",
    ].forEach((e) =>
      window.addEventListener(e, go, { passive: true, once: true }),
    );
    const naLaden = () => setTimeout(go, 10000);
    if (document.readyState === "complete") naLaden();
    else window.addEventListener("load", naLaden, { once: true });
  }

  async function loadAll() {
    const token = ++loadToken;
    SEQUENCES.forEach((seq) => (seq.images = new Array(seq.count)));

    // Stap 1: alleen het allereerste beeld (de boon in de hero), met hoge prioriteit
    await loadFrame(SEQUENCES[0], 0, token, "high");

    // Stap 2 (bij interactie): grof van alle reeksen in verhaalvolgorde, daarna fijn
    whenNeeded(async () => {
      if (token !== loadToken) return;
      const queue = [
        ...SEQUENCES.flatMap((seq) => [
          [seq, seq.count - 1],
          ...loadOrder(seq.count, [8]).map((i) => [seq, i]),
        ]),
        ...SEQUENCES.flatMap((seq) =>
          loadOrder(seq.count, [8, 4, 2, 1])
            .slice(Math.ceil(seq.count / 8))
            .map((i) => [seq, i]),
        ),
      ];
      const worker = async () => {
        while (queue.length && token === loadToken) {
          const [seq, i] = queue.shift();
          await loadFrame(seq, i, token);
        }
      };
      await Promise.all(Array.from({ length: 6 }, worker));
    });
  }

  // Welk frame hoort bij referentietijd t?
  function frameAt(t) {
    let seq = SEQUENCES[0];
    for (const s of SEQUENCES) if (t >= s.from) seq = s;
    const local = gsap.utils.clamp(0, 1, (t - seq.from) / (seq.to - seq.from));
    return { seq, index: Math.round(local * (seq.count - 1)) };
  }

  // Nog niet geladen? Neem het dichtstbijzijnde frame dat er wel is.
  function nearestImage(seq, index) {
    for (let d = 0; d < seq.count; d++) {
      const a = seq.images[index - d];
      if (a) return a;
      const b = seq.images[index + d];
      if (b) return b;
    }
    return null;
  }

  // ---------------------------------------------------------------------------
  // 4. Canvas tekenen ("contain", gecentreerd)
  // ---------------------------------------------------------------------------
  let currentTime = 3.5;
  let lastDrawn = null;
  let drawQueued = false;

  function resizeCanvas() {
    const rect = visual.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    lastDrawn = null;
    requestDraw();
  }

  function requestDraw() {
    if (drawQueued) return;
    drawQueued = true;
    requestAnimationFrame(() => {
      drawQueued = false;
      draw();
    });
  }

  function draw() {
    const { seq, index } = frameAt(currentTime);
    const img = nearestImage(seq, index);
    if (!img || img === lastDrawn) return;
    lastDrawn = img;

    const cw = canvas.width;
    const ch = canvas.height;
    // "contain", gecentreerd: het hele frame is altijd zichtbaar (niets afgesneden).
    // De rand eromheen is wit en valt dus ook weg (multiply).
    const scale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    const x = (cw - w) / 2;
    const y = (ch - h) / 2;

    // Frames hebben een witte achtergrond; met multiply valt wit weg op de crème pagina
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high"; // beste schaalkwaliteit van de browser
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, x, y, w, h);

    // Zachte randen: als het frame smaller (of lager) is dan het scherm, zou een voorwerp
    // dat de rand van de video raakt (bv. de messing uitloop) hard afgesneden lijken.
    // We laten de rand van het frame daarom vloeiend overlopen in wit (= crème door multiply).
    const fadeEdge = (x0, y0, x1, y1, gx0, gy0, gx1, gy1) => {
      const g = ctx.createLinearGradient(gx0, gy0, gx1, gy1);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    };
    if (x > 1) {
      const f = Math.min(w * 0.18, x * 2 + w * 0.06);
      fadeEdge(x, y, x + f, y + h, x, 0, x + f, 0); // links
      fadeEdge(x + w - f, y, x + w, y + h, x + w, 0, x + w - f, 0); // rechts
    }
    if (y > 1) {
      const f = Math.min(h * 0.18, y * 2 + h * 0.06);
      fadeEdge(x, y, x + w, y + f, 0, y, 0, y + f); // boven
      fadeEdge(x, y + h - f, x + w, y + h, 0, y + h, 0, y + h - f); // onder
    }
  }

  // ---------------------------------------------------------------------------
  // 5. Master-tijdlijn in referentie-seconden (staat op pauze; de scroll zet de tijd)
  // ---------------------------------------------------------------------------
  const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });

  // Paneel binnen: regels schuiven uit hun masker omhoog, daarna de rest
  function panelIn(panel, at, dur) {
    const lines = panel.querySelectorAll(".line > span");
    const rest = panel.querySelectorAll(
      ".story-num, .story-body, .story-actions",
    );
    // Zoals in de reel: het hele paneel schuift van onder het scherm binnen (als een pagina)
    tl.fromTo(
      panel,
      { autoAlpha: 1, y: "70vh" },
      { y: 0, duration: dur, ease: "power2.out" },
      at,
    );
    // … en de titelregels komen daarbij nog net uit hun masker omhoog
    tl.fromTo(
      lines,
      { yPercent: 100 },
      { yPercent: 0, duration: dur * 0.7, stagger: dur * 0.08 },
      at + dur * 0.15,
    );
    tl.fromTo(
      rest,
      { opacity: 0 },
      { opacity: 1, duration: dur * 0.5, stagger: dur * 0.08 },
      at + dur * 0.35,
    );
  }

  // Paneel buiten: schuift als een pagina boven uit beeld, pas op het einde onzichtbaar
  function panelOut(panel, at, dur) {
    tl.to(panel, { y: "-75vh", duration: dur, ease: "power2.in" }, at);
    tl.to(
      panel,
      { autoAlpha: 0, duration: dur * 0.25, ease: "none" },
      at + dur * 0.75,
    );
  }

  // Tijden uit de analyse (videotijd van de reel)
  panelOut(panels[0], 3.5, 0.8); // hero schuift omhoog uit beeld

  // Hero: de boon zweeft boven het einde van "BEAN", zodat STORY helemaal zichtbaar is.
  // De verschuiving wordt gemeten op de echte titel (werkt op elk schermformaat) en ook
  // als CSS-variabele --hero-shift gezet, zodat de beschrijving de boon volgt.
  // Bij de eerste scroll glijdt de boon terug naar het midden. Alleen op liggende schermen.
  const heroLine = panels[0].querySelector(".line > span");
  function measureHeroShift() {
    if (portrait.matches || !heroLine) return 0;
    const range = document.createRange();
    range.selectNodeContents(heroLine);
    const r = range.getBoundingClientRect(); // breedte van de tekst "EVERY BEAN"
    const v = stage.getBoundingClientRect(); // de scène zelf (het canvas is al verschoven)
    const midden = v.left + v.width / 2; // de boon staat in het midden van het frame
    const doel = r.right - r.width * 0.13; // net vóór het einde van "BEAN"
    return Math.max(0, Math.round(doel - midden));
  }
  let heroShift = 0;
  function updateHeroShift() {
    heroShift = measureHeroShift();
    story.style.setProperty("--hero-shift", `${heroShift}px`);
  }
  updateHeroShift();
  const HERO_SHIFT = () => heroShift;
  tl.fromTo(
    visual,
    { x: HERO_SHIFT },
    { x: 0, duration: 0.9, ease: "power2.inOut", immediateRender: true },
    3.5,
  );
  panelIn(panels[1], 4.6, 1.6); //  sectie 01 komt van onder binnen
  panelOut(panels[1], 6.9, 0.6); // sectie 01 omhoog weg
  panelIn(panels[2], 8.2, 0.8); //  sectie 02
  panelOut(panels[2], 9.35, 0.45);
  panelIn(panels[3], 9.9, 0.8); //  sectie 03 (blijft staan)
  tl.set({}, {}, 11.8); // tijdlijn loopt tot het einde van de reel

  // Labels: niet gescrubd maar getriggerd (spelen af bij 9,9 s, terug als je terugscrolt)
  const labelsTl = gsap.timeline({ paused: true }).fromTo(
    labels,
    { y: 40, rotation: -8, autoAlpha: 0 },
    {
      y: 0,
      rotation: (i, el) => Number(el.dataset.r || 0),
      autoAlpha: 1,
      duration: 0.7,
      stagger: 0.12,
      ease: "back.out(1.4)",
    },
  );
  const LABELS_AT = 9.9;
  let labelsShown = false;

  // Hero-lus: de boon zweeft zacht zolang je bovenaan staat
  const floatTween = gsap.to(floatEl, {
    y: -14,
    rotation: 1.2,
    duration: 2.4,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });
  let floating = true;

  // ---------------------------------------------------------------------------
  // 6. Scroll → referentietijd
  //    Elke overgang ≈ 110–130 % schermhoogte, rustzones ≈ 25 %.
  //    Binnen een overgang: versnellen en afremmen (power2.inOut).
  // ---------------------------------------------------------------------------
  const KEYS = [
    { vh: 0, t: 3.5 }, //                       hero
    { vh: 130, t: 6.4, ease: "power2.inOut" }, // overgang 1: barsten + vloeistof naar filter
    { vh: 155, t: 6.8 }, //                     rust: sectie 01 leesbaar
    { vh: 265, t: 9.1, ease: "power2.inOut" }, // overgang 2: karaf omhoog + gieten
    { vh: 290, t: 9.3 }, //                     rust: sectie 02 leesbaar
    { vh: 400, t: 11.0, ease: "power2.inOut" }, // overgang 3: spiraal → kop + labels
    { vh: 440, t: 11.8 }, //                    eindbeeld
  ];
  const TOTAL_VH = KEYS[KEYS.length - 1].vh;
  KEYS.forEach((k) => (k.easeFn = k.ease ? gsap.parseEase(k.ease) : (p) => p));

  function timeFromProgress(progress) {
    const vh = progress * TOTAL_VH;
    for (let i = 1; i < KEYS.length; i++) {
      const a = KEYS[i - 1];
      const b = KEYS[i];
      if (vh <= b.vh) {
        const p = (vh - a.vh) / (b.vh - a.vh);
        return a.t + b.easeFn(p) * (b.t - a.t);
      }
    }
    return KEYS[KEYS.length - 1].t;
  }

  function setTime(t) {
    currentTime = t;
    tl.time(t);
    requestDraw();

    // Labels afspelen of terugdraaien (alleen als de toestand wisselt)
    const showLabels = t >= LABELS_AT;
    if (showLabels !== labelsShown) {
      labelsShown = showLabels;
      showLabels ? labelsTl.play() : labelsTl.reverse();
    }

    // Actieve stip: welke scène is nu aan de beurt?
    const active = t < 4.6 ? 0 : t < 8.2 ? 1 : t < 9.9 ? 2 : 3;
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === active));

    // Hero-lus alleen helemaal bovenaan
    const shouldFloat = t <= 3.52;
    if (shouldFloat && !floating) {
      floating = true;
      floatTween.play();
    } else if (!shouldFloat && floating) {
      floating = false;
      floatTween.pause();
      gsap.to(floatEl, {
        y: 0,
        rotation: 0,
        duration: 0.5,
        ease: "power2.out",
      });
    }
  }

  // Pin: de scène blijft staan terwijl je TOTAL_VH % schermhoogte scrolt
  ScrollTrigger.create({
    trigger: story,
    start: () => `top ${headerH}px`,
    end: () => `+=${(TOTAL_VH / 100) * window.innerHeight}`,
    pin: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => setTime(timeFromProgress(self.progress)),
  });

  // (De intro-animatie van de hero-titel zit nu in CSS: zie @keyframes story-rise.)

  // ---------------------------------------------------------------------------
  // 7. Opstarten en reageren op schermwissels
  // ---------------------------------------------------------------------------
  function chooseSet() {
    if (SEQUENCES[0].images) return;
    loadAll();
  }

  chooseSet();
  resizeCanvas();
  setTime(timeFromProgress(0));

  portrait.addEventListener("change", () => {
    chooseSet();
    ScrollTrigger.refresh();
  });

  ScrollTrigger.addEventListener("refreshInit", measureHeader);
  ScrollTrigger.addEventListener("refreshInit", updateHeroShift);
  // Titelbreedte verandert als het lettertype binnen is: dan alles opnieuw meten
  if (document.fonts && document.fonts.ready)
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  ScrollTrigger.addEventListener("refresh", () => {
    resizeCanvas();
    tl.invalidate(); // function-based waarden (HERO_SHIFT) opnieuw berekenen
    tl.time(currentTime);
  });
})();

// Tabs van de menukaart (tabs.js hoort bij de versie mét mandje, die past hier niet)
(() => {
  const tabs = document.querySelectorAll('[role="tab"]');
  for (const tab of tabs) {
    tab.addEventListener("click", () => {
      for (const andereTab of tabs) {
        const isGekozen = andereTab === tab;
        andereTab.setAttribute("aria-selected", isGekozen);
        document.getElementById(
          andereTab.getAttribute("aria-controls"),
        ).hidden = !isGekozen;
      }
    });
  }
})();
