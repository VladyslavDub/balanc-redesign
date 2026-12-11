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
