/* =====================================================================
   NOGOK ✳ MAGAZINE — 화면을 그리는 코드 (main.js)
   ---------------------------------------------------------------------
   글·사진·카테고리·제품은 data/ 폴더에서 바꿔요. 이 파일은 평소엔 안 건드려도 돼요.
   ===================================================================== */
(function () {
  "use strict";

  const CFG = typeof CONFIG !== "undefined" ? CONFIG : null;
  const ARTS = typeof ARTICLES !== "undefined" ? ARTICLES : null;
  const PRODS = typeof PRODUCTS !== "undefined" ? PRODUCTS : null;
  const PAGE = document.body.getAttribute("data-page") || "index";
  const IS_LOCAL = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const main = $("#main");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ---------- 0. 데이터 파일 오류 안내 ---------- */
  if (!CFG || !ARTS || !PRODS) {
    const broken = [!CFG && "data/config.js", !PRODS && "data/products.js", !ARTS && "data/articles.js"].filter(Boolean);
    const details = (window.__dataErrors || []).filter((e) => !/Script error/i.test(e));
    if (main) {
      main.innerHTML =
        `<div class="notice"><h1>데이터 파일을 읽지 못했어요</h1><p>문제가 있는 파일: <strong>${broken.join(", ")}</strong></p>` +
        `<p>방금 고친 부분에서 확인해 보세요.</p><ul><li>항목 사이에 쉼표( , )가 빠지지 않았는지</li>` +
        `<li>큰따옴표( " )가 짝이 맞는지</li><li>{ } [ ] 괄호가 짝이 맞는지</li></ul>` +
        (details.length ? `<p>${details.map(esc).join("<br>")}</p>` : "") + `</div>`;
    }
    return;
  }

  const SITE = CFG.site || {};
  const CATS = CFG.categories || [];
  const COLORS = CFG.colors || {};
  const FEED = Object.assign({ slots: ["origin", "playlist", "legacy", "artwork"], issuesPerPage: 3, bannerEvery: 2, showEmptySlots: true }, CFG.feed || {});
  const params = new URLSearchParams(location.search);

  /* ---------- 1. 작은 도구 ---------- */
  const TODO = /\[[^\]]*(확인 필요|입력 필요)[^\]]*\]/g;
  const TODO_ONE = /(확인 필요|입력 필요)/;
  const rich = (s) => esc(s).replace(TODO, (m) => `<mark class="todo">${m}</mark>`);
  const para = (s) => rich(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
  const lines = (s) => rich(s).replace(/\n/g, "<br>");          // 제목: 줄바꿈 살리기
  const oneLine = (s) => rich(String(s || "").replace(/\s*\n\s*/g, " ")); // 카드 제목: 한 줄로
  const nums = (d) => String(d || "").match(/\d+/g) || [];
  const dateKey = (d) => { const [y = "0", m = "0", dd = "0"] = nums(d); return Number(y.padStart(4, "0") + m.padStart(2, "0") + dd.padStart(2, "0")); };
  const fmtDate = (d) => { const n = nums(d); return n.length >= 3 ? `${n[0]}. ${n[1].padStart(2, "0")}. ${n[2].padStart(2, "0")}` : String(d || ""); };
  const byNewest = (a, b) => dateKey(b.date) - dateKey(a.date);
  const cat = (id) => CATS.find((c) => c.id === id) || { id, name: id || "", en: "" };
  const articleUrl = (id) => `article.html?id=${encodeURIComponent(id)}`;
  const catUrl = (id) => `index.html?cat=${encodeURIComponent(id)}`;
  const DEFAULT_TYPES = {
    origin: { name: "면의 유래", en: "NOODLE ORIGIN" }, playlist: { name: "누들 플레이리스트", en: "NOODLE PLAYLIST" },
    legacy: { name: "면 레거시", en: "NOODLE LEGACY" }, artwork: { name: "면 아트워크", en: "NOODLE ARTWORK" },
    pamphlet: { name: "매거진 팜플렛", en: "MAGAZINE PAMPHLET" }, course: { name: "누들 로드", en: "NOODLE ROAD" },
    specimen: { name: "나물 도감", en: "SPECIMEN" }, journey: { name: "한 그릇 여정", en: "JOURNEY" },
    silk: { name: "누들 드로잉", en: "NOODLE DRAWING" }, builder: { name: "한 그릇 빌더", en: "BOWL BUILDER" },
    sound: { name: "후루룩 사운드", en: "SLURP PAD" }, scratch: { name: "긁어 보기", en: "SCRATCH" },
    scrolly: { name: "숫자 스토리", en: "BY THE NUMBERS" }, dial: { name: "계절 다이얼", en: "SEASON DIAL" }
  };
  const FX = window.NogokFormats || {};
  const isFx = (t) => !!(FX[t] && typeof FX[t].html === "function");
  const TYPES = Object.assign({}, DEFAULT_TYPES, CFG.types || {});
  const typeOf = (t) => TYPES[t] || { name: t || "", en: "" };
  const typeUrl = (t) => `index.html?type=${encodeURIComponent(t)}`;
  const vol = (no) => "VOL." + String(no).padStart(2, "0");
  const issueTitle = (no) => ((CFG.issues || []).find((x) => Number(x.no) === Number(no)) || {}).title || "";
  const hasIssue = (a) => a.issue !== undefined && a.issue !== null && a.issue !== "" && !isNaN(Number(a.issue));

  // 바탕색이 어두우면 글자를 밝게
  function isDark(hex) {
    const m = String(hex || "").trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (!m) return false;
    let h = m[1];
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16) / 255);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.45;
  }

  // 사진 불러오기 성공/실패 (HTML 속 onload / onerror)
  window.NG = {
    ok(img) { img.parentNode.classList.add("is-loaded"); },
    err(img) {
      const fb = img.getAttribute("data-fallback");
      if (fb) { img.removeAttribute("data-fallback"); img.src = fb; } else img.remove();
    },
    logo(img) { const b = img.parentNode; b.querySelector(".brand__text").hidden = true; img.hidden = false; }
  };

  /* 사진 자리: 파일이 있으면 사진, 없으면 회색 박스에 "자리 이름 비율 · 파일 이름" */
  function media({ src, fallback, label = "사진", ratio = "", cls = "", alt = "", natural = false, lazy = true }) {
    const file = src ? String(src).split("/").pop() : "";
    const fb = fallback && fallback !== src ? ` data-fallback="${esc(fallback)}"` : "";
    return (
      `<div class="media${natural ? " media--natural" : ""} ${cls}">` +
      `<div class="ph" aria-hidden="true"><b>${esc(label)}${ratio ? " " + esc(ratio) : ""}</b>${file ? `<span>${esc(file)}</span>` : ""}</div>` +
      (src ? `<img src="${esc(src)}"${fb} alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""} decoding="async" onload="NG.ok(this)" onerror="NG.err(this)">` : "") +
      `</div>`
    );
  }

  function avatarHTML(name) {
    const ed = (CFG.editors || {})[name] || {};
    const initial = String(name || "?").trim().slice(-1).toUpperCase();
    return (
      `<span class="avatar" aria-hidden="true">${esc(initial)}` +
      (ed.avatar ? `<img src="${esc(ed.avatar)}" alt="" loading="lazy" onerror="this.remove()">` : "") +
      `</span>`
    );
  }
  const bylineHTML = (name) => `<span class="byline">${avatarHTML(name)}<span class="byline__name">${rich(name)}</span></span>`;
  const imgOf = (a) => a.cover || a.thumbnail;

  /* ---------- 2. 상단 / 메뉴 / 푸터 ---------- */
  const BURGER = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>`;
  const CLOSE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>`;

  function brandHTML(light) {
    const file = light ? (SITE.logoLight || SITE.logo) : SITE.logo;
    return (
      `<a class="brand" href="index.html" aria-label="${esc(SITE.name)} 홈">` +
      `<span class="brand__text">${esc(SITE.wordmark || SITE.name)}</span>` +
      (file ? `<img src="${esc(file)}" alt="${esc(SITE.name)}" hidden onload="NG.logo(this)" onerror="this.remove()">` : "") +
      `</a>`
    );
  }

  function renderChrome(top, activeCat) {
    document.body.setAttribute("data-top", top);
    const typeLinks = Object.keys(TYPES).map((t) => `<a href="${typeUrl(t)}">${esc(typeOf(t).name)}</a>`).join("");
    const cats = CATS.map((c) =>
      `<a href="${catUrl(c.id)}"${activeCat === c.id ? ' aria-current="page"' : ""}>${esc(c.name)}<small>${esc(c.en || "")}</small></a>`).join("");
    document.body.insertAdjacentHTML("afterbegin",
      `<a class="skip" href="#main">본문 바로가기</a>` +
      `<div class="topbar">${brandHTML(top === "photo")}<button class="burger" type="button" data-menu-open aria-label="메뉴 열기">${BURGER}</button></div>` +
      `<div class="bar" aria-hidden="true">${brandHTML(false)}<div class="bar__right"><a class="bar__link" href="shop.html" tabindex="-1">SHOP</a>` +
      `<button class="burger" type="button" data-menu-open aria-label="메뉴 열기" tabindex="-1">${BURGER}</button></div></div>` +
      `<nav class="menu" id="menu" aria-label="전체 메뉴" aria-hidden="true">` +
      `<div class="menu__top">${brandHTML(false)}<button class="burger" type="button" data-menu-close aria-label="메뉴 닫기">${CLOSE}</button></div>` +
      `<div class="menu__body"><div class="menu__cats"><span class="menu__label">CATEGORY</span>${cats}</div>` +
      `<div class="menu__side"><span class="menu__label">CORNER</span><div class="menu__corners">${typeLinks}</div><span class="menu__label menu__label--gap">NOGOK</span><a href="shop.html">TASTE SHOP</a><a href="about.html">ABOUT NOGOK</a>` +
      `<p class="menu__tag">${rich(SITE.tagline || "")}</p></div></div></nav>`);

    const menu = $("#menu");
    const bar = $(".bar");
    const setMenu = (open) => {
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
      if (open) $("[data-menu-close]", menu).focus();
    };
    $$("[data-menu-open]").forEach((b) => b.addEventListener("click", () => setMenu(true)));
    $("[data-menu-close]").addEventListener("click", () => setMenu(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

    const onScroll = () => {
      const shown = window.scrollY > window.innerHeight * 0.75;
      bar.classList.toggle("is-shown", shown);
      bar.setAttribute("aria-hidden", String(!shown));
      $$("a, button", bar).forEach((el) => (el.tabIndex = shown ? 0 : -1));
      const tt = $(".to-top");
      if (tt) tt.classList.toggle("is-visible", window.scrollY > 900);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    setTimeout(onScroll, 0);
  }

  function renderFooter() {
    const el = $("#site-footer");
    if (!el) return;
    const cl = CFG.closing || {};
    const insta = SITE.instagram || {};
    const instaHTML = insta.url ? `<a href="${esc(insta.url)}" target="_blank" rel="noopener">${rich(insta.label || insta.url)}</a>` : rich(insta.label || "[입력 필요]");
    const email = SITE.email || "[입력 필요]";
    const emailHTML = TODO_ONE.test(email) ? rich(email) : `<a href="mailto:${esc(email)}">${esc(email)}</a>`;
    const biz = (SITE.business || []).map((b) => `<li><span>${esc(b.label)}</span> ${rich(b.value)}</li>`).join("");
    el.className = "footer";
    el.innerHTML =
      `<div class="footer__closing"><div><p class="footer__eyebrow">${esc(cl.eyebrow || "")}</p><p class="footer__title">${lines(cl.title || "")}</p></div>` +
      (cl.button ? `<a class="btn" href="${esc(cl.link || "shop.html")}">${esc(cl.button)}</a>` : "") + `</div>` +
      `<p class="footer__mark" aria-hidden="true">NOGOK<span>✳</span></p>` +
      `<div class="footer__grid">` +
      `<div class="footer__col">${brandHTML(true).replace('class="brand"', 'class="brand"')}<br><a class="footer__about" href="about.html">About ${esc(SITE.name)}</a></div>` +
      `<div class="footer__col"><h2 class="footer__h">CONTACT</h2><ul>${SITE.phone ? `<li>전화 <a href="tel:${esc(String(SITE.phone).replace(/[^0-9+]/g, ""))}">${esc(SITE.phone)}</a></li>` : ""}<li>인스타그램 ${instaHTML}</li><li>문의 ${emailHTML}</li></ul></div>` +
      `<div class="footer__col"><h2 class="footer__h">ADDRESS</h2><p>${rich(SITE.address || "[입력 필요]")}</p></div>` +
      `<div class="footer__col"><h2 class="footer__h">BUSINESS</h2><ul>${biz}</ul></div></div>` +
      `<p class="footer__bottom">${esc(SITE.copyright || "")}</p>` +
      `<button class="to-top" type="button" aria-label="맨 위로">↑</button>`;
    $(".to-top", el).addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- 3. 카드 (모든 카드 같은 규격) ---------- */
  function pcardHTML(a) {
    return (
      `<a class="pcard" href="${articleUrl(a.id)}">` +
      `<div class="media pcard__media">` +
      `<div class="ph" aria-hidden="true"><b>썸네일 4:5</b>${a.thumbnail ? `<span>${esc(a.thumbnail.split("/").pop())}</span>` : ""}</div>` +
      (a.thumbnail ? `<img src="${esc(a.thumbnail)}" alt="" loading="lazy" decoding="async" onload="NG.ok(this)" onerror="NG.err(this)">` : "") +
      `<span class="pcard__cat">${rich(cat(a.category).name)}</span></div>` +
      `<p class="pcard__type">${esc(typeOf(a.type).name)}</p>` +
      `<h3 class="pcard__title">${oneLine(a.title)}</h3>` +
      `<div class="pcard__foot"><div><p class="pcard__sub">${rich(a.subtitle)}</p><time class="pcard__date">${esc(fmtDate(a.date))}</time></div>${bylineHTML(a.editor)}</div>` +
      `</a>`
    );
  }
  function emptyCardHTML(type, no) {
    const name = typeOf(type).name;
    return (
      `<div class="pcard pcard--empty" aria-hidden="true"><div class="media pcard__media"><div class="ph"><b>${esc(name)} 자리</b><span>issue: ${esc(no)}, type: "${esc(type)}" 글을 추가하면 채워져요</span></div></div>` +
      `<p class="pcard__type">${esc(name)}</p><p class="pcard__title">이 호의 ${esc(name)}</p>` +
      `<div class="pcard__foot"><div><p class="pcard__sub">부제목이 들어갈 자리</p><span class="pcard__date">YYYY. MM. DD</span></div></div></div>`
    );
  }
  function featureHTML(a) {
    return (
      `<a class="feature" href="${articleUrl(a.id)}">` +
      media({ src: imgOf(a), fallback: a.thumbnail, label: "대표 이미지", ratio: "4:5", alt: "", lazy: false }) +
      `<div class="feature__info"><div class="feature__text">` +
      `<p class="feature__cat">${rich(cat(a.category).name)}</p>` +
      `<h2 class="feature__title">${lines(a.title)}</h2>` +
      `<p class="feature__sub">${rich(a.subtitle)}</p><time class="feature__date">${esc(fmtDate(a.date))}</time></div>` +
      `${bylineHTML(a.editor)}</div></a>`
    );
  }

  /* ---------- 4. 메인 피드 ---------- */
  const panelColor = (n, override) => {
    const panels = COLORS.panels && COLORS.panels.length ? COLORS.panels : ["#ceff3b"];
    return override || panels[n % panels.length];
  };
  function blockShell(n, featureMarkup, cards, color, head) {
    return (
      `<section class="block${n % 2 ? " block--reverse" : ""}">` + featureMarkup +
      `<div class="panel${isDark(color) ? " is-dark" : ""}" style="--panel:${esc(color)}">${head || ""}<div class="panel__grid">${cards}</div></div>` +
      `</section>`
    );
  }
  // 메인: 한 호(VOL) = 커버 + 코너 4칸
  function buildIssues() {
    const nos = [...new Set(ARTS.filter(hasIssue).map((a) => Number(a.issue)))].sort((x, y) => y - x);
    return nos.map((no) => {
      const list = ARTS.filter((a) => hasIssue(a) && Number(a.issue) === no).sort(byNewest);
      const big = list.find((a) => a.featured) || null;
      // 1) 코너 순서대로 같은 종류의 글을 먼저 채우고
      const used = new Set(big ? [big] : []);
      const slots = FEED.slots.map((t) => {
        const art = list.find((a) => a.type === t && !used.has(a)) || null;
        if (art) used.add(art);
        return { type: t, article: art };
      });
      // 2) 그 종류의 글이 없는 칸은 그 호의 남은 글로 채워요 (예: 플레이리스트가 없는 호)
      slots.forEach((sl) => {
        if (sl.article) return;
        const art = list.find((a) => !used.has(a)) || null;
        if (art) { used.add(art); sl.article = art; }
      });
      return { no, big, slots };
    });
  }
  function coverPlaceholder(no) {
    return (
      `<div class="feature feature--empty">${media({ label: `${vol(no)} 커버 자리` })}` +
      `<div class="feature__info"><div class="feature__text"><p class="feature__cat">${vol(no)}</p>` +
      `<p class="feature__title">커버가 들어갈 자리</p><p class="feature__sub">issue: ${no}, featured: true 인 글을 추가하면 채워져요.</p></div></div></div>`
    );
  }
  function issueBlockHTML(iss, n) {
    let cards = "";
    iss.slots.forEach((sl) => {
      if (sl.article) cards += pcardHTML(sl.article);
      else if (FEED.showEmptySlots) cards += emptyCardHTML(sl.type, iss.no);
    });
    const title = issueTitle(iss.no);
    const head = `<div class="panel__head"><span class="panel__vol">${vol(iss.no)}</span>${title ? `<span class="panel__issue">${rich(title)}</span>` : ""}</div>`;
    const feat = iss.big ? featureHTML(iss.big) : coverPlaceholder(iss.no);
    return blockShell(n, feat, cards, panelColor(n, iss.big && iss.big.color), head);
  }
  // 카테고리·코너 모아보기: 최신순으로 큰 사진 1 + 카드 4
  function buildBlocks(list) {
    const sorted = list.slice().sort(byNewest);
    const feat = sorted.filter((a) => a.featured);
    const rest = sorted.filter((a) => !a.featured);
    const blocks = [];
    while (feat.length || rest.length) blocks.push({ big: feat.shift() || rest.shift(), small: rest.splice(0, 4) });
    return blocks;
  }
  function blockHTML(b, n) {
    return blockShell(n, featureHTML(b.big), b.small.map(pcardHTML).join(""), panelColor(n, b.big.color), "");
  }
  function bannerHTML(n) {
    const list = CFG.banners || [];
    const b = list.length ? list[n % list.length] : { eyebrow: "BANNER", title: "가로 배너 자리", text: "config.js의 banners에 내용을 넣으면 여기에 보여요." };
    return (
      `<section class="banner">` +
      `<div class="banner__text"><p class="banner__eyebrow">${rich(b.eyebrow || "")}</p><h2 class="banner__title">${lines(b.title || "")}</h2>` +
      (b.text ? `<p class="banner__desc">${rich(b.text)}</p>` : "") +
      (b.button && b.link ? `<a class="btn" href="${esc(b.link)}">${esc(b.button)}</a>` : "") + `</div>` +
      media({ src: b.image, label: "배너 사진", ratio: "", cls: "banner__media" }) +
      `</section>`
    );
  }
  const pageUrl = (p, c, t) => { const q = []; if (c) q.push(`cat=${encodeURIComponent(c)}`); if (t) q.push(`type=${encodeURIComponent(t)}`); if (p > 1) q.push(`page=${p}`); return `index.html${q.length ? "?" + q.join("&") : ""}`; };
  function pageNav(page, total, c, t) {
    let h = `<nav class="pagination" aria-label="페이지 이동">`;
    h += page > 1 ? `<a class="pg pg--arrow" href="${pageUrl(page - 1, c, t)}" aria-label="이전 페이지">‹</a>` : `<span class="pg pg--arrow is-disabled" aria-hidden="true">‹</span>`;
    for (let p = 1; p <= total; p++) h += p === page ? `<span class="pg is-current" aria-current="page">${p}</span>` : `<a class="pg" href="${pageUrl(p, c, t)}">${p}</a>`;
    h += page < total ? `<a class="pg pg--arrow" href="${pageUrl(page + 1, c, t)}" aria-label="다음 페이지">›</a>` : `<span class="pg pg--arrow is-disabled" aria-hidden="true">›</span>`;
    return h + `</nav>`;
  }

  function renderIndex() {
    const c = params.get("cat") || "";
    const t = params.get("type") || "";
    const filtered = !!(c || t);
    const per = Math.max(1, FEED.issuesPerPage || FEED.blocksPerPage || 3);
    const every = Math.max(1, FEED.bannerEvery);

    renderChrome(filtered ? "paper" : "photo", c);
    document.title = c ? `${cat(c).name} | ${SITE.name}` : t ? `${typeOf(t).name} | ${SITE.name}` : `${SITE.name} — 면 매거진`;

    // 메인은 호(VOL) 단위, 카테고리·코너 페이지는 최신순
    let units, render;
    if (filtered) {
      const list = ARTS.filter((a) => (!c || a.category === c) && (!t || a.type === t));
      units = buildBlocks(list);
      render = blockHTML;
    } else {
      units = buildIssues();
      render = issueBlockHTML;
    }
    const total = Math.max(1, Math.ceil(units.length / per));
    const page = Math.min(Math.max(1, parseInt(params.get("page"), 10) || 1), total);
    const start = (page - 1) * per;

    let html = "";
    if (filtered) {
      const chip = (href, text, on) => `<a class="chip${on ? " is-active" : ""}" href="${href}">${esc(text)}</a>`;
      const count = ARTS.filter((a) => (!c || a.category === c) && (!t || a.type === t)).length;
      const chips = c
        ? CATS.map((x) => chip(catUrl(x.id), x.name, x.id === c)).join("")
        : Object.keys(TYPES).map((x) => chip(typeUrl(x), typeOf(x).name, x === t)).join("");
      html +=
        `<header class="cat-head"><p class="cat-head__eyebrow">${esc(c ? cat(c).en || "CATEGORY" : typeOf(t).en || "CORNER")}</p>` +
        `<h1 class="cat-head__title">${esc(c ? cat(c).name : typeOf(t).name)}<span class="dot">.</span></h1>` +
        `<div class="cat-head__row"><nav class="chips" aria-label="${c ? "카테고리" : "코너"}">${chip("index.html", "매거진 홈", false)}${chips}</nav>` +
        `<span class="cat-head__count">${count} STORIES</span></div></header>`;
    }
    units.slice(start, start + per).forEach((u, i) => {
      const n = start + i;
      html += render(u, n);
      if ((n + 1) % every === 0) html += bannerHTML(Math.floor(n / every));
    });
    if (!units.length) html += `<p class="empty">아직 글이 없어요.<br><a href="index.html">매거진 홈으로</a></p>`;
    else html += pageNav(page, total, c, t);
    main.innerHTML = html;
  }

  /* ---------- 5. 아티클 상세 ---------- */
  function heroHTML(a) {
    const color = a.color || (COLORS.types || {})[a.type] || "#ceff3b";
    return (
      `<header class="ahero">` +
      media({ src: imgOf(a), fallback: a.thumbnail, label: "커버", ratio: "4:5", alt: "", lazy: false }) +
      `<div class="ahero__panel${isDark(color) ? " is-dark" : ""}" style="--panel:${esc(color)}">` +
      `<p class="ahero__kicker">${hasIssue(a) ? `<span>${vol(a.issue)}</span>` : ""}<a href="${typeUrl(a.type)}">${esc(typeOf(a.type).name)}</a><a href="${catUrl(a.category)}">${rich(cat(a.category).name)}</a></p>` +
      (a.series ? `<p class="ahero__series">${rich(a.series)}</p>` : "") +
      `<h1 class="ahero__title">${lines(a.title)}</h1>` +
      `<p class="ahero__sub">${rich(a.subtitle)}</p><time class="ahero__date">${esc(fmtDate(a.date))}</time>` +
      bylineHTML(a.editor) + `</div></header>`
    );
  }

  function figureHTML(b) {
    return `<figure class="b-fig">${media({ src: b.src, label: "본문 사진", natural: true, alt: b.caption || "" })}${b.caption ? `<figcaption>${rich(b.caption)}</figcaption>` : ""}</figure>`;
  }

  function exhibitionHTML(a, works) {
    const ex = a.exhibition || {};
    const items = works.map((w, i) =>
      `<figure class="ex__work"><div class="ex__frame">${media({ src: w.src, label: "작품", alt: w.title || w.caption || "" })}</div>` +
      `<figcaption class="ex__plate"><span class="ex__no">No.${String(i + 1).padStart(2, "0")}</span><strong>${rich(w.title || "무제")}</strong><span>${rich(w.caption || "")}</span></figcaption></figure>`).join("");
    return (
      `<section class="ex" aria-label="온라인 전시">` +
      `<div class="ex__head"><div><p class="ex__eyebrow">ONLINE EXHIBITION</p><h2 class="ex__title">${rich(ex.title || a.title)}</h2></div>` +
      `<dl class="ex__info"><dt>기간</dt><dd>${rich(ex.period || "상시")}</dd><dt>장소</dt><dd>${rich(ex.place || "온라인")}</dd><dt>작품</dt><dd>${works.length}점</dd></dl></div>` +
      `<div class="ex__wall" tabindex="0" aria-label="작품 목록, 좌우로 넘겨 보세요">${items}</div>` +
      `<div class="ex__ui"><button class="ex__btn" type="button" data-dir="-1" aria-label="이전 작품">‹</button><span class="ex__count">1 / ${works.length}</span><button class="ex__btn" type="button" data-dir="1" aria-label="다음 작품">›</button></div>` +
      `</section>`
    );
  }

  function sliderHTML(slides) {
    const n = slides.length;
    return (
      `<div class="sl" data-slider><div class="sl__track" tabindex="0" aria-label="카드뉴스, 좌우로 넘겨 보세요">` +
      slides.map((s, i) =>
        `<div class="slide" role="group" aria-label="${i + 1} / ${n}">${media({ src: s.src, label: "슬라이드", ratio: "4:5", alt: s.title || "" })}` +
        `<span class="slide__no">${i + 1} / ${n}</span>` +
        (s.title || s.text ? `<div class="slide__label">${s.title ? `<strong class="slide__title">${rich(s.title)}</strong>` : ""}${s.text ? `<p>${para(s.text)}</p>` : ""}</div>` : "") +
        `</div>`).join("") +
      `</div><div class="sl__ui"><button class="sl__btn" type="button" data-dir="-1" aria-label="이전">‹</button><span class="sl__count">1 / ${n}</span><button class="sl__btn" type="button" data-dir="1" aria-label="다음">›</button></div></div>`
    );
  }

  /* 누들 로드: 협업 식당 코스 */
  const pad2 = (n) => String(n).padStart(2, "0");
  function extrasHTML(ex) {
    if (!ex || !(ex.items || []).length) return "";
    const items = ex.items.map((it) =>
      `<li class="extra"><p class="extra__name">${rich(it.name)}</p>` +
      (it.line ? `<p class="extra__line">${rich(it.line)}</p>` : "") +
      `<dl class="extra__info">` +
      [["메뉴", it.menu], ["주소", it.address], ["영업시간", it.hours], ["전화", it.phone]].filter((f) => f[1]).map((f) => `<div><dt>${esc(f[0])}</dt><dd>${rich(f[1])}</dd></div>`).join("") +
      `</dl>` + (it.source ? `<p class="stop__source">정보 출처 · ${rich(it.source)}</p>` : "") + `</li>`).join("");
    return `<div class="extras"><p class="course__eyebrow">PLUS</p><h3 class="extras__title">${rich(ex.title || "같이 가 볼 만한 곳")}</h3><ul class="extras__list">${items}</ul></div>`;
  }
  function courseHTML(a) {
    const stops = Array.isArray(a.stops) ? a.stops : [];
    if (!stops.length) return "";
    const c = a.course || {};
    const badgeOf = (st) => (st.pending ? `<em class="ex-badge ex-badge--pending">확인 중</em>` : st.example ? `<em class="ex-badge">예시</em>` : "");
    const route = stops.map((st, i) =>
      `<li class="route__stop"><a href="#stop-${i + 1}"><span class="route__dot">${pad2(i + 1)}</span>` +
      `<span class="route__time">${esc(st.time || "")}${st.step ? ` ${esc(st.step)}` : ""}</span>` +
      `<strong class="route__name">${rich(st.name)}${badgeOf(st)}</strong>` +
      (st.concept ? `<span class="route__concept">${rich(st.concept)}</span>` : "") + `</a></li>`).join("");
    const facts = [["지역", c.area], ["추천 시기", c.season], ["정거장", `${stops.length}곳`], ["이동", c.move]]
      .filter((f) => f[1]).map((f) => `<div><dt>${esc(f[0])}</dt><dd>${rich(f[1])}</dd></div>`).join("");
    const stopHTML = (st, i) => {
      const menu = (st.menu || []).map((m) =>
        `<li><span class="stop__menu-name">${rich(m.name)}</span>${m.noodle ? `<span class="stop__noodle">${rich(m.noodle)} 사용</span>` : ""}${m.price ? `<span class="stop__price">${rich(m.price)}</span>` : ""}</li>`).join("");
      const info = [["주소", st.address], ["영업시간", st.hours], ["전화", st.phone]]
        .filter((f) => f[1]).map((f) => `<div><dt>${esc(f[0])}</dt><dd>${rich(f[1])}</dd></div>`).join("");
      const map = st.map
        ? `<a class="btn btn--ink" href="${esc(st.map)}" target="_blank" rel="noopener">지도에서 보기</a>`
        : `<span class="btn is-disabled" aria-disabled="true">지도 링크&nbsp;<mark class="todo">[입력 필요]</mark></span>`;
      return (
        `<section class="stop" id="stop-${i + 1}">` +
        `<p class="stop__kicker"><span class="stop__no">STOP ${pad2(i + 1)}</span><span>${esc(st.time || "")} ${esc(st.step || "")}</span></p>` +
        `<h3 class="stop__line">${rich(st.line || "")} <span class="stop__at">@${rich(st.name)}</span>${badgeOf(st)}</h3>` +
        (st.concept ? `<p class="stop__concept">${rich(st.concept)}</p>` : "") +
        `<figure class="stop__fig">${media({ src: st.image, label: st.imageNote || "식당 사진", ratio: "3:2", cls: "stop__media", alt: st.name || "" })}${st.example ? `<figcaption>메뉴 예시 사진</figcaption>` : ""}</figure>` +
        (st.desc ? `<p class="stop__desc">${para(st.desc)}</p>` : "") +
        (menu ? `<div class="stop__menu"><p class="stop__label">MENU</p><ul>${menu}</ul></div>` : "") +
        (info ? `<dl class="stop__info">${info}</dl>` : "") + map +
        (st.tip ? `<p class="stop__tip"><b>TIP</b> ${rich(st.tip)}</p>` : "") +
        (st.source ? `<p class="stop__source">정보 출처 · ${rich(st.source)}</p>` : "") +
        `</section>`
      );
    };
    return (
      `<section class="course">` +
      (c.notice ? `<p class="course__notice"><b>${stops.some((st) => st.example) ? "예시 코스" : "알아두세요"}</b>${rich(c.notice)}</p>` : "") +
      `<div class="course__map"><div class="course__head"><div><p class="course__eyebrow">COURSE</p><h2 class="course__title">${esc(stops.length)} STOPS<span class="dot">.</span></h2></div>` +
      (facts ? `<dl class="course__facts">${facts}</dl>` : "") + `</div>` +
      `<ol class="route">${route}</ol></div>` +
      `<div class="course__stops">${stops.map(stopHTML).join("")}</div>` +
      extrasHTML(a.extras) +
      `</section>`
    );
  }

  // 문단·소제목·사진·인용구 블록 (인터랙티브 카드 안에서도 써요)
  function blocksHTML(arr) {
    return (Array.isArray(arr) ? arr : []).map((b) => {
      if (!b) return "";
      if (b.type === "h") return `<h2 class="b-h">${rich(b.text)}</h2>`;
      if (b.type === "img") return figureHTML(b);
      if (b.type === "quote") return `<blockquote class="b-quote"><p>${para(b.text)}</p>${b.by ? `<cite>${rich(b.by)}</cite>` : ""}</blockquote>`;
      return b.text ? `<p>${para(b.text)}</p>` : "";
    }).join("");
  }
  // 인터랙티브 카드(formats.js)에 넘겨주는 도구
  const FXH = { esc, rich, para, lines, media, blocks: blocksHTML, product: (id) => PRODS.find((p) => p.id === id) || null };

  function bodyHTML(a) {
    const body = Array.isArray(a.body) ? a.body : [];
    let html = "";
    let i = 0;
    let playerDone = false;
    while (i < body.length) {
      const b = body[i] || {};
      if (b.type === "slide") {
        const g = []; while (i < body.length && body[i].type === "slide") g.push(body[i++]);
        html += sliderHTML(g); continue;
      }
      if (b.type === "img" && a.type === "artwork") {
        const g = []; while (i < body.length && body[i].type === "img") g.push(body[i++]);
        html += exhibitionHTML(a, g); continue;
      }
      if (b.type === "p") html += `<p>${para(b.text)}</p>`;
      else if (b.type === "h") html += `<h2 class="b-h">${rich(b.text)}</h2>`;
      else if (b.type === "img") html += figureHTML(b);
      else if (b.type === "quote") html += `<blockquote class="b-quote"><p>${para(b.text)}</p>${b.by ? `<cite>${rich(b.by)}</cite>` : ""}</blockquote>`;
      else if (b.type === "player" && a.type === "playlist") { html += window.NoodlePlaylist ? NoodlePlaylist.html(b) : ""; playerDone = true; }
      else if (b.text) html += `<p>${para(b.text)}</p>`;
      i++;
    }
    if (a.type === "playlist" && !playerDone && window.NoodlePlaylist) html += NoodlePlaylist.html({ side: a.side || "SIDE A" });
    if (a.type === "course") html += courseHTML(a);
    if (isFx(a.type)) html += FX[a.type].html(a, FXH);
    return html;
  }

  function priceHTML(p) {
    if (p.price === "" || p.price == null) return `<mark class="todo">[입력 필요]</mark>`;
    const v = typeof p.price === "number" ? `${p.price.toLocaleString("ko-KR")}원` : rich(p.price);
    return v + (p.unit ? `<small>/ ${esc(p.unit)}</small>` : "");
  }
  function productHTML(p, withReads) {
    const btn = p.link
      ? `<a class="btn btn--ink" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.buyLabel || "구매하기")}</a>`
      : `<span class="btn is-disabled" aria-disabled="true">구매 링크&nbsp;<mark class="todo">[입력 필요]</mark></span>`;
    let reads = "";
    if (withReads) {
      const list = ARTS.filter((a) => (a.products || []).includes(p.id)).sort(byNewest).slice(0, 3);
      if (list.length) reads = `<div class="product__reads"><p>이 제품이 나온 글</p>${list.map((a) => `<a href="${articleUrl(a.id)}">${oneLine(a.title)}</a>`).join("")}</div>`;
    }
    return (
      `<div class="product" id="${esc(p.id)}">` +
      media({ src: p.image, label: "제품 사진", ratio: "1:1", cls: "product__media", alt: p.name }) +
      `<div class="product__body">` +
      (p.tag ? `<p class="product__tag">${rich(p.tag)}</p>` : "") +
      (p.english ? `<p class="product__en">${esc(p.english)}</p>` : "") +
      `<h3 class="product__name">${rich(p.name)}</h3>` +
      (p.desc ? `<p class="product__desc">${rich(p.desc)}</p>` : "") +
      (withReads && p.story ? `<p class="product__story">${rich(p.story)}</p>` : "") +
      `<p class="product__price">${priceHTML(p)}</p>` + reads + btn +
      `</div></div>`
    );
  }

  function renderArticle() {
    const id = params.get("id");
    const a = ARTS.find((x) => x.id === id);
    if (!a) {
      renderChrome("paper", "");
      main.innerHTML = `<div class="notice"><h1>글을 찾을 수 없어요</h1><p>주소의 id(<strong>${esc(id || "없음")}</strong>)와 같은 글이 articles.js에 없어요.</p><p><a class="btn" href="index.html">매거진 홈으로</a></p></div>`;
      return;
    }
    renderChrome("photo", a.category);
    document.title = `${String(a.title).replace(/\n/g, " ")} | ${SITE.name}`;

    const prods = (a.products || []).map((pid) => PRODS.find((p) => p.id === pid)).filter(Boolean);
    const prodHTML = prods.length
      ? `<section class="sec"><div class="sec__head"><div><p class="sec__eyebrow">이 글에 나온 한 그릇</p><h2 class="sec__title">TASTE SHOP<span class="dot">.</span></h2></div><a class="sec__note" href="shop.html">전체 보기</a></div>` +
        `<div class="products">${prods.map((p) => productHTML(p, false)).join("")}</div></section>`
      : "";
    const score = (x) => (hasIssue(a) && Number(x.issue) === Number(a.issue) ? 4 : 0) + (x.category === a.category ? 2 : 0) + (x.type === a.type ? 1 : 0);
    const related = ARTS.filter((x) => x.id !== a.id).sort((x, y) => score(y) - score(x) || byNewest(x, y)).slice(0, 4);
    const panels = COLORS.panels && COLORS.panels.length ? COLORS.panels : ["#ceff3b"];
    const relHTML = related.length
      ? `<section class="related${isDark(panels[0]) ? " is-dark" : ""}" style="--panel:${esc(panels[0])}"><div class="sec__head"><div><p class="sec__eyebrow">먹는 이야기, 그 너머의 이야기</p><h2 class="sec__title">${hasIssue(a) ? `${vol(a.issue)} MORE` : "MORE STORIES"}<span class="dot">.</span></h2></div></div>` +
        `<div class="related-grid">${related.map(pcardHTML).join("")}</div></section>`
      : "";

    main.innerHTML = heroHTML(a) + `<article class="abody abody--${esc(a.type)}${isFx(a.type) ? " abody--fx" : ""}">${bodyHTML(a)}</article>` + prodHTML + relHTML;

    initScrollers("[data-slider]", ".sl__track", ".slide", ".sl__btn", ".sl__count", "center");
    initScrollers(".ex", ".ex__wall", ".ex__work", ".ex__btn", ".ex__count", "start");
    initLightbox();
    $$("[data-fx]").forEach((el) => {
      const f = FX[el.getAttribute("data-fx")];
      if (f && typeof f.mount === "function") { try { f.mount(el, a, FXH); } catch (e) { console.error("[노곡] 인터랙티브 카드 오류:", e); } }
    });
    const np = $(".np");
    if (np && window.NoodlePlaylist) NoodlePlaylist.mount(np, (a.tracks || []).map((t) => Object.assign({}, t)), { album: "NOODLE PLAYLIST", side: a.side || "SIDE A" });
  }

  /* 좌우로 넘기는 영역 (팜플렛 · 전시) */
  function initScrollers(rootSel, trackSel, itemSel, btnSel, countSel, mode) {
    $$(rootSel).forEach((root) => {
      const track = $(trackSel, root);
      const items = $$(itemSel, track);
      const count = $(countSel, root);
      const [prev, next] = $$(btnSel, root);
      if (!track || !items.length) return;
      const padL = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;
      // 각 항목이 트랙 안에서 놓인 위치
      const pos = (it) => it.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
      const target = (it) => (mode === "start" ? pos(it) - padL() : pos(it) + it.offsetWidth / 2 - track.clientWidth / 2);
      const current = () => {
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) return items.length - 1;
        let best = 0, dist = Infinity;
        items.forEach((it, i) => { const d = Math.abs(target(it) - track.scrollLeft); if (d < dist) { dist = d; best = i; } });
        return best;
      };
      const go = (i) => {
        const it = items[Math.max(0, Math.min(items.length - 1, i))];
        track.scrollTo({ left: Math.max(0, target(it)), behavior: "smooth" });
      };
      const update = () => { const n = current(); count.textContent = `${n + 1} / ${items.length}`; prev.disabled = n === 0; next.disabled = n === items.length - 1; };
      prev.addEventListener("click", () => go(current() - 1));
      next.addEventListener("click", () => go(current() + 1));
      track.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(current() + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(current() - 1); }
      });
      let t; track.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(update, 80); }, { passive: true });
      update();
    });
  }

  /* 전시 작품 크게 보기 */
  function initLightbox() {
    $$(".ex__wall").forEach((wall) => wall.addEventListener("click", (e) => {
      const work = e.target.closest(".ex__work");
      const img = work && $(".media.is-loaded img", work);
      if (!img) return;
      const plate = $(".ex__plate", work);
      const box = document.createElement("div");
      box.className = "lightbox";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.innerHTML = `<button class="lightbox__close" type="button" aria-label="닫기">×</button><img src="${esc(img.getAttribute("src"))}" alt="${esc(img.alt)}"><p>${plate ? plate.innerText.replace(/\n/g, " · ") : ""}</p>`;
      const close = () => { box.remove(); document.removeEventListener("keydown", onKey); };
      const onKey = (ev) => { if (ev.key === "Escape") close(); };
      box.addEventListener("click", (ev) => { if (ev.target === box || ev.target.closest(".lightbox__close")) close(); });
      document.addEventListener("keydown", onKey);
      document.body.appendChild(box);
      $(".lightbox__close", box).focus();
    }));
  }

  /* ---------- 6. SHOP ---------- */
  function renderShop() {
    renderChrome("paper", "");
    document.title = `TASTE SHOP | ${SITE.name}`;
    main.innerHTML =
      `<header class="shop-head"><p class="shop-head__eyebrow">이제, 당신의 식탁 차례</p><h1 class="shop-head__title">TASTE SHOP<span class="dot">.</span></h1>` +
      `<p class="shop-head__desc">좋아하는 맛 하나쯤,<br>냉장고에 있어도 좋잖아요.</p>` +
      (CFG.shopNote ? `<p class="shop-head__note">${rich(CFG.shopNote)}</p>` : "") + `</header>` +
      `<div class="shop-grid"><div class="products">${PRODS.map((p) => productHTML(p, true)).join("")}</div></div>` +
      `<div class="shop-pick"><strong>산나물의 취향을 골라보세요.</strong><span>${PRODS.map((p) => esc(p.name)).join(" · ")}</span></div>`;
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView(), 50); }
  }

  /* ---------- 7. ABOUT ---------- */
  function renderAbout() {
    renderChrome("photo", "");
    document.title = `ABOUT | ${SITE.name}`;
    const ab = CFG.about || {};
    const facts = (ab.facts || []).map((f) => `<div class="fact"><dt>${esc(f.label)}</dt><dd>${rich(f.text)}</dd></div>`).join("");
    const iv = ab.interview || {};
    main.innerHTML =
      `<header class="ahero">${media({ src: ab.image, label: "ABOUT 사진", ratio: "4:5", lazy: false })}` +
      `<div class="ahero__panel" style="--panel:var(--lime)"><p class="ahero__series">${esc(ab.eyebrow || "")}</p><h1 class="ahero__title">${lines(ab.title || SITE.name)}</h1>` +
      (ab.story ? `<p class="ahero__story">${rich(ab.story)}</p>` : "") +
      `<p class="ahero__sub">${rich((ab.letter || [])[0] || "")}</p>` +
      (SITE.address ? `<p class="ahero__date">${rich(SITE.address)}${SITE.phone ? ` · ${esc(SITE.phone)}` : ""}</p>` : "") + `</div></header>` +
      `<div class="about-body"><div class="about-letter">${(ab.letter || []).map((t) => `<p>${para(t)}</p>`).join("")}</div>` +
      (facts ? `<dl class="facts">${facts}</dl>` : "") +
      (iv.quote ? `<blockquote class="b-quote"><p>${para(iv.quote)}</p>${iv.by ? `<cite>${rich(iv.by)}</cite>` : ""}</blockquote>` : "") +
      `<div class="about-cta"><a class="btn" href="index.html">매거진 읽기</a><a class="btn btn--ink" href="shop.html">TASTE SHOP</a></div></div>`;
  }

  /* ---------- 8. 데이터 점검 (내 컴퓨터에서 열 때만 화면에 표시) ---------- */
  function checkData() {
    const warns = [];
    const ids = new Set();
    const types = Object.keys(TYPES);
    ARTS.forEach((a, i) => {
      const who = `${i + 1}번째 아티클(${a.id || "id 없음"})`;
      if (!a.id) warns.push(`${who}: id가 비어 있어요.`);
      else if (ids.has(a.id)) warns.push(`${who}: id가 다른 글과 겹쳐요.`);
      ids.add(a.id);
      if (!types.includes(a.type)) warns.push(`${who}: type "${a.type}"은(는) 없는 종류예요. (${types.join(" / ")})`);
      if (!CATS.some((c) => c.id === a.category)) warns.push(`${who}: category "${a.category}"이(가) config.js에 없어요.`);
      if (nums(a.date).length < 3) warns.push(`${who}: 날짜를 "2026. 12. 01" 형식으로 써 주세요.`);
      (a.products || []).forEach((pid) => { if (!PRODS.some((p) => p.id === pid)) warns.push(`${who}: 제품 id "${pid}"이(가) products.js에 없어요.`); });
      if (a.type === "playlist" && !(a.tracks || []).length) warns.push(`${who}: playlist 글에 tracks(곡 목록)가 없어요.`);
      if (!hasIssue(a)) warns.push(`${who}: issue(호) 번호가 없어서 메인에는 안 나와요. (카테고리·코너 페이지에는 나와요)`);
    });
    buildIssues().forEach((iss) => {
      const inIssue = ARTS.filter((a) => hasIssue(a) && Number(a.issue) === iss.no);
      if (inIssue.filter((a) => a.featured).length > 1) warns.push(`${vol(iss.no)}: featured(커버)가 2개 이상이에요. 최신 글 하나만 커버로 나와요.`);
      const shown = 1 + iss.slots.filter((sl) => sl.article).length;
      if (inIssue.length > shown) warns.push(`${vol(iss.no)}: 글이 ${inIssue.length}개라 ${inIssue.length - shown}개는 메인 칸에 못 들어가요. (커버 1 + 코너 ${FEED.slots.length}칸)`);
    });
    if (!warns.length) return;
    console.warn("[노곡 매거진 데이터 점검]\n" + warns.join("\n"));
    if (!IS_LOCAL) return;
    const bar = document.createElement("div");
    bar.className = "devbar";
    bar.innerHTML = `<strong>데이터 점검 (내 컴퓨터에서만 보여요)</strong><ul>${warns.map((w) => `<li>${esc(w)}</li>`).join("")}</ul><button type="button">닫기</button>`;
    $("button", bar).addEventListener("click", () => bar.remove());
    document.body.prepend(bar);
  }

  /* ---------- 9. 시작 ---------- */
  if (PAGE === "article") renderArticle();
  else if (PAGE === "shop") renderShop();
  else if (PAGE === "about") renderAbout();
  else renderIndex();
  renderFooter();
  checkData();
})();
