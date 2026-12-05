(function () {
  const D = window.INVITE;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : ""), D);
  const TZ = "Asia/Kolkata";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- seeded randomness, so drawings look hand-made but stay the same ---------- */
  const rng = (seed) => () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const f = (n) => n.toFixed(1);
  const pt = (p) => `${f(p[0])} ${f(p[1])}`;

  /* ---------- jasmine sprig, drawn as line art ---------- */
  function sprig(seed, opt = {}) {
    const R = rng(seed), J = (n) => (R() - 0.5) * n;
    const W = 300, H = 220;
    const P = [[24, H - 18], [W * 0.32 + J(30), H * 0.72 + J(24)], [W * 0.58 + J(30), H * 0.26 + J(24)], [W - 34, 30 + J(14)]];
    const bz = (t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]); };
    const tg = (t) => { const u = 1 - t; return [0, 1].map((k) => 3 * u * u * (P[1][k] - P[0][k]) + 6 * u * t * (P[2][k] - P[1][k]) + 3 * t * t * (P[3][k] - P[2][k])); };
    const parts = [];
    const add = (cls, d, dur, delay) => parts.push(`<path class="${cls}" pathLength="1" style="--d:${delay.toFixed(2)}s;--t:${dur}s" d="${d}"/>`);
    const along = (o, dir, per, a, b) => [o[0] + dir[0] * a + per[0] * b, o[1] + dir[1] * a + per[1] * b];

    add("st", `M${pt(P[0])} C${pt(P[1])} ${pt(P[2])} ${pt(P[3])}`, 2.2, 0);

    const leaves = opt.leaves ?? 8;
    for (let i = 0; i < leaves; i++) {
      const t = 0.1 + i * (0.78 / leaves) + J(0.03);
      const p = bz(t), g = tg(t), a = Math.atan2(g[1], g[0]);
      const side = i % 2 ? 1 : -1;
      const ang = a + side * (0.75 + J(0.35));
      const L = (30 + R() * 14) * (1 - t * 0.35);
      const dir = [Math.cos(ang), Math.sin(ang)], per = [-dir[1], dir[0]];
      const b = along(p, dir, per, 3, 0);
      const tip = along(b, dir, per, L, J(4));
      const w = L * (0.3 + J(0.08));
      const delay = 0.3 + t * 1.6;
      add("lf", `M${pt(p)} L${pt(b)} Q${pt(along(b, dir, per, L * 0.45, w))} ${pt(tip)} Q${pt(along(b, dir, per, L * 0.55, -w))} ${pt(b)}Z`, 1.1, delay);
      add("vn", `M${pt(b)} Q${pt(along(b, dir, per, L * 0.4, w * 0.15))} ${pt(along(b, dir, per, L * 0.8, 0))}`, 0.9, delay + 0.4);
    }

    const flower = (c, rot, size, delay) => {
      for (let k = 0; k < 5; k++) {
        const a = rot + (k * Math.PI * 2) / 5 + J(0.18);
        const len = size * (1 + J(0.25)), wd = size * 0.44;
        const dir = [Math.cos(a), Math.sin(a)], per = [-dir[1], dir[0]];
        add("pt", `M${pt(c)} Q${pt(along(c, dir, per, len * 0.75, wd))} ${pt(along(c, dir, per, len, 0))} Q${pt(along(c, dir, per, len * 0.75, -wd))} ${pt(c)}Z`, 0.8, delay + k * 0.08);
      }
      parts.push(`<circle class="ct" pathLength="1" style="--d:${(delay + 0.5).toFixed(2)}s;--t:.6s" cx="${f(c[0])}" cy="${f(c[1])}" r="1.8"/>`);
    };
    const bud = (c, ang, delay) => {
      const dir = [Math.cos(ang), Math.sin(ang)], per = [-dir[1], dir[0]];
      add("bd", `M${pt(c)} Q${pt(along(c, dir, per, 7, 5))} ${pt(along(c, dir, per, 14, 0))} Q${pt(along(c, dir, per, 7, -5))} ${pt(c)}Z`, 0.7, delay);
    };

    flower([P[3][0] + 8, P[3][1] - 4], R() * 6, 13, 2.0);
    const branches = opt.flowers ?? 3;
    for (let i = 0; i < branches; i++) {
      const t = 0.36 + i * (0.45 / branches) + J(0.05);
      const p = bz(t), g = tg(t), a = Math.atan2(g[1], g[0]);
      const side = i % 2 ? -1 : 1;
      const ang = a + side * (0.9 + J(0.3));
      const L = 26 + R() * 16;
      const end = [p[0] + Math.cos(ang) * L, p[1] + Math.sin(ang) * L];
      const ctrl = [p[0] + Math.cos(ang - side * 0.45) * L * 0.6, p[1] + Math.sin(ang - side * 0.45) * L * 0.6];
      const delay = 0.6 + t * 1.6;
      add("st", `M${pt(p)} Q${pt(ctrl)} ${pt(end)}`, 0.8, delay);
      if (i === 1) bud(end, ang, delay + 0.6);
      else flower(end, R() * 6, 11 + R() * 3, delay + 0.6);
    }
    return `<svg viewBox="-24 -24 ${W + 48} ${H + 48}">${parts.join("")}</svg>`;
  }

  /* ---------- small hand-drawn illustrations ---------- */
  const lp = (d, delay, cls = "") => `<path class="${cls}" pathLength="1" style="--d:${delay}s" d="${d}"/>`;
  const ART = {
    church: [
      lp("M6 92 C 40 90.5, 80 93, 114 91", 0.1, "soft"),
      lp("M30 91 L30.5 49 L60 22.5 L89.5 48.5 L90 91", 0.3),
      lp("M25 52 L60 18.5 L95 52", 0.6),
      lp("M60 21 L60.4 4 M53.5 10 L66.5 9.6", 0.9, "gold"),
      lp("M52 91 L52 73 Q 60 60, 68 73 L68 91", 1.1),
      lp("M54.5 44 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0", 1.3, "gold"),
      lp("M37 78 L37 66 Q 41 59, 45 66 L45 78 Z", 1.4),
      lp("M75 78 L75 66 Q 79 59, 83 66 L83 78 Z", 1.5),
      lp("M30 61 L15 69.5 L15.5 91 M90 61 L105 69 L104.5 91", 1.6),
      lp("M47 91.5 L47 95 L73 95 L73 91.5", 1.8, "soft"),
    ].join(""),
    rings: [
      lp("M48 36 C 36 36, 25 46, 25.5 59 C 26 72, 36 81, 48.5 80.5 C 61 80, 71 71, 70.5 58 C 70 45, 60 36, 48 36 Z", 0.2),
      lp("M73 37 C 60.5 37, 50.5 47, 51 59.5 C 51.5 72, 61.5 81.5, 74 81 C 86.5 80.5, 96 70.5, 95.5 58 C 95 46, 85 37, 73 37 Z", 0.6, "gold"),
      lp("M73 37 L67 29 L73 21.5 L79 29 Z M67 29 L79 29", 1.1, "gold"),
      lp("M73 14 L73 9 M84 19 L88 15.5 M62 19 L58 15.5", 1.5, "soft"),
      lp("M10 86 C 30 84, 50 88, 70 85.5 C 85 84, 100 87, 112 86", 1.7, "soft"),
    ].join(""),
  };

  /* ---------- dates ---------- */
  const ymd = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d).split("-").map(Number);
  const fmt = (d, o) => d.toLocaleString("en-IN", { timeZone: TZ, ...o });
  const time = (d) => fmt(d, { hour: "numeric", minute: "2-digit", hour12: true }).replace(" ", " ").toLowerCase();
  const ordinal = (n) => n + (["th", "st", "nd", "rd"][(n % 100 > 10 && n % 100 < 14) ? 0 : n % 10] || "th");
  const endOf = (e, s) => (e.end ? new Date(e.end) : new Date(s.getTime() + 2 * 3600e3));
  const stamp = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  /* ---------- fill text ---------- */
  $$("[data-f]").forEach((el) => (el.textContent = get(el.dataset.f)));
  document.title = `${D.bride.name} with ${D.groom.name} · Betrothal`;
  $$(".seal-mark").forEach((el) => (el.textContent = `${D.bride.name[0]}${D.groom.name[0]}`));

  const main = D.events[0];
  const start = new Date(main.start);
  const [Y, M, Dd] = ymd(start);

  $("#pmDate").textContent = `${String(Dd).padStart(2, "0")}·${String(M).padStart(2, "0")}·${String(Y).slice(2)}`;
  $("#verseText").textContent = `“${D.verse.text}”`;
  $("#verseRef").textContent = D.verse.ref;
  $("#hosts").textContent = D.hosts.names;
  $("#hostsAddr").textContent = D.hosts.address;
  $("#inviteText").textContent = D.invitationText;
  $("#groomParents").textContent = D.groom.parents || "";
  $("#groomHome").textContent = D.groom.home || "";
  $("#dlDay").textContent = fmt(start, { weekday: "long" });
  $("#dlNum").textContent = String(Dd).padStart(2, "0");
  $("#dlMonth").textContent = `${fmt(start, { month: "long" })} ${Y}`;
  const [vName, ...vRest] = main.venue.split(",");
  $("#venueLine").innerHTML = `at <b>${esc(vName)}</b>${vRest.length ? "," + esc(vRest.join(",")) : ""} &nbsp;·&nbsp; ${esc(time(start))}`;

  /* ---------- sprigs ---------- */
  $("#sprigTL").innerHTML = sprig(11, { leaves: 10, flowers: 4 });
  $("#sprigBR").innerHTML = sprig(23, { leaves: 6, flowers: 2 });
  $("#sprigCal").innerHTML = sprig(5, { leaves: 5, flowers: 2 });
  $("#sprigFoot").innerHTML = sprig(37, { leaves: 7, flowers: 3 });

  /* ---------- calendar ---------- */
  $("#calMonth").textContent = fmt(start, { month: "long" });
  $("#calYear").textContent = Y;
  const firstDow = new Date(Date.UTC(Y, M - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(Y, M, 0)).getUTCDate();
  const marked = {};
  D.events.forEach((e) => { const [y, m, d] = ymd(new Date(e.start)); if (y === Y && m === M) marked[d] = e; });
  const R = rng(99);
  const ring = () => `<svg class="draw" viewBox="0 0 60 54" aria-hidden="true" style="transform:rotate(${Math.round((R() - 0.5) * 40)}deg)"><path pathLength="1" style="--d:.8s;--t:1s" d="M12 15 C 22 2, 50 4, 54 22 C 58 40, 36 52, 20 46 C 6 41, 3 23, 17 11 C 22 7, 28 6, 32 6.5"/></svg>`;
  let cal = ["S", "M", "T", "W", "T", "F", "S"].map((w) => `<span class="wd">${w}</span>`).join("");
  cal += "<span></span>".repeat(firstDow);
  for (let d = 1; d <= days; d++) cal += marked[d] ? `<span class="d mark">${d}${ring()}</span>` : `<span class="d">${d}</span>`;
  $("#cal").innerHTML = cal;
  $("#legend").innerHTML = Object.keys(marked)
    .map((d) => { const e = marked[d]; return `<li><b>${ordinal(+d)}</b><span>${esc(e.title)} · ${esc(time(new Date(e.start)))}, ${esc(e.venue)}</span></li>`; })
    .join("");

  /* ---------- countdown ---------- */
  const units = { d: 86400, h: 3600, m: 60, s: 1 };
  const last = {};
  const tick = () => {
    let left = Math.max(0, Math.floor((start - Date.now()) / 1000));
    const v = { d: Math.floor(left / 86400), h: Math.floor((left % 86400) / 3600), m: Math.floor((left % 3600) / 60), s: left % 60 };
    for (const u in units) {
      if (last[u] === v[u]) continue;
      last[u] = v[u];
      const el = $(`[data-u="${u}"]`);
      el.textContent = u === "d" ? v[u] : String(v[u]).padStart(2, "0");
      el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick");
    }
  };
  tick(); setInterval(tick, 1000);

  /* ---------- event enclosures ---------- */
  const mapUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  const calTitle = (e) => `${e.title} · ${D.bride.name} & ${D.groom.name}`;
  $("#events").innerHTML = D.events.map((e, i) => {
    const s = new Date(e.start), en = endOf(e, s);
    const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(calTitle(e))}&dates=${stamp(s)}/${stamp(en)}&location=${encodeURIComponent(`${e.venue}, ${e.address}`)}`;
    return `<article class="card enclosure reveal" style="--r:${i % 2 ? 1.6 : -1.8}deg">
      <svg class="art draw" viewBox="0 0 120 100" aria-hidden="true">${ART[e.art] || ART.rings}</svg>
      <h3>${esc(e.title)}</h3>
      <p class="when">${esc(fmt(s, { weekday: "long", day: "numeric", month: "long", year: "numeric" }))}</p>
      <p class="time">${esc(time(s))}</p>
      <p class="venue">${esc(e.venue)}</p>
      <p class="addr">${esc(e.address)}</p>
      <div class="actions">
        <a class="ink-link" href="${mapUrl(e.mapQuery || e.venue)}" target="_blank" rel="noopener">directions</a>
        <a class="ink-link" href="${gcal}" target="_blank" rel="noopener" data-cal="${i}">add to calendar</a>
      </div>
    </article>`;
  }).join("");

  // One "add to calendar" button: Android -> Google Calendar (the link itself);
  // iPhone / Mac / Windows -> the event's .ics file, which opens the phone's own calendar.
  const isAndroid = /Android/i.test(navigator.userAgent);
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-cal]");
    if (!b || isAndroid) return;
    ev.preventDefault();
    const e = D.events[+b.dataset.cal];
    if (e.calendarFile) { location.href = e.calendarFile; return; }
    const s = new Date(e.start), en = endOf(e, s);
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Betrothal//EN", "BEGIN:VEVENT",
      `UID:${s.getTime()}-${b.dataset.cal}@betrothal`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(s)}`, `DTEND:${stamp(en)}`,
      `SUMMARY:${calTitle(e)}`, `LOCATION:${(e.venue + ", " + e.address).replace(/,/g, "\\,")}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = `${e.title.toLowerCase().replace(/\s+/g, "-")}.ics`;
    a.click();
  });

  /* ---------- polaroids ---------- */
  const gal = (D.gallery || []).map((g) => (typeof g === "string" ? { src: g, caption: "" } : g));
  if (gal.length) {
    const rot = [-5, 3.5, -2, 5, -4, 2.5];
    $("#gallery").innerHTML = gal.map((g, i) => `
      <figure class="polaroid" style="--r:${rot[i % rot.length]}deg;--dl:${(i * 0.15).toFixed(2)}s">
        <span class="tape" style="--tr:${i % 2 ? 6 : -5}deg"></span>
        <img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy">
        <figcaption>${esc(g.caption)}</figcaption>
      </figure>`).join("");
  } else $("#gallerySection").remove();

  /* ---------- map ---------- */
  $("#mapFrame").src = `https://www.google.com/maps?q=${encodeURIComponent(main.mapQuery || main.venue)}&output=embed`;
  $("#mapBtn").href = mapUrl(main.mapQuery || main.venue);
  $("#mapNote").textContent = vName.trim() + " ↓";

  /* ---------- RSVP ---------- */
  const contacts = D.rsvp?.contacts || [];
  if (!D.rsvp?.whatsapp && !contacts.length) $("#rsvpSection").remove();
  else {
    if (!D.rsvp.whatsapp) $("#rsvpForm").remove();
    $("#rsvpDeadline").textContent = D.rsvp.deadline ? `Kindly let us know by ${D.rsvp.deadline}` : "";
    $("#contacts").innerHTML = contacts.map((c) => `<div><small>${esc(c.label)}</small>${esc(c.name)}<br><a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a></div>`).join("");
    $("#rsvpForm")?.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const msg = `RSVP – Betrothal of ${D.bride.name} & ${D.groom.name}\nName: ${fd.get("name")}\nGuests: ${fd.get("count")}\nResponse: ${fd.get("attend")}` + (fd.get("msg") ? `\nBlessing: ${fd.get("msg")}` : "");
      window.open(`https://wa.me/${D.rsvp.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    });
  }

  /* ---------- closing ---------- */
  $("#closing").textContent = D.closingNote || "";
  $("#signature").textContent = D.signature || "";
  $("#credits").textContent = D.credits || "";
  if (D.livestream) { $("#liveBtn").href = D.livestream; $("#liveBtn").hidden = false; }
  const toast = (t) => { const el = $("#toast"); el.textContent = t; el.classList.add("show"); setTimeout(() => el.classList.remove("show"), 2200); };
  $("#shareBtn").addEventListener("click", async () => {
    const data = { title: document.title, text: `You're invited to the Betrothal of ${D.bride.name} with ${D.groom.name}`, url: location.href.split("?")[0] };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); toast("Link copied"); }
    } catch (_) {}
  });

  /* ---------- music ---------- */
  const audio = $("#bgm"), mBtn = $("#musicBtn");
  if (D.music) {
    audio.src = D.music;
    audio.volume = 0.55;
    mBtn.hidden = false;
    mBtn.addEventListener("click", () => (audio.paused ? audio.play() : audio.pause()));
    audio.addEventListener("play", () => mBtn.classList.add("playing"));
    audio.addEventListener("pause", () => mBtn.classList.remove("playing"));
  }

  /* ---------- falling jasmine petals ---------- */
  function startPetals() {
    if (reduced) return;
    const cv = $("#petals"), ctx = cv.getContext("2d");
    let W, H, dpr;
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; };
    size(); addEventListener("resize", size);
    const n = innerWidth < 640 ? 12 : 22;
    const mk = (top) => ({
      x: Math.random() * W, y: top ? -20 * dpr : Math.random() * H,
      r: (5 + Math.random() * 5) * dpr, vy: (0.25 + Math.random() * 0.45) * dpr,
      sway: Math.random() * Math.PI * 2, sw: 0.006 + Math.random() * 0.01,
      rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 0.02,
      flip: Math.random() * Math.PI * 2, vf: 0.01 + Math.random() * 0.02,
    });
    const ps = Array.from({ length: n }, () => mk(false));
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.sway += p.sw; p.rot += p.vr; p.flip += p.vf;
        p.y += p.vy; p.x += Math.sin(p.sway) * 0.5 * dpr;
        if (p.y > H + 30) Object.assign(p, mk(true));
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.flip)));
        const g = ctx.createLinearGradient(-p.r, 0, p.r, 0);
        g.addColorStop(0, "rgba(255,253,246,.95)"); g.addColorStop(1, "rgba(236,226,206,.9)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(-p.r, 0);
        ctx.quadraticCurveTo(0, -p.r * 0.55, p.r, 0);
        ctx.quadraticCurveTo(0, p.r * 0.55, -p.r, 0);
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(draw);
    };
    draw();
  }

  /* ---------- scroll reveals ---------- */
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add("in");
    if (el.classList.contains("draw")) el.classList.add("drawn");
    el.querySelectorAll(".draw").forEach((d) => d.classList.add("drawn"));
    io.unobserve(el);
  }), { threshold: 0.2 });
  const observeAll = () => $$(".reveal, .polaroid, .signature, #sprigFoot").forEach((el) => io.observe(el));

  /* ---------- open the envelope ---------- */
  const intro = $("#intro");
  const finish = () => {
    intro.classList.add("leave");
    document.body.classList.remove("locked");
    document.body.classList.add("opened");
    startPetals();
    setTimeout(() => $$(".hero .draw").forEach((d) => d.classList.add("drawn")), 900);
    setTimeout(observeAll, 600);
    setTimeout(() => intro.remove(), 1200);
  };
  const open = () => {
    if (intro.classList.contains("cracked")) return;
    intro.classList.add("cracked");
    if (D.music) audio.play().catch(() => {});
    setTimeout(() => intro.classList.add("flap-open"), 350);
    setTimeout(() => intro.classList.add("card-out"), 1150);
    setTimeout(finish, 2400);
  };
  $("#openBtn").addEventListener("click", open);
  $("#envelope").addEventListener("click", open);
  if (/[?&]open\b/.test(location.search)) { intro.classList.add("cracked"); finish(); }
})();
