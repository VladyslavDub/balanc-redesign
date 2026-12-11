// Christmas variant: snow in the hero and countdown to Christmas Eve

// Countdown (Prague time)
(function countdown() {
  const el = document.getElementById("countdown");
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Prague" }));
  const eve = new Date(now.getFullYear(), 11, 24);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((eve - today) / 86400000);
  if (days > 1) {
    const word = days < 5 ? "dny" : "dní";
    el.textContent = `do Štědrého dne zbývá ${days} ${word}`;
  } else if (days === 1) {
    el.textContent = "Štědrý den je zítra";
  } else if (days === 0) {
    el.textContent = "dnes je Štědrý den, poukaz koupíte online i teď";
  } else {
    el.textContent = "poukaz potěší i k Novému roku";
  }
})();

// Garland: sagging wire with bulbs, rebuilt on resize
(function garland() {
  const box = document.getElementById("garland");
  if (!box) return;
  const NS = "http://www.w3.org/2000/svg";
  const COLORS = ["#e8c27a", "#fff1d6", "#c8503f", "#e8c27a", "#6f9a6a", "#fff1d6"];

  function build() {
    const w = box.clientWidth;
    const h = 26;
    const span = w < 500 ? 90 : 130;            // distance between hanging points
    const spans = Math.max(2, Math.round(w / span));
    const step = w / spans;
    const sag = 12;
    const perSpan = w < 500 ? 3 : 4;            // bulbs per span

    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.setAttribute("preserveAspectRatio", "none");

    let d = `M0 2`;
    for (let i = 0; i < spans; i++) {
      const x0 = i * step, x1 = x0 + step;
      d += ` Q${x0 + step / 2} ${2 + sag * 2} ${x1} 2`;
    }
    const wire = document.createElementNS(NS, "path");
    wire.setAttribute("class", "wire");
    wire.setAttribute("d", d);
    svg.appendChild(wire);

    let n = 0;
    for (let i = 0; i < spans; i++) {
      for (let k = 1; k <= perSpan; k++) {
        const t = k / (perSpan + 1);
        const x = i * step + t * step;
        const y = 2 + 2 * (1 - t) * t * sag * 2;  // point on the quadratic curve
        const g = document.createElementNS(NS, "g");
        g.setAttribute("class", "bulb");
        g.style.setProperty("--c", COLORS[n % COLORS.length]);
        g.style.animationDelay = `${(n * 0.35) % 2.8}s`;
        const cap = document.createElementNS(NS, "rect");
        cap.setAttribute("class", "cap");
        cap.setAttribute("x", x - 1.8); cap.setAttribute("y", y - 1);
        cap.setAttribute("width", 3.6); cap.setAttribute("height", 3);
        const bulb = document.createElementNS(NS, "ellipse");
        bulb.setAttribute("cx", x); bulb.setAttribute("cy", y + 6);
        bulb.setAttribute("rx", 3); bulb.setAttribute("ry", 4.4);
        g.append(cap, bulb);
        svg.appendChild(g);
        n++;
      }
    }
    box.replaceChildren(svg);
  }

  let t;
  window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(build, 150); });
  build();
})();

// Snow: lightweight canvas, off when the user prefers reduced motion
(function snow() {
  const canvas = document.getElementById("snow");
  if (!canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let w, h, flakes = [], running = true, raf;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(110, w / 10));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 2 + 0.6, s: Math.random() * 0.6 + 0.3,
      d: Math.random() * Math.PI * 2, o: Math.random() * 0.5 + 0.35,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.3;
      if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(244,240,232,${f.o})`;
      ctx.fill();
    }
    if (running) raf = requestAnimationFrame(frame);
  }

  // Pause when the hero is off screen
  new IntersectionObserver(([e]) => {
    running = e.isIntersecting;
    cancelAnimationFrame(raf);
    if (running) raf = requestAnimationFrame(frame);
  }).observe(canvas);

  window.addEventListener("resize", resize);
  resize();
})();
