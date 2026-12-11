const BOOKING_URL = "https://noona.app/cs/barberbalanc";

// Prices from barberbalanc.cz/sluzby (valid until 31.12.2026)
const SERVICES = [
  { name: "Barber střih", master: 790, barber: 690, time: "30–45 min",
    desc: "Konzultace, střih nůžkami i strojkem, kontury a obočí, mytí a styling." },
  { name: "Kompletní péče", master: 1250, barber: 1050, time: "60 min", badge: "Nejoblíbenější",
    desc: "Vlasy i vousy: střih, úprava vousů, zaholení kontur břitvou, depilace voskem, hot towel na přání." },
  { name: "Relax klasik", master: 1390, barber: 1290, time: "75 min",
    desc: "Střih s masáží hlavy a obličeje, černá slupovací a relaxační maska, malý dárek." },
  { name: "Relax komplet", master: 1890, barber: 1690, time: "90 min", badge: "Premium",
    desc: "Vlasy i vousy s masáží hlavy a obličeje, dvě masky a malý dárek." },
  { name: "Úprava vousů", master: 590, barber: 490, time: "30 min",
    desc: "Úprava strojkem i nůžkami, zaholení kontur břitvou, hot towel na přání." },
  { name: "Střih strojkem", master: 690, barber: 590, time: "30 min",
    desc: "Konzultace, střih strojkem, kontury a obočí, mytí vlasů." },
  { name: "Dlouhé vlasy", master: 950, barber: 850, time: "60 min",
    desc: "Střih nůžkami, kontury a obočí, mytí a styling." },
  { name: "Dětský střih Junior", master: 650, barber: 550, time: "30 min",
    desc: "Pro děti od 1 do 10 let. Diplom za první stříhání jako dárek." },
  { name: "Táta a syn", master: 1290, barber: 1090, time: "60–75 min",
    desc: "Barber střih pro tátu a Junior střih pro syna." },
  { name: "Táta a syn komplet", master: 1690, barber: 1390, time: "90 min",
    desc: "Kompletní péče pro tátu a Junior střih pro syna." },
  { name: "Barvení vousů", master: 550, barber: 450, time: "30 min",
    desc: "Konzultace, barva, mytí a péče o vousy." },
  { name: "Dohola", master: 290, barber: 250, time: "15 min",
    desc: "Konzultace, střih strojkem a shaver 0,000." },
];

const LEVEL_NOTES = {
  master: "Master Barber: dlouholetá praxe, soutěže, školí další barbery.",
  barber: "Barber: zkušený barber s profesionální technikou za nižší cenu.",
};

const fmt = (n) => n.toLocaleString("cs-CZ") + " Kč";

function renderServices(level) {
  const box = document.getElementById("services");
  box.innerHTML = SERVICES.map((s) => `
    <article class="service">
      <div class="service-top">
        <h3>${s.name}${s.badge ? `<span class="badge">${s.badge}</span>` : ""}</h3>
        <span class="price">${fmt(s[level])}</span>
      </div>
      <p>${s.desc}</p>
      <div class="meta"><span>${s.time} · drink v ceně</span><a href="${BOOKING_URL}" target="_blank" rel="noopener">Rezervovat →</a></div>
    </article>`).join("");
  document.getElementById("levelNote").textContent = LEVEL_NOTES[level];
}

document.querySelectorAll(".toggle button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".toggle button").forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", b === btn);
    });
    renderServices(btn.dataset.level);
  });
});

// Directions tabs
document.querySelectorAll(".tabs button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll("[data-panel]").forEach((p) => { p.hidden = p.dataset.panel !== btn.dataset.way; });
  });
});

// Opening hours: highlight today and show open/closed (Prague time)
function updateOpenState() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Prague" }));
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const hours = { 1: [540, 1200], 2: [540, 1200], 3: [540, 1200], 4: [540, 1200], 5: [540, 1200], 6: [600, 1080] };
  document.querySelectorAll(".hours tr[data-days]").forEach((tr) => {
    tr.classList.toggle("today", tr.dataset.days.split(",").includes(String(day)));
  });
  const el = document.getElementById("openNow");
  const h = hours[day];
  const isOpen = h && mins >= h[0] && mins < h[1];
  const hhmm = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
  el.className = "open-now " + (isOpen ? "open" : "closed");
  if (isOpen) {
    el.textContent = `Teď otevřeno · zavíráme v ${hhmm(h[1])}`;
  } else if (h && mins < h[0]) {
    el.textContent = `Teď zavřeno · otevíráme dnes v ${hhmm(h[0])}`;
  } else {
    // Find the next opening day
    const names = ["v neděli", "v pondělí", "v úterý", "ve středu", "ve čtvrtek", "v pátek", "v sobotu"];
    let next = (day + 1) % 7;
    while (!hours[next]) next = (next + 1) % 7;
    const when = next === (day + 1) % 7 ? "zítra" : names[next];
    el.textContent = `Teď zavřeno · otevíráme ${when} v ${hhmm(hours[next][0])}`;
  }
}
updateOpenState();
setInterval(updateOpenState, 60000);

// Logo: always scroll to the very top
document.querySelectorAll('a.logo').forEach((a) => a.addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", location.pathname);
}));

// Mobile: show the fixed booking bar only after the hero buttons scroll out of view
const mobileCta = document.querySelector(".mobile-cta");
new IntersectionObserver(([entry]) => {
  mobileCta.classList.toggle("show", !entry.isIntersecting && entry.boundingClientRect.top < 0);
}).observe(document.getElementById("heroCta"));

// Mobile menu
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("open");
  burger.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}));

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });

renderServices("master");
document.querySelectorAll(".section-head, .service, .card, .member, .about-text, .contact-info").forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});

document.getElementById("year").textContent = new Date().getFullYear();
