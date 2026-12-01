/* =====================================================================
   NOGOK ✳ MAGAZINE — 인터랙티브 카드 8종 (formats.js)
   ---------------------------------------------------------------------
   아티클의 type이 아래 이름 중 하나면, 본문 아래에 그 장치가 붙어요.
     specimen  나물 도감      (식물 표본관의 표본 카드 → 뒤집어 보는 도감)
     journey   한 그릇 여정   (스크롤하면 옆으로 흘러가는 가로 스크롤 스토리)
     silk      누들 드로잉    (Weavesilk 같은 대칭 드로잉 → 그리는 대로 면발이 흘러요)
     builder   한 그릇 빌더   (기존 노곡 사이트의 "나만의 한 그릇 만들기")
     sound     후루룩 사운드  (Patatap 같은 키보드 소리 놀이)
     scratch   긁어 보기      (복권처럼 긁으면 다음 주인공이 나와요)
     scrolly   숫자 스토리    (The Pudding 같은 스크롤리텔링)
     dial      계절 다이얼    (돌려 보는 1년 달력)
   글과 숫자는 data/articles.js에서 바꿔요. 이 파일은 평소엔 안 건드려도 돼요.
   ===================================================================== */
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const $ = (s, r) => r.querySelector(s);
  const $$ = (s, r) => Array.from(r.querySelectorAll(s));
  const fallbackEsc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const H0 = { esc: fallbackEsc, rich: fallbackEsc, lines: (s) => fallbackEsc(s).replace(/\n/g, "<br>"), para: fallbackEsc, media: () => "", blocks: () => "", product: () => null };

  // 같은 결과가 나오는 난수 (그림이 새로고침할 때마다 바뀌지 않게)
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  }
  const f1 = (n) => Math.round(n * 10) / 10;

  // 화면에 보일 때 한 번 실행
  function whenVisible(el, fn, margin) {
    if (!("IntersectionObserver" in window)) return fn();
    const io = new IntersectionObserver((ents) => {
      if (ents.some((e) => e.isIntersecting)) { io.disconnect(); fn(); }
    }, { rootMargin: margin || "0px" });
    io.observe(el);
  }
  function download(dataUrl, name) {
    const a = document.createElement("a");
    a.href = dataUrl; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* =================================================================
     그림 도구 (카드 커버 만들 때도 같이 써요)
     ================================================================= */
  const ART = {};

  // 잎 하나: (0,0)에서 위로 len만큼. teeth = 톱니 수
  ART.leaf = function (len, w, teeth, r) {
    const n = Math.max(10, (teeth || 0) * 2);
    const right = [], left = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const y = -len * t;
      let ww = w * Math.sin(Math.PI * Math.pow(t, 0.75)) * (1 - 0.1 * t);
      if (teeth && i % 2 && i < n) ww += w * 0.16;
      const j = r ? (r() - 0.5) * w * 0.06 : 0;
      right.push(`${f1(ww + j)} ${f1(y)}`);
      left.unshift(`${f1(-ww - j)} ${f1(y)}`);
    }
    return `M0 0 L${right.join(" L")} L${left.join(" L")} Z`;
  };

  // 식물 그림 (viewBox 0 0 300 420)
  ART.plant = function (kind, opts) {
    const o = Object.assign({ stroke: "#171916", fill: "rgba(107,146,28,.22)", accent: "#6b921c", flower: "#f4f1e2", sw: 1.3 }, opts || {});
    const r = rng(kind === "gondre" ? 11 : kind === "seungma" ? 23 : 37);
    const g = [];
    const leafAt = (x, y, len, w, teeth, ang) =>
      `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><path d="${ART.leaf(len, w, teeth, r)}" fill="${o.fill}" stroke="${o.stroke}" stroke-width="${o.sw}" stroke-linejoin="round"/><path d="M0 0 L0 ${f1(-len * 0.92)}" stroke="${o.stroke}" stroke-width="${o.sw * 0.7}" opacity=".7"/></g>`;

    if (kind === "gondre") {
      g.push(`<path d="M150 410 C146 330 156 250 150 120" fill="none" stroke="${o.stroke}" stroke-width="${o.sw * 1.6}"/>`);
      [[150, 390, 128, 22, 9, -62], [150, 380, 120, 21, 9, 58], [151, 320, 108, 19, 8, -55], [152, 300, 102, 18, 8, 52], [152, 245, 82, 15, 7, -48], [151, 225, 76, 14, 7, 46], [150, 175, 52, 10, 5, -40], [150, 165, 48, 9, 5, 38]]
        .forEach((l) => g.push(leafAt(...l)));
      // 엉겅퀴 꽃 (곤드레 = 고려엉겅퀴)
      g.push(`<g transform="translate(150 112)"><ellipse cx="0" cy="0" rx="17" ry="13" fill="${o.fill}" stroke="${o.stroke}" stroke-width="${o.sw}"/>`);
      for (let i = 0; i < 7; i++) g.push(`<path d="M${-14 + i * 4.6} -9 l3 6" stroke="${o.stroke}" stroke-width=".8" opacity=".6"/>`);
      for (let i = 0; i < 15; i++) {
        const a = (-160 + i * (140 / 14)) * Math.PI / 180;
        g.push(`<path d="M${f1(Math.cos(a) * 8)} ${f1(Math.sin(a) * 6 - 6)} L${f1(Math.cos(a) * 26)} ${f1(Math.sin(a) * 24 - 14)}" stroke="${o.accent}" stroke-width="2" stroke-linecap="round"/>`);
      }
      g.push(`</g>`);
    } else if (kind === "seungma") {
      g.push(`<path d="M150 410 C150 340 146 260 150 150" fill="none" stroke="${o.stroke}" stroke-width="${o.sw * 1.6}"/>`);
      // 겹잎 (작은 잎 여러 장)
      const compound = (x, y, ang, s) => {
        let h = `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})"><path d="M0 0 L0 -120" stroke="${o.stroke}" stroke-width="${o.sw}"/>`;
        [[-40, -60], [-40, 60], [-78, -56], [-78, 56]].forEach(([yy, a]) => (h += `<g transform="translate(0 ${yy}) rotate(${a})"><path d="${ART.leaf(44, 15, 11, r)}" fill="${o.fill}" stroke="${o.stroke}" stroke-width="${o.sw}" stroke-linejoin="round"/></g>`));
        h += `<g transform="translate(0 -116)"><path d="${ART.leaf(48, 16, 11, r)}" fill="${o.fill}" stroke="${o.stroke}" stroke-width="${o.sw}" stroke-linejoin="round"/></g></g>`;
        return h;
      };
      g.push(compound(150, 360, -58, 1), compound(150, 330, 56, 0.95), compound(150, 255, -46, 0.72), compound(150, 238, 44, 0.68));
      // 흰 꽃차례 (꼬리처럼 늘어진 꽃)
      for (let b = 0; b < 7; b++) {
        const ang = -90 + (b - 3) * 16;
        const len = 60 + r() * 30;
        const a = ang * Math.PI / 180;
        const x2 = 150 + Math.cos(a) * len, y2 = 150 + Math.sin(a) * len;
        g.push(`<path d="M150 150 Q${f1(150 + Math.cos(a) * len * 0.5)} ${f1(150 + Math.sin(a) * len * 0.4)} ${f1(x2)} ${f1(y2)}" stroke="${o.stroke}" stroke-width=".9" fill="none"/>`);
        for (let k = 0; k < 14; k++) {
          const t = 0.25 + (k / 14) * 0.75;
          g.push(`<circle cx="${f1(150 + (x2 - 150) * t + (r() - 0.5) * 6)}" cy="${f1(150 + (y2 - 150) * t + (r() - 0.5) * 6)}" r="${f1(1.6 + r() * 1.4)}" fill="${o.flower}" stroke="${o.stroke}" stroke-width=".6"/>`);
        }
      }
    } else {
      // 어수리: 넓게 갈라진 잎 + 우산 모양 꽃
      g.push(`<path d="M150 410 C152 330 146 240 150 140" fill="none" stroke="${o.stroke}" stroke-width="${o.sw * 1.8}"/>`);
      // 잎자루 끝에 세 갈래 잎
      const lobed = (x, y, ang, s) => {
        let h = `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})"><path d="M0 0 L0 -62" stroke="${o.stroke}" stroke-width="${o.sw * 1.2}"/>`;
        [[-58, 50, 22], [58, 50, 22], [0, 62, 26]].forEach(([a, len, w]) => (h += `<g transform="translate(0 -62) rotate(${a})"><path d="${ART.leaf(len, w, 8, r)}" fill="${o.fill}" stroke="${o.stroke}" stroke-width="${o.sw}" stroke-linejoin="round"/><path d="M0 0 L0 ${f1(-len * 0.88)}" stroke="${o.stroke}" stroke-width=".8" opacity=".7"/></g>`));
        return h + `</g>`;
      };
      g.push(lobed(150, 400, -64, 1.05), lobed(150, 392, 62, 1), lobed(151, 300, -48, 0.7), lobed(150, 292, 50, 0.66));
      for (let i = 0; i < 9; i++) {
        const a = (-90 + (i - 4) * 14) * Math.PI / 180;
        const cx = 150 + Math.cos(a) * 62, cy = 142 + Math.sin(a) * 40;
        g.push(`<path d="M150 142 L${f1(cx)} ${f1(cy)}" stroke="${o.stroke}" stroke-width=".9"/>`);
        for (let k = 0; k < 6; k++) {
          const b = (-90 + (k - 2.5) * 26) * Math.PI / 180;
          g.push(`<path d="M${f1(cx)} ${f1(cy)} L${f1(cx + Math.cos(b) * 12)} ${f1(cy + Math.sin(b) * 10)}" stroke="${o.stroke}" stroke-width=".6"/><circle cx="${f1(cx + Math.cos(b) * 12)}" cy="${f1(cy + Math.sin(b) * 10)}" r="2.2" fill="${o.flower}" stroke="${o.stroke}" stroke-width=".6"/>`);
        }
      }
    }
    return `<svg viewBox="0 0 300 420" xmlns="${NS}" aria-hidden="true">${g.join("")}</svg>`;
  };

  // 위에서 내려다본 냉면 한 그릇 (viewBox 0 0 400 400)
  ART.NOODLE_COLORS = { gondre: "#6f7d3c", seungma: "#5f7130", makguksu: "#8a8358" };
  ART.bowl = function (st) {
    const s = Object.assign({ noodle: "gondre", broth: "full", toppings: [], bowl: "white" }, st || {});
    const r = rng(5);
    const out = [];
    const rims = {
      white: `<circle cx="200" cy="200" r="182" fill="#fbfbf7" stroke="#d2d5cc" stroke-width="3"/><circle cx="200" cy="200" r="160" fill="#f1f1ea" stroke="#e2e3dc" stroke-width="2"/>`,
      brass: `<circle cx="200" cy="200" r="182" fill="url(#ngBrass)" stroke="#9c7a33" stroke-width="3"/><circle cx="200" cy="200" r="160" fill="#c9a659" stroke="#b08d43" stroke-width="2"/>`,
      glass: `<circle cx="200" cy="200" r="182" fill="rgba(255,255,255,.55)" stroke="#9fb3b0" stroke-width="3"/><circle cx="200" cy="200" r="160" fill="rgba(220,232,230,.7)" stroke="#b9cbc8" stroke-width="2"/><path d="M80 120 A150 150 0 0 1 150 62" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".8"/>`
    };
    out.push(`<defs><radialGradient id="ngBrass" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#f0d58f"/><stop offset=".6" stop-color="#cfa651"/><stop offset="1" stop-color="#9c7a33"/></radialGradient></defs>`);
    out.push(`<ellipse cx="206" cy="212" rx="186" ry="186" fill="rgba(23,25,22,.12)"/>`);
    out.push(rims[s.bowl] || rims.white);
    if (s.broth !== "none") out.push(`<circle class="bw-broth" cx="200" cy="200" r="${s.broth === "full" ? 156 : 132}" fill="rgba(222,205,156,${s.broth === "full" ? 0.62 : 0.4})"/>`);
    // 면발 (물결 고리)
    const col = ART.NOODLE_COLORS[s.noodle] || ART.NOODLE_COLORS.gondre;
    let ring = 0;
    for (let rad = 22; rad <= (s.broth === "none" ? 128 : 118); rad += 6.5, ring++) {
      const amp = 2 + (ring % 3) * 0.8, w = 7 + (ring % 4) * 2, ph = ring * 1.9;
      let d = "";
      for (let k = 0; k <= 120; k++) {
        const a = (k / 120) * Math.PI * 2;
        const rr = rad + amp * Math.sin(w * a + ph);
        d += (k ? "L" : "M") + f1(200 + rr * Math.cos(a)) + " " + f1(200 + rr * Math.sin(a));
      }
      out.push(`<path d="${d}Z" fill="none" stroke="${col}" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="${60 + ring * 11} ${6 + (ring % 3) * 4}" stroke-dashoffset="${ring * 17}" opacity="${0.82 + (ring % 2) * 0.15}"/>`);
    }
    const T = {
      cucumber: () => { let h = `<g class="bw-top" transform="translate(150 150) rotate(-24)">`; for (let i = 0; i < 9; i++) h += `<rect x="${i * 6 - 27}" y="${-26 + (i % 3) * 3}" width="5" height="54" rx="2" fill="#7fa64a" stroke="#4d6b26" stroke-width="1"/>`; return h + `</g>`; },
      egg: () => `<g class="bw-top" transform="translate(246 170)"><ellipse cx="0" cy="0" rx="34" ry="27" fill="#fffef6" stroke="#d8d4c2" stroke-width="2"/><circle cx="-2" cy="1" r="15" fill="#f2b632" stroke="#d99a18" stroke-width="1.5"/></g>`,
      pear: () => `<g class="bw-top" transform="translate(240 252)">${[0, 1, 2].map((i) => `<path d="M${-30 + i * 14} 10 q10 -34 26 -30 q-6 20 -26 30z" fill="#f6efcf" stroke="#cdbf86" stroke-width="1.4" transform="rotate(${i * 10 - 10})"/>`).join("")}</g>`,
      ice: () => `<g class="bw-top">${[[116, 250, 12], [286, 112, -8], [300, 230, 20], [110, 120, -15]].map(([x, y, a]) => `<rect x="${x - 16}" y="${y - 16}" width="32" height="32" rx="7" fill="rgba(255,255,255,.62)" stroke="rgba(160,190,190,.9)" stroke-width="1.5" transform="rotate(${a} ${x} ${y})"/>`).join("")}</g>`,
      sesame: () => { let h = `<g class="bw-top">`; for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, d = 20 + r() * 90; h += `<ellipse cx="${f1(200 + Math.cos(a) * d)}" cy="${f1(200 + Math.sin(a) * d)}" rx="2.6" ry="1.5" fill="#f3e6c4" stroke="#b9a676" stroke-width=".6" transform="rotate(${Math.round(r() * 180)} ${f1(200 + Math.cos(a) * d)} ${f1(200 + Math.sin(a) * d)})"/>`; } return h + `</g>`; },
      sprig: () => `<g class="bw-top" transform="translate(196 214) scale(.36) translate(-150 -230)">${ART.plant("seungma", { fill: "#8fb04f", stroke: "#3f5520", flower: "#f4f1e2", sw: 2 }).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>`
    };
    (s.toppings || []).forEach((t) => { if (T[t]) out.push(T[t]()); });
    return `<svg viewBox="0 0 400 400" xmlns="${NS}" role="img" aria-label="내가 담은 한 그릇">${out.join("")}</svg>`;
  };

  /* =================================================================
     1. 나물 도감 (specimen)
     ================================================================= */
  const specimen = {
    html(a, H) {
      const list = a.specimens || [];
      const cards = list.map((sp, i) => {
        const p = sp.product ? H.product(sp.product) : null;
        const rows = [["학명", `<i>${H.esc(sp.latin || "")}</i>`], ["분류", H.rich(sp.family || "")], ["다른 이름", H.rich(sp.alias || "")], ["먹는 부분", H.rich(sp.part || "")]]
          .filter((x) => x[1]).map((x) => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join("");
        return (
          `<li class="sp" style="--tilt:${[-1.2, 0.8, -0.4][i % 3]}deg">` +
          `<div class="sp__inner">` +
          `<div class="sp__face sp__front">` +
          `<span class="sp__tape" aria-hidden="true"></span>` +
          `<p class="sp__no">${H.esc(sp.no || "No." + String(i + 1).padStart(2, "0"))}${sp.status ? `<em>${H.esc(sp.status)}</em>` : ""}</p>` +
          `<div class="sp__art" data-loupe>${ART.plant(sp.drawing || "gondre")}</div>` +
          `<div class="sp__label"><p class="sp__label-top">NOGOK HERBARIUM</p><p class="sp__name">${H.rich(sp.name)}</p><p class="sp__latin"><i>${H.esc(sp.latin || "")}</i></p>` +
          `<p class="sp__where">채집지 · ${H.rich(sp.where || "강원 삼척 노곡면 하반천")}</p></div>` +
          `<button class="sp__flip" type="button" aria-label="${H.esc(sp.name)} 카드 뒤집기">뒤집기 ↻</button>` +
          `</div>` +
          `<div class="sp__face sp__back">` +
          `<p class="sp__no">${H.esc(sp.no || "")} · BACK</p><h3 class="sp__back-name">${H.rich(sp.name)}</h3>` +
          `<dl class="sp__facts">${rows}</dl>` +
          (sp.note ? `<p class="sp__note">${H.para(sp.note)}</p>` : "") +
          (sp.noodle ? `<p class="sp__noodle"><span>면이 되면</span>${H.rich(sp.noodle)}</p>` : "") +
          (p ? `<a class="btn btn--ink sp__buy" href="shop.html#${H.esc(p.id)}">${H.esc(p.name)} 보러 가기</a>` : "") +
          `<button class="sp__flip" type="button" aria-label="${H.esc(sp.name)} 앞면 보기">앞면 ↺</button>` +
          `</div></div></li>`
        );
      }).join("");
      return (
        `<section class="fx fx-sp" data-fx="specimen">` +
        `<div class="fx__head"><p class="fx__eyebrow">NOGOK HERBARIUM</p><h2 class="fx__title">${H.esc(a.fxTitle || "노곡 산나물 도감")}<span class="dot">.</span></h2>` +
        `<p class="fx__hint">${H.esc(a.fxHint || "그림 위에 마우스를 올리면 돋보기, 뒤집기를 누르면 뒷면이 나와요.")}</p></div>` +
        `<ul class="sp-list">${cards}</ul>` +
        `<div class="sp-loupe" aria-hidden="true"></div>` +
        `</section>`
      );
    },
    mount(root) {
      $$(".sp__flip", root).forEach((b) => b.addEventListener("click", () => {
        const card = b.closest(".sp");
        card.classList.toggle("is-flipped");
        const face = card.classList.contains("is-flipped") ? ".sp__back" : ".sp__front";
        setTimeout(() => { const t = $(face + " .sp__flip", card); if (t) t.focus({ preventScroll: true }); }, REDUCED ? 0 : 350);
      }));
      // 돋보기
      const loupe = $(".sp-loupe", root);
      if (!window.matchMedia("(hover: hover)").matches) return;
      $$("[data-loupe]", root).forEach((art) => {
        const svg = $("svg", art);
        art.addEventListener("mouseenter", () => { loupe.innerHTML = svg.outerHTML; loupe.classList.add("is-on"); });
        art.addEventListener("mouseleave", () => loupe.classList.remove("is-on"));
        art.addEventListener("mousemove", (e) => {
          const r = art.getBoundingClientRect();
          const rr = root.getBoundingClientRect();
          const x = e.clientX - r.left, y = e.clientY - r.top, Z = 2.4, D = 170;
          loupe.style.transform = `translate(${e.clientX - rr.left - D / 2}px, ${e.clientY - rr.top - D / 2}px)`;
          const inner = loupe.firstElementChild;
          if (inner) { inner.style.width = r.width * Z + "px"; inner.style.height = r.height * Z + "px"; inner.style.transform = `translate(${-x * Z + D / 2}px, ${-y * Z + D / 2}px)`; }
        });
      });
    }
  };

  /* =================================================================
     2. 한 그릇 여정 (journey) — 세로로 스크롤하면 옆으로 흘러가요
     ================================================================= */
  const journey = {
    html(a, H) {
      const stops = a.stops || [];
      const items = stops.map((s, i) =>
        `<article class="jr__stop${s.image ? "" : " jr__stop--type"}">` +
        `<p class="jr__no">${String(i + 1).padStart(2, "0")} <span>${H.esc(s.step || "")}</span></p>` +
        (s.image ? H.media({ src: s.image, label: s.imageNote || "사진", ratio: "4:5", cls: "jr__media", alt: s.title || "" }) : `<p class="jr__big">${H.lines(s.big || s.title || "")}</p>`) +
        `<h3 class="jr__title">${H.lines(s.title || "")}</h3>` +
        (s.text ? `<p class="jr__text">${H.para(s.text)}</p>` : "") +
        (s.link ? `<a class="btn btn--ink jr__btn" href="${H.esc(s.link)}">${H.esc(s.button || "더 보기")}</a>` : "") +
        `</article>`).join("");
      return (
        `<section class="fx fx-jr" data-fx="journey">` +
        `<div class="jr__sticky"><div class="jr__head"><p class="fx__eyebrow">FROM FIELD TO BOWL</p><p class="jr__counter"><b>01</b> / ${String(stops.length).padStart(2, "0")}</p></div>` +
        `<div class="jr__viewport"><div class="jr__track">` +
        `<svg class="jr__line" preserveAspectRatio="none" aria-hidden="true"><path/></svg>${items}</div></div>` +
        `<div class="jr__bar" aria-hidden="true"><span></span></div><p class="jr__tip">스크롤하면 옆으로 흘러가요 →</p></div>` +
        `</section>`
      );
    },
    mount(root) {
      const viewport = $(".jr__viewport", root), track = $(".jr__track", root), bar = $(".jr__bar span", root);
      const stops = $$(".jr__stop", root), counter = $(".jr__counter b", root);
      const svg = $(".jr__line", root), path = $("path", svg);
      let dist = 0, len = 0, staticMode = false;
      const drawLine = () => {
        const w = track.scrollWidth, h = 60;
        svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
        svg.style.width = w + "px";
        let d = "";
        for (let x = 0; x <= w; x += 12) d += (x ? "L" : "M") + x + " " + f1(30 + Math.sin(x / 46) * 12 + Math.sin(x / 13) * 3);
        path.setAttribute("d", d);
        len = path.getTotalLength();
        path.style.strokeDasharray = len;
      };
      const layout = () => {
        staticMode = REDUCED || window.innerWidth < 760;
        root.classList.toggle("is-static", staticMode);
        track.style.transform = "";
        drawLine();
        if (staticMode) { root.style.height = ""; path.style.strokeDashoffset = 0; return; }
        dist = Math.max(0, track.scrollWidth - viewport.clientWidth);
        root.style.height = `calc(100vh + ${dist}px)`;
        onScroll();
      };
      const setActive = (p) => {
        const i = clamp(Math.round(p * (stops.length - 1)), 0, stops.length - 1);
        counter.textContent = String(i + 1).padStart(2, "0");
        stops.forEach((s, k) => s.classList.toggle("is-near", k === i));
      };
      const onScroll = () => {
        if (staticMode) return;
        const r = root.getBoundingClientRect();
        const p = clamp(-r.top / Math.max(1, r.height - window.innerHeight), 0, 1);
        track.style.transform = `translate3d(${-dist * p}px,0,0)`;
        bar.style.transform = `scaleX(${p})`;
        path.style.strokeDashoffset = len * (1 - Math.min(1, p * 1.05 + 0.08));
        setActive(p);
      };
      viewport.addEventListener("scroll", () => {
        if (!staticMode) return;
        const p = viewport.scrollLeft / Math.max(1, viewport.scrollWidth - viewport.clientWidth);
        bar.style.transform = `scaleX(${p})`; setActive(p);
      }, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", layout);
      $$("img", track).forEach((img) => img.addEventListener("load", layout, { once: true }));
      layout();
    }
  };

  /* =================================================================
     3. 누들 드로잉 (silk) — 그리는 대로 면발이 흘러가요
     ================================================================= */
  const silk = {
    html(a, H) {
      const c = a.silk || {};
      const colors = c.colors || [{ name: "곤드레", value: "#ceff3b" }, { name: "메밀", value: "#f4f1e2" }, { name: "놋그릇", value: "#e3b55b" }];
      return (
        `<section class="fx fx-silk" data-fx="silk">` +
        `<div class="fx__head"><p class="fx__eyebrow">NOODLE DRAWING</p><h2 class="fx__title">${H.esc(c.title || "손끝으로, 면 뽑기")}<span class="dot">.</span></h2>` +
        `<p class="fx__hint">${H.esc(c.hint || "화면에 그림을 그려 보세요. 그리는 대로 면발이 대칭으로 흘러가요.")}</p></div>` +
        `<div class="silk__stage"><canvas class="silk__canvas" aria-label="면발 드로잉 캔버스. 마우스나 손가락으로 그려 보세요."></canvas><p class="silk__wait">여기에 그려 보세요</p></div>` +
        `<div class="silk__tools" role="toolbar" aria-label="드로잉 도구">` +
        `<div class="silk__group"><span>면발 색</span>${colors.map((x, i) => `<button type="button" class="chip${i ? "" : " is-on"}" data-color="${H.esc(x.value)}" aria-pressed="${!i}"><i style="background:${H.esc(x.value)}"></i>${H.esc(x.name)}</button>`).join("")}</div>` +
        `<div class="silk__group"><span>대칭</span><button type="button" class="chip" data-sym="1" aria-pressed="false">없음</button><button type="button" class="chip" data-sym="2" aria-pressed="false">거울</button><button type="button" class="chip is-on" data-sym="6" aria-pressed="true">만화경</button></div>` +
        `<div class="silk__group silk__group--end"><button type="button" class="btn" data-act="clear">다시 그리기</button><button type="button" class="btn btn--ink" data-act="save">그림 저장</button></div>` +
        `</div></section>`
      );
    },
    mount(root) {
      const stage = $(".silk__stage", root), cv = $("canvas", root), ctx = cv.getContext("2d");
      const BG = "#171916";
      let W = 0, Hh = 0, dpr = 1, color = "#ceff3b", sym = 6, travel = 0, touched = false, demoId = 0;
      const resize = () => {
        const snap = W ? cv.toDataURL() : null;
        dpr = Math.min(2, window.devicePixelRatio || 1);
        W = stage.clientWidth; Hh = stage.clientHeight;
        cv.width = W * dpr; cv.height = Hh * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = BG; ctx.fillRect(0, 0, W, Hh);
        if (snap) { const im = new Image(); im.onload = () => ctx.drawImage(im, 0, 0, W, Hh); im.src = snap; }
      };
      const rgba = (hex, al) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${al})`; };
      const strands = (a, b) => {
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
        if (d < 0.5) return;
        const nx = -dy / d, ny = dx / d, steps = Math.ceil(d / 2), S = 5;
        for (let i = 0; i < S; i++) {
          const base = (i - (S - 1) / 2) * 4.2;
          ctx.beginPath();
          for (let s = 0; s <= steps; s++) {
            const t = s / steps, ph = (travel + d * t) * 0.09 + i * 1.3;
            const off = base + Math.sin(ph) * (3.5 + i * 0.6);
            const x = a.x + dx * t + nx * off, y = a.y + dy * t + ny * off;
            s ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
          }
          ctx.stroke();
        }
        travel += d;
      };
      const seg = (a, b) => {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = rgba(color, 0.16);
        ctx.lineWidth = 1.3; ctx.lineCap = "round";
        const cx = W / 2, cy = Hh / 2;
        const pass = (mirror) => {
          for (let k = 0; k < (sym === 2 ? 1 : sym); k++) {
            ctx.save();
            ctx.translate(cx, cy); ctx.rotate((Math.PI * 2 * k) / (sym === 2 ? 1 : sym));
            if (mirror) ctx.scale(-1, 1);
            ctx.translate(-cx, -cy);
            const t0 = travel; strands(a, b); travel = t0;
            ctx.restore();
          }
        };
        pass(false);
        if (sym > 1) pass(true);
        travel += Math.hypot(b.x - a.x, b.y - a.y);
        ctx.restore();
      };
      let last = null;
      const pt = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
      const stopDemo = () => { touched = true; cancelAnimationFrame(demoId); stage.classList.add("is-touched"); };
      cv.addEventListener("pointerdown", (e) => { stopDemo(); cv.setPointerCapture(e.pointerId); last = pt(e); e.preventDefault(); });
      cv.addEventListener("pointermove", (e) => { if (!last) return; const p = pt(e); seg(last, p); last = p; });
      const end = () => { last = null; };
      cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end); cv.addEventListener("pointerleave", end);
      cv.style.touchAction = "none";

      const press = (sel, btn) => { $$(sel, root).forEach((b) => { b.classList.toggle("is-on", b === btn); b.setAttribute("aria-pressed", String(b === btn)); }); };
      $$("[data-color]", root).forEach((b) => b.addEventListener("click", () => { color = b.dataset.color; press("[data-color]", b); }));
      $$("[data-sym]", root).forEach((b) => b.addEventListener("click", () => { sym = Number(b.dataset.sym); press("[data-sym]", b); }));
      $("[data-act=clear]", root).addEventListener("click", () => { stopDemo(); ctx.fillStyle = BG; ctx.fillRect(0, 0, W, Hh); });
      $("[data-act=save]", root).addEventListener("click", () => {
        const out = document.createElement("canvas");
        out.width = cv.width; out.height = cv.height;
        const o = out.getContext("2d");
        o.drawImage(cv, 0, 0);
        o.scale(dpr, dpr);
        o.fillStyle = "#ceff3b"; o.font = "700 18px Arial, sans-serif"; o.textAlign = "right";
        o.fillText("NOGOK✳ NOODLE DRAWING", W - 20, Hh - 20);
        download(out.toDataURL("image/png"), "nogok-noodle-drawing.png");
      });

      resize();
      let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
      // 처음엔 혼자 조금 그려 두기
      if (!REDUCED) whenVisible(stage, () => {
        let t = 0, prev = null;
        const step = () => {
          if (touched || t > 260) return;
          const p = { x: W / 2 + Math.sin(t * 0.045) * W * 0.18 + Math.cos(t * 0.11) * 30, y: Hh / 2 + Math.cos(t * 0.06) * Hh * 0.22 };
          if (prev) seg(prev, p);
          prev = p; t++;
          demoId = requestAnimationFrame(step);
        };
        step();
      }, "-20% 0px");
    }
  };

  /* =================================================================
     4. 한 그릇 빌더 (builder)
     ================================================================= */
  const builder = {
    html(a, H) {
      const B = a.builder || {};
      const steps = B.steps || [];
      const stepHTML = steps.map((s, i) =>
        `<fieldset class="bd__step"><legend><span>${String(i + 1).padStart(2, "0")}</span>${H.esc(s.label)}${s.multi ? `<small>여러 개 고를 수 있어요</small>` : ""}</legend>` +
        `<div class="bd__opts">${(s.options || []).map((o, k) =>
          `<label class="bd__opt"><input type="${s.multi ? "checkbox" : "radio"}" name="bd-${H.esc(s.key)}" value="${H.esc(o.id)}"${(s.multi ? (s.defaults || []).includes(o.id) : k === 0) ? " checked" : ""}>` +
          `<span><b>${H.esc(o.name)}</b>${o.note ? `<small>${H.rich(o.note)}</small>` : ""}</span></label>`).join("")}</div></fieldset>`).join("");
      return (
        `<section class="fx fx-bd" data-fx="builder">` +
        `<div class="fx__head"><p class="fx__eyebrow">TABLE CLUB · BOWL BUILDER</p><h2 class="fx__title">${H.esc(B.title || "나만의 한 그릇 만들기")}<span class="dot">.</span></h2>` +
        `<p class="fx__hint">${H.esc(B.hint || "고르는 대로 그릇이 바로 채워져요.")}</p></div>` +
        `<div class="bd__wrap"><form class="bd__form" onsubmit="return false">${stepHTML}</form>` +
        `<div class="bd__result"><div class="bd__bowl" aria-live="polite"></div>` +
        `<div class="bd__card"><p class="bd__eyebrow">GOOD TASTE, GOOD CHOICE</p><h3 class="bd__heading">나의 한 그릇.</h3><p class="bd__name"></p>` +
        `<ul class="bd__need"></ul><p class="bd__note">${H.rich(B.note || "고명은 상품에 들어 있지 않아요. 집에 있는 재료로 준비해 주세요.")}</p>` +
        `<div class="bd__btns"><button type="button" class="btn btn--ink" data-act="save">이미지로 저장</button><button type="button" class="btn" data-act="reset">처음부터</button></div></div></div></div>` +
        `</section>`
      );
    },
    mount(root, a, H) {
      const B = a.builder || {};
      const steps = B.steps || [];
      const form = $(".bd__form", root), bowlBox = $(".bd__bowl", root);
      const nameEl = $(".bd__name", root), needEl = $(".bd__need", root);
      const pick = (key) => {
        const s = steps.find((x) => x.key === key);
        if (!s) return s;
        const vals = $$(`input[name="bd-${key}"]:checked`, form).map((i) => i.value);
        return s.multi ? vals.map((v) => s.options.find((o) => o.id === v)).filter(Boolean) : s.options.find((o) => o.id === vals[0]);
      };
      let prevTops = [];
      const render = () => {
        const noodle = pick("noodle") || {}, broth = pick("broth") || {}, tops = pick("topping") || [], bowl = pick("bowl") || {};
        const ts = tops.map((t) => t.art || t.id);
        bowlBox.innerHTML = ART.bowl({ noodle: noodle.art || noodle.id, broth: broth.art || broth.id, toppings: ts, bowl: bowl.art || bowl.id });
        // 새로 올린 고명만 톡 튀어나오게
        const added = ts.filter((t) => !prevTops.includes(t));
        $$(".bw-top", bowlBox).forEach((g, i) => { if (added.includes(ts[i])) g.classList.add("is-new"); });
        prevTops = ts;
        const lead = tops.length ? `${tops.map((t) => t.short || t.name).join("·")} 올린` : "고명 없이 담백한";
        nameEl.innerHTML = `${H.esc(lead)} ${H.esc(noodle.name || "")}<br><span>${H.esc(broth.phrase || broth.name || "")}, ${H.esc(bowl.phrase || bowl.name || "")}</span>`;
        const need = [noodle, broth].filter((o) => o && o.product).map((o) => H.product(o.product)).filter(Boolean);
        needEl.innerHTML = need.map((p) => `<li><a href="shop.html#${H.esc(p.id)}"><span>필요한 것</span>${H.esc(p.name)}<i aria-hidden="true">→</i></a></li>`).join("") +
          (tops.length ? `<li class="bd__home"><span>집에서 준비</span>${H.esc(tops.map((t) => t.name).join(", "))}</li>` : "");
        // 고를 수 있는 고명 수 제한
        const tStep = steps.find((x) => x.key === "topping");
        if (tStep && tStep.max) {
          const boxes = $$(`input[name="bd-topping"]`, form);
          const n = boxes.filter((b) => b.checked).length;
          boxes.forEach((b) => (b.disabled = !b.checked && n >= tStep.max));
        }
      };
      form.addEventListener("change", render);
      $("[data-act=reset]", root).addEventListener("click", () => { form.reset(); prevTops = []; render(); });
      $("[data-act=save]", root).addEventListener("click", () => {
        const svg = $("svg", bowlBox);
        const xml = new XMLSerializer().serializeToString(svg);
        const img = new Image();
        img.onload = () => {
          const c = document.createElement("canvas");
          c.width = 1080; c.height = 1350;
          const x = c.getContext("2d");
          x.fillStyle = "#ceff3b"; x.fillRect(0, 0, 1080, 1350);
          x.drawImage(img, 90, 230, 900, 900);
          x.fillStyle = "#171916"; x.font = "700 64px Arial, sans-serif"; x.fillText("MY BOWL.", 80, 140);
          x.font = "600 34px Pretendard, sans-serif";
          x.fillText(nameEl.textContent.replace(/\s+/g, " ").trim(), 80, 1230);
          x.font = "700 28px Arial, sans-serif"; x.textAlign = "right"; x.fillText("NOGOK✳", 1000, 140);
          download(c.toDataURL("image/png"), "nogok-my-bowl.png");
        };
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
      });
      render();
    }
  };

  /* =================================================================
     5. 후루룩 사운드 (sound) — 키를 누르면 소리 + 그림
     ================================================================= */
  const SOUNDS = (function () {
    let ac = null, noise = null, master = null;
    const ctx = () => {
      if (!ac) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        ac = new C();
        master = ac.createGain(); master.gain.value = 0.7; master.connect(ac.destination);
        noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
        const d = noise.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ac.state === "suspended") ac.resume();
      return ac;
    };
    const env = (g, t, a, peak, dec) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); };
    const noiseSrc = (c) => { const s = c.createBufferSource(); s.buffer = noise; s.loop = true; return s; };
    const tone = (c, type, f, t, a, peak, dec) => { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); env(g, t, a, peak, dec); o.connect(g).connect(master); o.start(t); o.stop(t + a + dec + 0.05); return o; };
    const lib = {
      slurp(c, t) {
        const s = noiseSrc(c), f = c.createBiquadFilter(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
        f.type = "bandpass"; f.Q.value = 7; f.frequency.setValueAtTime(380, t); f.frequency.exponentialRampToValueAtTime(2600, t + 0.5);
        lfo.frequency.value = 17; lg.gain.value = 260; lfo.connect(lg).connect(f.frequency);
        env(g, t, 0.04, 0.9, 0.55);
        s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + 0.65); lfo.start(t); lfo.stop(t + 0.65);
      },
      clink(c, t) { [2800, 3720, 4510].forEach((f, i) => tone(c, "sine", f, t + i * 0.075, 0.003, 0.28, 0.32)); },
      pour(c, t) {
        const s = noiseSrc(c), f = c.createBiquadFilter(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
        f.type = "bandpass"; f.Q.value = 3; f.frequency.value = 700;
        lfo.frequency.value = 7; lg.gain.value = 380; lfo.connect(lg).connect(f.frequency);
        env(g, t, 0.08, 0.5, 0.95);
        s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + 1.1); lfo.start(t); lfo.stop(t + 1.1);
      },
      tap(c, t) {
        [0, 0.1].forEach((d) => {
          const s = noiseSrc(c), f = c.createBiquadFilter(), g = c.createGain();
          f.type = "highpass"; f.frequency.value = 1800; env(g, t + d, 0.001, 0.8, 0.05);
          s.connect(f).connect(g).connect(master); s.start(t + d); s.stop(t + d + 0.08);
          tone(c, "triangle", 1650, t + d, 0.001, 0.25, 0.06);
        });
      },
      ding(c, t) {
        const car = c.createOscillator(), mod = c.createOscillator(), mg = c.createGain(), g = c.createGain();
        car.frequency.value = 620; mod.frequency.value = 620 * 1.41;
        mg.gain.setValueAtTime(900, t); mg.gain.exponentialRampToValueAtTime(5, t + 1.6);
        mod.connect(mg).connect(car.frequency); env(g, t, 0.004, 0.35, 1.9);
        car.connect(g).connect(master); car.start(t); mod.start(t); car.stop(t + 2); mod.stop(t + 2);
      },
      crunch(c, t) {
        for (let i = 0; i < 7; i++) {
          const d = i * 0.035 + Math.random() * 0.02;
          const s = noiseSrc(c), f = c.createBiquadFilter(), g = c.createGain();
          f.type = "bandpass"; f.frequency.value = 2400 + Math.random() * 2400; f.Q.value = 2;
          env(g, t + d, 0.001, 0.7, 0.03);
          s.connect(f).connect(g).connect(master); s.start(t + d); s.stop(t + d + 0.05);
        }
      },
      sip(c, t) {
        const s = noiseSrc(c), f = c.createBiquadFilter(), g = c.createGain();
        f.type = "highpass"; f.frequency.setValueAtTime(5200, t); f.frequency.linearRampToValueAtTime(3000, t + 0.45);
        env(g, t, 0.25, 0.32, 0.2);
        s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + 0.5);
      },
      ahh(c, t) {
        const o = c.createOscillator(), g = c.createGain();
        o.type = "sawtooth"; o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(150, t + 0.7);
        const f1n = c.createBiquadFilter(), f2n = c.createBiquadFilter(), mix = c.createGain();
        f1n.type = "bandpass"; f1n.frequency.value = 820; f1n.Q.value = 6;
        f2n.type = "bandpass"; f2n.frequency.value = 1250; f2n.Q.value = 7;
        env(g, t, 0.06, 0.6, 0.7);
        o.connect(g); g.connect(f1n).connect(mix); g.connect(f2n).connect(mix); mix.connect(master);
        o.start(t); o.stop(t + 0.85);
      }
    };
    return { play(name) { const c = ctx(); if (!c || !lib[name]) return; lib[name](c, c.currentTime + 0.01); } };
  })();

  const sound = {
    DEFAULT_PADS: [
      { key: "A", sound: "slurp", word: "후루룩!", shape: "noodle" },
      { key: "S", sound: "clink", word: "달그락", shape: "ice" },
      { key: "D", sound: "pour", word: "쪼르륵", shape: "drops" },
      { key: "F", sound: "tap", word: "탁!", shape: "sticks" },
      { key: "J", sound: "ding", word: "땡~", shape: "rings" },
      { key: "K", sound: "crunch", word: "아삭", shape: "confetti" },
      { key: "L", sound: "sip", word: "쓰읍", shape: "wave" },
      { key: ";", sound: "ahh", word: "캬~", shape: "burst" }
    ],
    html(a, H) {
      const pads = (a.pads && a.pads.length ? a.pads : sound.DEFAULT_PADS);
      return (
        `<section class="fx fx-snd" data-fx="sound">` +
        `<div class="fx__head"><p class="fx__eyebrow">SLURP PAD</p><h2 class="fx__title">${H.esc(a.fxTitle || "귀로 먹는 한 그릇")}<span class="dot">.</span></h2>` +
        `<p class="fx__hint">${H.esc(a.fxHint || "키보드 A S D F J K L ; 를 누르거나, 아래 버튼을 눌러 보세요. 스페이스바는 배경색 바꾸기. (소리가 나요)")}</p></div>` +
        `<div class="snd__stage"><canvas class="snd__canvas" aria-hidden="true"></canvas><div class="snd__words" aria-live="polite"></div><p class="snd__wait">눌러서 소리 내기</p></div>` +
        `<div class="snd__pads">${pads.map((p) => `<button type="button" class="snd__pad" data-sound="${H.esc(p.sound)}" data-word="${H.esc(p.word)}" data-shape="${H.esc(p.shape)}" data-key="${H.esc(p.key)}"><kbd>${H.esc(p.key)}</kbd><span>${H.esc(p.word)}</span></button>`).join("")}</div>` +
        `<div class="snd__bar"><button type="button" class="btn btn--ink" data-act="demo">자동 연주</button><span class="snd__note">소리는 모두 코드로 만든 효과음이에요.</span></div>` +
        `</section>`
      );
    },
    mount(root) {
      const stage = $(".snd__stage", root), cv = $("canvas", root), ctx = cv.getContext("2d"), words = $(".snd__words", root);
      const COLORS = ["#ceff3b", "#f9f9f4", "#6b921c", "#e3b55b", "#d2d5cc"];
      const BGS = ["#171916", "#6b921c", "#2b2f26"];
      let bg = 0, W = 0, Hh = 0, fx = [], raf = 0, active = false, demoTimer = 0;
      const resize = () => { const d = Math.min(2, window.devicePixelRatio || 1); W = stage.clientWidth; Hh = stage.clientHeight; cv.width = W * d; cv.height = Hh * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
      const R = Math.random;
      const make = (shape) => {
        const col = COLORS[Math.floor(R() * COLORS.length)], x = W * (0.2 + R() * 0.6), y = Hh * (0.25 + R() * 0.5), born = performance.now();
        const parts = Array.from({ length: shape === "confetti" ? 34 : 14 }, () => ({ a: R() * Math.PI * 2, v: 2 + R() * 6, s: 6 + R() * 14, r: R() * 6 }));
        return { shape, col, x, y, born, life: shape === "rings" ? 1600 : 1100, parts };
      };
      const draw = (e, t) => {
        const p = clamp((t - e.born) / e.life, 0, 1), ease = 1 - Math.pow(1 - p, 3);
        ctx.save(); ctx.globalAlpha = 1 - p; ctx.strokeStyle = e.col; ctx.fillStyle = e.col; ctx.lineCap = "round";
        if (e.shape === "noodle") {
          ctx.lineWidth = 6;
          for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let i = 0; i <= 60; i++) { const xx = -40 + (W + 80) * (i / 60) * ease; const yy = e.y + k * 16 + Math.sin(i * 0.5 + t * 0.01 + k) * 18; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
        } else if (e.shape === "ice") {
          e.parts.forEach((q) => { const d = q.v * 40 * ease; ctx.save(); ctx.translate(e.x + Math.cos(q.a) * d, e.y + Math.sin(q.a) * d); ctx.rotate(q.r + p * 3); ctx.lineWidth = 3; ctx.strokeRect(-q.s / 2, -q.s / 2, q.s * 1.6, q.s * 1.6); ctx.restore(); });
        } else if (e.shape === "drops") {
          e.parts.forEach((q, i) => { const xx = e.x + (i - 7) * 18, yy = e.y - 120 + ease * (180 + q.v * 30); ctx.beginPath(); ctx.ellipse(xx, yy, 6, 11, 0, 0, Math.PI * 2); ctx.fill(); });
        } else if (e.shape === "sticks") {
          ctx.lineWidth = 10; const L = 160 + 120 * ease;
          [-0.5, 0.5].forEach((s) => { ctx.beginPath(); ctx.moveTo(e.x - Math.cos(s) * L / 2, e.y - Math.sin(s) * L / 2 * (1 - ease)); ctx.lineTo(e.x + Math.cos(s) * L / 2, e.y + Math.sin(s) * L / 2); ctx.stroke(); });
        } else if (e.shape === "rings") {
          ctx.lineWidth = 4; for (let k = 0; k < 4; k++) { const rr = (ease * 260 - k * 34); if (rr > 0) { ctx.beginPath(); ctx.arc(e.x, e.y, rr, 0, Math.PI * 2); ctx.stroke(); } }
        } else if (e.shape === "confetti") {
          e.parts.forEach((q) => { const d = q.v * 55 * ease; ctx.save(); ctx.translate(e.x + Math.cos(q.a) * d, e.y + Math.sin(q.a) * d + ease * 60); ctx.rotate(q.r + p * 8); ctx.fillRect(-q.s / 3, -q.s / 6, q.s / 1.5, q.s / 3); ctx.restore(); });
        } else if (e.shape === "wave") {
          ctx.lineWidth = 3; for (let k = 0; k < 5; k++) { ctx.beginPath(); for (let i = 0; i <= 80; i++) { const xx = W * i / 80, yy = Hh / 2 + (k - 2) * 26 + Math.sin(i * 0.25 + p * 12 + k) * 30 * (1 - p); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
        } else {
          e.parts.forEach((q) => { const d = 40 + q.v * 40 * ease; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(e.x + Math.cos(q.a) * d * 0.4, e.y + Math.sin(q.a) * d * 0.4); ctx.lineTo(e.x + Math.cos(q.a) * d, e.y + Math.sin(q.a) * d); ctx.stroke(); });
        }
        ctx.restore();
        return p < 1;
      };
      const loop = (t) => {
        ctx.fillStyle = BGS[bg]; ctx.fillRect(0, 0, W, Hh);
        fx = fx.filter((e) => draw(e, t));
        raf = fx.length ? requestAnimationFrame(loop) : 0;
      };
      const hit = (btn) => {
        if (!btn) return;
        if (!active) { active = true; stage.classList.add("is-active"); }
        SOUNDS.play(btn.dataset.sound);
        if (!REDUCED) { fx.push(make(btn.dataset.shape)); if (!raf) raf = requestAnimationFrame(loop); }
        const w = document.createElement("span");
        w.className = "snd__word"; w.textContent = btn.dataset.word;
        w.style.left = 15 + Math.random() * 60 + "%"; w.style.top = 20 + Math.random() * 50 + "%";
        words.appendChild(w); setTimeout(() => w.remove(), 1000);
        btn.classList.add("is-hit"); setTimeout(() => btn.classList.remove("is-hit"), 140);
      };
      const pads = $$(".snd__pad", root);
      pads.forEach((b) => b.addEventListener("click", () => hit(b)));
      // 화면에 보일 때만 키보드 반응
      let inView = false;
      if ("IntersectionObserver" in window) new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { threshold: 0.3 }).observe(stage);
      document.addEventListener("keydown", (e) => {
        if (!inView || e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return;
        if (e.code === "Space") { if (!active) return; e.preventDefault(); bg = (bg + 1) % BGS.length; stage.style.background = BGS[bg]; if (!raf) { ctx.fillStyle = BGS[bg]; ctx.fillRect(0, 0, W, Hh); } return; }
        const b = pads.find((p) => p.dataset.key.toLowerCase() === e.key.toLowerCase());
        if (b) { e.preventDefault(); hit(b); }
      });
      const demoBtn = $("[data-act=demo]", root);
      demoBtn.addEventListener("click", () => {
        if (demoTimer) { clearInterval(demoTimer); demoTimer = 0; demoBtn.textContent = "자동 연주"; return; }
        const seq = [3, 3, 0, 1, 3, 3, 4, 5, 3, 3, 0, 2, 6, 7];
        let i = 0;
        demoBtn.textContent = "멈추기";
        demoTimer = setInterval(() => { hit(pads[seq[i % seq.length] % pads.length]); i++; if (i >= seq.length * 2) { clearInterval(demoTimer); demoTimer = 0; demoBtn.textContent = "자동 연주"; } }, 260);
      });
      resize(); ctx.fillStyle = BGS[0]; ctx.fillRect(0, 0, W, Hh);
      window.addEventListener("resize", () => { resize(); ctx.fillStyle = BGS[bg]; ctx.fillRect(0, 0, W, Hh); });
    }
  };

  /* =================================================================
     6. 긁어 보기 (scratch)
     ================================================================= */
  const scratch = {
    html(a, H) {
      const s = a.scratch || {};
      return (
        `<section class="fx fx-sc" data-fx="scratch">` +
        `<div class="fx__head"><p class="fx__eyebrow">${H.esc(s.eyebrow || "SCRATCH CARD")}</p><h2 class="fx__title">${H.esc(s.title || "긁어서 확인하세요")}<span class="dot">.</span></h2>` +
        `<p class="fx__hint">${H.esc(s.hint || "마우스나 손가락으로 은박을 긁어 보세요.")}</p></div>` +
        `<div class="sc__card"><div class="sc__prize">` +
        `<p class="sc__kicker">${H.esc(s.kicker || "")}</p><div class="sc__art">${ART.plant(s.drawing || "eosuri", { fill: "rgba(107,146,28,.28)" })}</div>` +
        `<p class="sc__name">${H.rich(s.name || "")}</p><p class="sc__latin"><i>${H.esc(s.latin || "")}</i></p><p class="sc__line">${H.rich(s.line || "")}</p></div>` +
        `<canvas class="sc__foil" aria-hidden="true"></canvas><div class="sc__burst" aria-hidden="true"></div></div>` +
        `<p class="sc__skip"><button type="button" class="btn" data-act="reveal">긁지 않고 바로 보기</button></p>` +
        `<div class="sc__after" hidden>${H.blocks(a.reveal || [])}</div>` +
        `</section>`
      );
    },
    mount(root, a) {
      const card = $(".sc__card", root), cv = $(".sc__foil", root), ctx = cv.getContext("2d"), after = $(".sc__after", root), skip = $(".sc__skip", root);
      let W = 0, Hh = 0, done = false, last = null, moves = 0;
      const paint = () => {
        const d = Math.min(2, window.devicePixelRatio || 1);
        W = card.clientWidth; Hh = card.clientHeight;
        cv.width = W * d; cv.height = Hh * d; ctx.setTransform(d, 0, 0, d, 0, 0);
        const g = ctx.createLinearGradient(0, 0, W, Hh);
        g.addColorStop(0, "#b9c2a6"); g.addColorStop(0.35, "#eef2e2"); g.addColorStop(0.55, "#a9b394"); g.addColorStop(0.8, "#e1e6d3"); g.addColorStop(1, "#9aa585");
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, Hh);
        ctx.fillStyle = "rgba(23,25,22,.18)"; ctx.font = "700 22px Arial, sans-serif";
        for (let y = 30; y < Hh; y += 46) for (let x = (y / 46) % 2 ? 10 : 34; x < W; x += 52) ctx.fillText("✳", x, y);
        ctx.fillStyle = "#171916"; ctx.textAlign = "center";
        ctx.font = "700 " + Math.round(W * 0.11) + "px Arial, sans-serif"; ctx.fillText("NEXT?", W / 2, Hh * 0.46);
        ctx.font = "700 " + Math.round(W * 0.045) + "px Pretendard, sans-serif"; ctx.fillText((a.scratch && a.scratch.cover) || "여기를 긁어 보세요", W / 2, Hh * 0.56);
        ctx.textAlign = "start";
      };
      const pt = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
      const scrape = (p) => {
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 46; ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.beginPath(); ctx.moveTo((last || p).x, (last || p).y); ctx.lineTo(p.x, p.y); ctx.stroke();
        last = p;
        if (++moves % 12 === 0) check();
      };
      const check = () => {
        const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
        let clear = 0, total = 0;
        for (let i = 3; i < d.length; i += 4 * 24) { total++; if (d[i] < 40) clear++; }
        if (clear / total > 0.42) reveal();
      };
      const reveal = () => {
        if (done) return;
        done = true;
        cv.classList.add("is-gone"); skip.hidden = true;
        after.hidden = false;
        requestAnimationFrame(() => after.classList.add("is-in"));
        if (!REDUCED) {
          const burst = $(".sc__burst", root);
          for (let i = 0; i < 26; i++) {
            const leaf = document.createElement("i");
            leaf.style.setProperty("--x", (Math.random() * 2 - 1) * 260 + "px");
            leaf.style.setProperty("--y", -(80 + Math.random() * 260) + "px");
            leaf.style.setProperty("--r", Math.random() * 540 + "deg");
            leaf.style.background = ["#ceff3b", "#6b921c", "#f9f9f4"][i % 3];
            burst.appendChild(leaf);
          }
          setTimeout(() => (burst.innerHTML = ""), 1600);
        }
      };
      cv.addEventListener("pointerdown", (e) => { if (done) return; cv.setPointerCapture(e.pointerId); last = null; scrape(pt(e)); e.preventDefault(); });
      cv.addEventListener("pointermove", (e) => { if (done || !last) return; scrape(pt(e)); });
      const end = () => { if (last && !done) check(); last = null; };
      cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
      cv.style.touchAction = "none";
      $("[data-act=reveal]", root).addEventListener("click", reveal);
      paint();
      window.addEventListener("resize", () => { if (!done) paint(); });
    }
  };

  /* =================================================================
     7. 숫자 스토리 (scrolly)
     ================================================================= */
  const scrolly = {
    html(a, H) {
      const steps = a.steps || [];
      return (
        `<section class="fx fx-sy" data-fx="scrolly">` +
        `<div class="sy__graphic"><div class="sy__inner"><p class="sy__label"></p><p class="sy__num"><b>0</b><span></span></p><div class="sy__viz"></div></div></div>` +
        `<div class="sy__steps">${steps.map((s, i) =>
          `<div class="sy__step" data-i="${i}"><div class="sy__card"><p class="sy__k">${String(i + 1).padStart(2, "0")} / ${String(steps.length).padStart(2, "0")}</p>` +
          `<h3>${H.rich(s.label || "")}</h3><p>${H.para(s.text || "")}</p>${s.note ? `<small>${H.rich(s.note)}</small>` : ""}</div></div>`).join("")}</div>` +
        `</section>`
      );
    },
    mount(root, a, H) {
      const steps = a.steps || [];
      const numB = $(".sy__num b", root), unitEl = $(".sy__num span", root), label = $(".sy__label", root), viz = $(".sy__viz", root);
      let shown = 0, cur = -1, raf = 0;
      const count = (to) => {
        cancelAnimationFrame(raf);
        const from = shown, t0 = performance.now(), dur = REDUCED ? 0 : 900;
        const tick = (t) => {
          const p = dur ? clamp((t - t0) / dur, 0, 1) : 1;
          shown = from + (to - from) * (1 - Math.pow(1 - p, 3));
          numB.textContent = Math.round(shown).toLocaleString("ko-KR");
          if (p < 1) raf = requestAnimationFrame(tick); else shown = to;
        };
        raf = requestAnimationFrame(tick);
      };
      const VIZ = {
        ticks(s) {
          const total = s.total || s.value, lit = s.lit || 0, base = s.base || 0;
          let h = `<div class="sy-ticks" style="--n:${total}">`;
          for (let i = 0; i < total; i++) h += `<i class="${i < base ? "is-base" : i < base + (lit || s.value) ? "is-lit" : ""}" style="--d:${i * 18}ms"></i>`;
          return h + `</div><p class="sy-legend">${H.rich(s.legend || "")}</p>`;
        },
        field(s) {
          // 표준 축구장(105×68m) 위에 밭 넓이 겹쳐 보기
          const ratio = s.ratio || 1.39;
          return `<svg class="sy-field" viewBox="0 0 460 180" aria-hidden="true">` +
            `<rect class="sy-field__farm" x="10" y="20" width="${f1(210 * ratio)}" height="136" rx="4"/>` +
            [10, 230].map((x) => `<g class="sy-field__pitch" transform="translate(${x} 20)"><rect width="210" height="136" rx="2"/><line x1="105" y1="0" x2="105" y2="136"/><circle cx="105" cy="68" r="18"/><rect x="0" y="38" width="26" height="60"/><rect x="184" y="38" width="26" height="60"/></g>`).join("") +
            `</svg><p class="sy-legend">${H.rich(s.legend || "")}</p>`;
        },
        months(s) {
          const lit = s.months || [], dim = s.dim || [];
          return `<ol class="sy-months">${Array.from({ length: 12 }, (_, i) => `<li class="${lit.includes(i + 1) ? "is-lit" : dim.includes(i + 1) ? "is-dim" : ""}" style="--d:${i * 40}ms"><b>${i + 1}</b><span>월</span></li>`).join("")}</ol><p class="sy-legend">${H.rich(s.legend || "")}</p>`;
        },
        leaves(s) {
          const names = s.names || [];
          return `<ul class="sy-leaves">${names.map((n, i) => `<li class="${i >= (s.lit || names.length) ? "is-soon" : ""}" style="--d:${i * 120}ms">${ART.plant(["gondre", "seungma", "eosuri"][i % 3], { fill: i >= (s.lit || names.length) ? "none" : "rgba(206,255,59,.35)", stroke: "#f9f9f4", flower: "#f9f9f4", accent: "#ceff3b" })}<span>${H.rich(n)}</span></li>`).join("")}</ul>`;
        },
        ripple(s) { return `<div class="sy-ripple" aria-hidden="true"><i></i><i></i><i></i><i></i><b>✳</b></div><p class="sy-legend">${H.rich(s.legend || "")}</p>`; }
      };
      const activate = (i) => {
        if (i === cur || !steps[i]) return;
        cur = i;
        const s = steps[i];
        label.innerHTML = H.rich(s.kicker || s.label || "");
        if (typeof s.value === "number") { root.classList.remove("is-word"); count(s.value); unitEl.textContent = s.unit || ""; }
        else { root.classList.add("is-word"); numB.textContent = s.big || ""; unitEl.textContent = s.unit || ""; shown = 0; }
        viz.innerHTML = (VIZ[s.viz] || (() => ""))(s);
        viz.classList.remove("is-in"); void viz.offsetWidth; viz.classList.add("is-in");
        $$(".sy__step", root).forEach((el, k) => el.classList.toggle("is-on", k === i));
      };
      const els = $$(".sy__step", root);
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((ents) => {
          ents.forEach((e) => { if (e.isIntersecting) activate(Number(e.target.dataset.i)); });
        }, { rootMargin: window.matchMedia("(max-width: 1023px)").matches ? "-66% 0px -14% 0px" : "-45% 0px -45% 0px" });
        els.forEach((el) => io.observe(el));
      }
      activate(0);
    }
  };

  /* =================================================================
     8. 계절 다이얼 (dial)
     ================================================================= */
  const dial = {
    html(a, H) {
      const D = a.dial || {};
      const seasons = D.seasons || [];
      const seasonOf = (m) => seasons.find((s) => (s.months || []).includes(m)) || {};
      let segs = "";
      for (let i = 0; i < 12; i++) {
        const m = i + 1, s = seasonOf(m);
        const a0 = (i * 30 - 15 - 90) * Math.PI / 180, a1 = (i * 30 + 15 - 90) * Math.PI / 180, R1 = 190, R0 = 118;
        const p = (r, ang) => `${f1(Math.cos(ang) * r)} ${f1(Math.sin(ang) * r)}`;
        const mid = (i * 30 - 90) * Math.PI / 180;
        segs += `<g class="dl__seg" data-m="${m}"><path d="M${p(R0, a0)} L${p(R1, a0)} A${R1} ${R1} 0 0 1 ${p(R1, a1)} L${p(R0, a1)} A${R0} ${R0} 0 0 0 ${p(R0, a0)} Z" fill="${H.esc(s.color || "#d2d5cc")}"/>` +
          `<text x="${f1(Math.cos(mid) * 154)}" y="${f1(Math.sin(mid) * 154)}" transform="rotate(${i * 30} ${f1(Math.cos(mid) * 154)} ${f1(Math.sin(mid) * 154)})" text-anchor="middle" dominant-baseline="central">${m}</text>` +
          ((D.marks || {})[m] ? `<circle cx="${f1(Math.cos(mid) * 128)}" cy="${f1(Math.sin(mid) * 128)}" r="3.5" class="dl__mark"/>` : "") + `</g>`;
      }
      const now = new Date().getMonth() + 1;
      return (
        `<section class="fx fx-dl" data-fx="dial">` +
        `<div class="fx__head"><p class="fx__eyebrow">SEASON DIAL</p><h2 class="fx__title">${H.esc(D.title || "돌려 보는 노곡의 1년")}<span class="dot">.</span></h2>` +
        `<p class="fx__hint">${H.esc(D.hint || "다이얼을 잡고 돌리거나, 버튼·방향키로 달을 바꿔 보세요.")}</p></div>` +
        `<div class="dl__wrap"><div class="dl__dialbox">` +
        `<div class="dl__pointer" aria-hidden="true"></div>` +
        `<svg class="dl__dial" viewBox="-200 -200 400 400" role="slider" tabindex="0" aria-label="달 고르기" aria-valuemin="1" aria-valuemax="12" aria-valuenow="${now}">` +
        `<circle r="192" class="dl__rim"/><g class="dl__rot">${segs}<circle r="112" class="dl__hub"/></g>` +
        `<g class="dl__center"><text class="dl__m" y="-6" text-anchor="middle">${now}</text><text class="dl__mu" y="34" text-anchor="middle">월</text></g></svg>` +
        `<div class="dl__btns"><button type="button" class="btn" data-step="-1" aria-label="이전 달">‹ 이전 달</button><button type="button" class="btn" data-step="1" aria-label="다음 달">다음 달 ›</button></div>` +
        `</div><div class="dl__panel" aria-live="polite"></div></div>` +
        `</section>`
      );
    },
    mount(root, a, H) {
      const D = a.dial || {};
      const seasons = D.seasons || [];
      const svg = $(".dl__dial", root), rot = $(".dl__rot", root), mEl = $(".dl__m", root), panel = $(".dl__panel", root);
      const seasonOf = (m) => seasons.find((s) => (s.months || []).includes(m)) || { name: "", title: "", text: "[확인 필요]" };
      const NOW = new Date().getMonth() + 1;
      let angle = -(NOW - 1) * 30, month = NOW, lastSeason = null;
      const norm = (deg) => ((Math.round(-deg / 30) % 12) + 12) % 12 + 1;
      const paintPanel = (m) => {
        const s = seasonOf(m);
        const note = (D.marks || {})[m];
        const head = `<p class="dl__season" style="--c:${H.esc(s.color || "#d2d5cc")}">${H.esc(s.name || "")}<span>${m}월${m === NOW ? " · NOW" : ""}</span></p>`;
        if (s !== lastSeason) {
          panel.innerHTML = head + `<div class="dl__body">` +
            (s.image ? H.media({ src: s.image, label: s.imageNote || "계절 사진", ratio: "3:2", cls: "dl__media", alt: s.title || "" }) : "") +
            `<h3 class="dl__title">${H.lines(s.title || "")}</h3><p class="dl__text">${H.para(s.text || "")}</p><p class="dl__note">${note ? H.rich(note) : ""}</p></div>`;
          lastSeason = s;
        } else {
          $(".dl__season", panel).outerHTML = head;
          $(".dl__note", panel).innerHTML = note ? H.rich(note) : "";
        }
      };
      const apply = (snap) => {
        if (snap) angle = Math.round(angle / 30) * 30;
        rot.style.transition = snap && !REDUCED ? "transform .45s cubic-bezier(.2,.8,.2,1)" : "none";
        rot.style.transform = `rotate(${angle}deg)`;
        const m = norm(angle);
        if (m !== month || snap) {
          month = m; mEl.textContent = m; svg.setAttribute("aria-valuenow", m); svg.setAttribute("aria-valuetext", `${m}월 ${seasonOf(m).name || ""}`);
          $$(".dl__seg", root).forEach((g) => g.classList.toggle("is-on", Number(g.dataset.m) === m));
          paintPanel(m);
        }
      };
      const ang = (e) => { const r = svg.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
      let drag = null;
      svg.addEventListener("pointerdown", (e) => { svg.setPointerCapture(e.pointerId); drag = { a: ang(e), start: angle, moved: false }; e.preventDefault(); });
      svg.addEventListener("pointermove", (e) => {
        if (!drag) return;
        let d = ang(e) - drag.a; if (d > 180) d -= 360; if (d < -180) d += 360;
        if (Math.abs(d) > 2) drag.moved = true;
        angle = drag.start + d; apply(false);
      });
      const end = (e) => {
        if (!drag) return;
        if (!drag.moved) { const seg = e.target.closest && e.target.closest(".dl__seg"); if (seg) { const m = Number(seg.dataset.m); let target = -(m - 1) * 30; while (target - angle > 180) target -= 360; while (angle - target > 180) target += 360; angle = target; } }
        drag = null; apply(true);
      };
      svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
      svg.style.touchAction = "none";
      const step = (n) => { angle -= n * 30; apply(true); };
      $$("[data-step]", root).forEach((b) => b.addEventListener("click", () => step(Number(b.dataset.step))));
      svg.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); step(1); }
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); step(-1); }
      });
      apply(true);
    }
  };

  window.NogokFormats = { specimen, journey, silk, builder, sound, scratch, scrolly, dial, art: ART, sounds: SOUNDS, defaults: H0 };
})();
