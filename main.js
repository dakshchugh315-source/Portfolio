import { profile, stats, achievements, projects, experience, skills, services, process } from "./data.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Featured case studies, in this order. Everything else goes to "More projects".
const FEATURED = ["AfterShock", "Long-Range Face Attendance", "Hotel Laxmangarh", "Battle Arena", "CRM_ETPL", "Super-Resolution"];
const isFeatured = (p) => FEATURED.some((f) => p.title.startsWith(f));
const featured = FEATURED.map((f) => projects.find((p) => p.title.startsWith(f))).filter(Boolean);
const more = projects.filter((p) => !isFeatured(p));

const mail = profile.email ? `mailto:${profile.email}?subject=${encodeURIComponent("Project enquiry")}` : "#contact";

// Hero
$("#hero-lead").textContent = profile.tagline;
$("#gh").href = profile.links.github;
$("#li").href = profile.links.linkedin;
$("#li2").href = profile.links.linkedin;
$$(".js-mail").forEach((a) => (a.href = mail));
$$(".js-mail-text").forEach((a) => {
  a.textContent = profile.email || "";
  if (a.tagName === "A") a.href = mail;
});
$("#hero-creds").innerHTML = achievements
  .map((a) => `<li><span class="ic">${a.icon}</span><span>${esc(a.title)}</span></li>`)
  .join("");

// Stats
$("#stats").innerHTML = stats
  .map((s) => `<div class="stat"><b>${esc(s.prefix || "")}${esc(s.value)}${esc(s.suffix || "")}</b><span>${esc(s.label)}</span></div>`)
  .join("");

// Services
$("#services-grid").innerHTML = services
  .map((s) => `<article class="card service"><div class="svc-ic">${s.icon}</div><h3>${esc(s.title)}</h3><p>${esc(s.detail)}</p></article>`)
  .join("");

// Case studies
const links = (p) =>
  [
    p.live && `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live site ↗</a>`,
    p.repo && `<a href="${esc(p.repo)}" target="_blank" rel="noopener">Source code ↗</a>`,
    !p.live && !p.repo && `<span class="muted">${esc(p.note || "Private")}</span>`,
  ]
    .filter(Boolean)
    .join("");

$("#work-grid").innerHTML = featured
  .map(
    (p) => `<article class="card work" style="--c:${esc(p.color)}">
      <div class="work-top"><span class="tag">${esc(p.category)}</span><span class="badge">${esc(p.badge)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p class="work-sum">${esc(p.summary)}</p>
      <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="chips">${p.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="work-links">${links(p)}</div>
    </article>`
  )
  .join("");

$("#more-grid").innerHTML = more
  .map(
    (p) => `<div class="more-item">
      <div><b>${esc(p.title)}</b><p>${esc(p.summary)}</p></div>
      <div class="more-links">${links(p)}</div>
    </div>`
  )
  .join("");

// Process
$("#steps").innerHTML = process
  .map((s) => `<li class="card step"><span class="step-n">${esc(s.step)}</span><h3>${esc(s.title)}</h3><p>${esc(s.detail)}</p></li>`)
  .join("");

// About
$("#about-text").innerHTML = profile.about.map((p) => `<p>${esc(p)}</p>`).join("");
$("#skills").innerHTML = skills
  .map((g) => `<div class="skill-row"><span class="skill-g">${esc(g.group)}</span><div class="chips">${g.items.map((s) => `<span>${esc(s)}</span>`).join("")}</div></div>`)
  .join("");
$("#timeline").innerHTML = experience
  .map(
    (e) => `<li>
      <div class="tl-head"><b>${esc(e.title)}</b>${e.period ? `<span>${esc(e.period)}</span>` : ""}</div>
      <div class="tl-org">${esc(e.org)}</div>
      <p>${esc(e.description)}</p>
    </li>`
  )
  .join("");

$("#year").textContent = new Date().getFullYear();

// Theme toggle (remembered per browser)
$("#theme-btn").addEventListener("click", () => {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

// Subtle reveal on scroll
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add("in"), io.unobserve(en.target))),
    { threshold: 0.12 }
  );
  $$(".card, .sec-head, .stat, .more-item, .timeline li").forEach((n) => { n.classList.add("rv"); io.observe(n); });
}
