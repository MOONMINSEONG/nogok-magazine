/* =====================================================================
   NOODLE PLAYLIST 플레이어 (playlist.js)
   ---------------------------------------------------------------------
   기존에 만든 플레이리스트 미리보기를 그대로 옮겨 와서,
   곡 목록을 articles.js의 tracks 칸에서 읽도록 바꿨어요.
   - 음원 파일(audio/…mp3)이 없으면 COMING SOON 표시 + 화면만 미리 움직여요.
   - 섹션 밖으로 스크롤하면 왼쪽 아래에 미니 플레이어가 떠요.
   ===================================================================== */
(function () {
  "use strict";

  const SVG_PLAY = '<path fill="currentColor" d="M8 5v14l11-7z"/>';
  const SVG_PAUSE = '<path fill="currentColor" d="M7 5h4v14H7zM13 5h4v14h-4z"/>';
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* 플레이어 HTML */
  function html(opts) {
    const o = Object.assign({ eyebrow: "귀로 먼저 먹는 냉면", heading: "NOODLE PLAYLIST", note: "면 삶는 4분, 육수 붓는 30초.<br>그 사이에 틀어두세요.", side: "SIDE A", foot: "✳ 노곡을 위해 만든 오리지널 사운드트랙이에요. 음원은 하나씩 채워질 예정이에요." }, opts || {});
    return `
<section class="np" id="playlist" aria-labelledby="np-heading">
  <div class="np-head">
    <div><span class="np-eyebrow">${esc(o.eyebrow)}</span><h2 id="np-heading">${esc(o.heading)}<span class="np-dot dot">.</span></h2></div>
    <p class="np-note">${o.note}</p>
  </div>
  <div class="np-body">
    <article class="np-now" aria-label="지금 재생 중인 곡">
      <div class="np-now-top"><span>NOW PLAYING</span><span data-np="no">No.01</span></div>
      <div class="np-disc-wrap">
        <svg class="np-disc" viewBox="0 0 200 200" role="img" aria-label="면발로 그린 레코드판">
          <g class="np-disc-spin">
            <circle cx="100" cy="100" r="98" fill="#171916"/>
            <circle cx="100" cy="100" r="93" fill="none" stroke="#f9f9f4" stroke-opacity=".12" stroke-width="1"/>
            <circle cx="100" cy="100" r="89" fill="#f4f1e2"/>
            <g data-np="noodles" fill="none" stroke="#171916" stroke-width="1.25" stroke-linecap="round"></g>
            <g fill="#6b921c">
              <path d="M0-13C8-6 8 6 0 13C-8 6-8-6 0-13Z" transform="translate(58 66) rotate(-35)"/>
              <path d="M0-11C7-5 7 5 0 11C-7 5-7-5 0-11Z" transform="translate(146 82) rotate(50)"/>
              <path d="M0-12C7-6 7 6 0 12C-7 6-7-6 0-12Z" transform="translate(120 150) rotate(-70)"/>
            </g>
            <g stroke="#f4f1e2" stroke-width=".9" stroke-linecap="round">
              <path d="M0-11V11" transform="translate(58 66) rotate(-35)"/>
              <path d="M0-9V9" transform="translate(146 82) rotate(50)"/>
              <path d="M0-10V10" transform="translate(120 150) rotate(-70)"/>
            </g>
            <circle cx="100" cy="100" r="23" fill="#ceff3b" stroke="#171916" stroke-width="1.5"/>
            <text x="100" y="101" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="10.5" letter-spacing="-.6" fill="#171916">NOGOK</text>
            <text x="100" y="110" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="5" letter-spacing=".8" fill="#171916">${esc(o.side)}</text>
          </g>
        </svg>
      </div>
      <div class="np-now-info">
        <p class="np-status" data-np="status"></p>
        <h3 class="np-title" data-np="title" aria-live="polite"></h3>
        <p class="np-en" data-np="en"></p>
        <div class="np-tags" data-np="tags"></div>
        <a class="np-pair" data-np="pair" href="#"><span data-np="pair-lead"></span> <strong data-np="pair-label"></strong> <span aria-hidden="true">→</span></a>
      </div>
      <div class="np-progress">
        <input class="np-range" data-np="range" type="range" min="0" max="1000" value="0" step="1" aria-label="재생 위치">
        <div class="np-times"><span data-np="cur">0:00</span><span data-np="dur">0:00</span></div>
      </div>
      <div class="np-controls">
        <button class="np-ctrl" type="button" data-np="prev" aria-label="이전 곡"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 5h2v14H6zM20 5v14L9 12z"/></svg></button>
        <button class="np-play" type="button" data-np="play" aria-label="재생">
          <svg class="np-i-play" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">${SVG_PLAY}</svg>
          <svg class="np-i-pause" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">${SVG_PAUSE}</svg>
        </button>
        <button class="np-ctrl" type="button" data-np="next" aria-label="다음 곡"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg></button>
      </div>
    </article>
    <div class="np-list">
      <div class="np-list-head" aria-hidden="true"><span><span>No.</span><span>TRACK</span></span><span class="np-h-pair">PAIRING</span><span class="np-h-time">TIME</span></div>
      <ol class="np-tracks" data-np="tracks"></ol>
      <p class="np-foot">${esc(o.foot)}</p>
    </div>
  </div>
</section>`;
  }

  const MINI_HTML = `
<div class="np-mini" data-np="mini" hidden>
  <span class="np-mini-disc" aria-hidden="true"></span>
  <button class="np-mini-jump" type="button" data-np="mini-jump" aria-label="플레이리스트로 이동"><span class="np-mini-label">NOODLE PLAYLIST</span><span class="np-mini-title" data-np="mini-title"></span></button>
  <button class="np-mini-play" type="button" data-np="mini-play" aria-label="재생">
    <svg class="np-i-play" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">${SVG_PLAY}</svg>
    <svg class="np-i-pause" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">${SVG_PAUSE}</svg>
  </button>
</div>`;

  /* 플레이어 동작 (원래 미리보기 코드 그대로) */
  function mount(root, TRACKS, meta) {
    if (!root || !TRACKS || !TRACKS.length) return;
    const ARTIST = (meta && meta.artist) || "노곡농산 NOGOK";
    const ALBUM = (meta && meta.album) || "NOODLE PLAYLIST";
    const SIDE = (meta && meta.side) || "SIDE A";

    document.body.insertAdjacentHTML("beforeend", MINI_HTML);
    const q = (name, scope) => (scope || root).querySelector('[data-np="' + name + '"]');
    const ui = {
      no: q("no"), status: q("status"), title: q("title"), en: q("en"), tags: q("tags"),
      pair: q("pair"), pairLead: q("pair-lead"), pairLabel: q("pair-label"),
      range: q("range"), cur: q("cur"), dur: q("dur"),
      play: q("play"), prev: q("prev"), next: q("next"),
      list: q("tracks"), noodles: q("noodles")
    };
    const mini = document.querySelector('[data-np="mini"]');
    const miniUi = mini ? { title: q("mini-title", mini), play: q("mini-play", mini), jump: q("mini-jump", mini) } : null;

    const audio = new Audio();
    audio.preload = "metadata";
    let index = 0, playing = false, started = false, inView = true, loadedIndex = -1;
    const sim = { t: 0, timer: null };
    const rows = [];
    const pad = (n) => String(n).padStart(2, "0");
    const total = pad(TRACKS.length);
    const fmt = (s) => { if (!isFinite(s) || s < 0) s = 0; return Math.floor(s / 60) + ":" + pad(Math.floor(s % 60)); };
    const parse = (str) => { const p = String(str || "0:00").split(":"); return (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0); };
    const lengthOf = (t) => t.seconds || parse(t.dur);
    const isMissing = (i) => TRACKS[i].ok === false;
    const pairOf = (t) => t.pair || { lead: "", label: "", link: "#" };

    /* 레코드판의 면발 */
    (function drawNoodles() {
      if (!ui.noodles) return;
      const ns = "http://www.w3.org/2000/svg";
      let ring = 0;
      for (let r = 30; r <= 84; r += 5.2, ring++) {
        const amp = 1.1 + (ring % 3) * 0.35, waves = 9 + (ring % 4) * 2, phase = ring * 1.7;
        let d = "";
        for (let s = 0; s <= 180; s++) {
          const a = (s / 180) * Math.PI * 2, rr = r + amp * Math.sin(waves * a + phase);
          d += (s ? "L" : "M") + (100 + rr * Math.cos(a)).toFixed(2) + " " + (100 + rr * Math.sin(a)).toFixed(2);
        }
        const path = document.createElementNS(ns, "path");
        path.setAttribute("d", d + "Z");
        path.setAttribute("stroke-dasharray", (70 + ring * 9) + " " + (5 + (ring % 3) * 3));
        path.setAttribute("stroke-dashoffset", String(ring * 23));
        path.setAttribute("opacity", String(0.72 + (ring % 2) * 0.2));
        ui.noodles.appendChild(path);
      }
    })();

    /* 트랙 리스트 */
    TRACKS.forEach((t, i) => {
      t.ok = null;
      const li = document.createElement("li");
      li.className = "np-row";
      li.innerHTML =
        '<button class="np-row-btn" type="button"><span class="np-no"><span class="np-no-txt">' + pad(i + 1) +
        '</span><span class="np-eq" aria-hidden="true"><i></i><i></i><i></i></span></span><span><span class="np-row-title"></span><span class="np-row-en"></span></span></button>' +
        '<a class="np-row-pair"></a><span class="np-row-time"></span>';
      const btn = li.querySelector(".np-row-btn");
      const titleEl = li.querySelector(".np-row-title");
      titleEl.textContent = t.title;
      const soon = document.createElement("span");
      soon.className = "np-soon";
      soon.textContent = "COMING SOON";
      soon.hidden = true;
      titleEl.appendChild(soon);
      li.querySelector(".np-row-en").textContent = t.en || "";
      const pairEl = li.querySelector(".np-row-pair");
      pairEl.textContent = pairOf(t).label;
      pairEl.href = pairOf(t).link || "#";
      btn.setAttribute("aria-label", pad(i + 1) + "번 " + t.title + " 재생");
      btn.addEventListener("click", () => { if (i === index) { playing ? pause() : play(); } else { select(i, true); } });
      ui.list.appendChild(li);
      rows.push({ li, soon, time: li.querySelector(".np-row-time") });
      updateRow(i);
      probe(t, i);
    });

    function probe(t, i) {
      if (!t.src) { t.ok = false; updateRow(i); return; }
      const a = new Audio();
      a.preload = "metadata";
      a.addEventListener("loadedmetadata", () => {
        t.ok = true; t.seconds = a.duration; updateRow(i);
        if (i === index && !playing) setProgress(0, lengthOf(t));
        if (i === index) renderStatus();
        a.removeAttribute("src");
      }, { once: true });
      a.addEventListener("error", () => { if (t.ok === null) { t.ok = false; updateRow(i); if (i === index) renderStatus(); } }, { once: true });
      a.src = t.src;
    }
    function updateRow(i) {
      const t = TRACKS[i];
      rows[i].time.textContent = fmt(lengthOf(t));
      rows[i].soon.hidden = t.ok !== false;
    }

    function renderNow() {
      const t = TRACKS[index];
      ui.no.textContent = "No." + pad(index + 1) + " / " + total;
      ui.title.textContent = t.title;
      ui.en.textContent = t.en || "";
      ui.tags.innerHTML = "";
      (t.tags || []).forEach((tag) => { const s = document.createElement("span"); s.className = "np-tag"; s.textContent = tag; ui.tags.appendChild(s); });
      ui.pairLead.textContent = pairOf(t).lead || "";
      ui.pairLabel.textContent = pairOf(t).label || "";
      ui.pair.href = pairOf(t).link || "#";
      rows.forEach((row, i) => {
        const on = i === index;
        row.li.classList.toggle("is-active", on);
        if (on) row.li.setAttribute("aria-current", "true"); else row.li.removeAttribute("aria-current");
      });
      if (miniUi) miniUi.title.textContent = t.title;
      if ("mediaSession" in navigator && window.MediaMetadata) {
        try { navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: ARTIST, album: ALBUM }); } catch (e) {}
      }
      renderStatus();
    }
    function renderStatus() {
      const missing = isMissing(index);
      let text;
      if (playing) text = missing ? "음원 준비 중 · 화면 미리보기" : "재생 중";
      else if (started) text = missing ? "일시정지 · 음원 준비 중" : "일시정지";
      else text = SIDE + " · " + TRACKS.length + " TRACKS";
      ui.status.textContent = text;
      root.classList.toggle("is-preview", missing && playing);
    }
    function setProgress(cur, len) {
      const pct = len ? Math.min(100, (cur / len) * 100) : 0;
      ui.range.value = String(Math.round(pct * 10));
      ui.range.style.setProperty("--np-fill", pct + "%");
      ui.cur.textContent = fmt(cur);
      ui.dur.textContent = fmt(len);
    }
    function setPlaying(v) {
      playing = v;
      if (v) started = true;
      root.classList.toggle("is-playing", v);
      ui.play.setAttribute("aria-label", v ? "일시정지" : "재생");
      if (miniUi) miniUi.play.setAttribute("aria-label", v ? "일시정지" : "재생");
      if ("mediaSession" in navigator) { try { navigator.mediaSession.playbackState = v ? "playing" : "paused"; } catch (e) {} }
      renderStatus();
      updateMini();
    }

    /* 음원이 없을 때: 화면만 미리 움직이기 */
    function startSim() {
      if (sim.timer) return;
      setPlaying(true);
      sim.timer = setInterval(() => {
        sim.t += 0.25;
        const len = lengthOf(TRACKS[index]);
        if (sim.t >= len) { select(index + 1, true); return; }
        setProgress(sim.t, len);
      }, 250);
      renderStatus();
    }
    const pauseSim = () => { clearInterval(sim.timer); sim.timer = null; };
    const stopSim = () => { pauseSim(); sim.t = 0; };

    function select(i, autoplay) {
      stopSim();
      audio.pause();
      index = (i + TRACKS.length) % TRACKS.length;
      const t = TRACKS[index];
      if (t.ok !== false && t.src) { audio.src = t.src; loadedIndex = index; }
      else { audio.removeAttribute("src"); loadedIndex = -1; }
      renderNow();
      setProgress(0, lengthOf(t));
      if (autoplay) play(); else setPlaying(false);
    }
    function play() {
      if (isMissing(index)) { startSim(); return; }
      if (loadedIndex !== index) { audio.src = TRACKS[index].src; loadedIndex = index; }
      setPlaying(true);
      const p = audio.play();
      if (p && p.catch) {
        p.catch((err) => {
          const name = err && err.name;
          if (name === "AbortError") return;
          if (name === "NotAllowedError") { setPlaying(false); return; }
          markMissing(index);
        });
      }
    }
    function pause() { audio.pause(); pauseSim(); setPlaying(false); }
    function markMissing(i) {
      const t = TRACKS[i];
      if (t.ok === false) return;
      if (t.ok === true) { if (i === index) setPlaying(false); return; }
      t.ok = false;
      updateRow(i);
      if (i === index) {
        loadedIndex = -1;
        audio.removeAttribute("src");
        if (playing) { playing = false; startSim(); } else renderStatus();
      }
    }
    const next = () => select(index + 1, playing);
    function prev() {
      const cur = isMissing(index) ? sim.t : audio.currentTime;
      if (cur > 3) {
        if (isMissing(index)) { sim.t = 0; setProgress(0, lengthOf(TRACKS[index])); } else audio.currentTime = 0;
        return;
      }
      select(index - 1, playing);
    }

    ui.play.addEventListener("click", () => { playing ? pause() : play(); });
    ui.next.addEventListener("click", next);
    ui.prev.addEventListener("click", prev);
    ui.range.addEventListener("input", () => {
      const ratio = Number(ui.range.value) / 1000;
      const t = TRACKS[index];
      if (isMissing(index)) { sim.t = ratio * lengthOf(t); setProgress(sim.t, lengthOf(t)); }
      else if (isFinite(audio.duration)) { audio.currentTime = ratio * audio.duration; setProgress(audio.currentTime, audio.duration); }
    });

    audio.addEventListener("loadedmetadata", () => {
      if (loadedIndex !== index) return;
      const t = TRACKS[index];
      t.ok = true; t.seconds = audio.duration;
      updateRow(index); setProgress(audio.currentTime, audio.duration); renderStatus();
    });
    audio.addEventListener("timeupdate", () => { if (loadedIndex === index) setProgress(audio.currentTime, audio.duration || lengthOf(TRACKS[index])); });
    audio.addEventListener("ended", () => select(index + 1, true));
    audio.addEventListener("error", () => { if (!audio.getAttribute("src") || loadedIndex !== index) return; markMissing(index); });
    audio.addEventListener("pause", () => { if (audio.paused && !audio.ended && playing && !isMissing(index)) setPlaying(false); });
    audio.addEventListener("play", () => { if (!playing) setPlaying(true); });

    /* 미니 플레이어 */
    function updateMini() {
      if (!mini) return;
      mini.hidden = !(started && !inView);
      mini.classList.toggle("is-playing", playing);
    }
    if (miniUi) {
      miniUi.play.addEventListener("click", () => { playing ? pause() : play(); });
      miniUi.jump.addEventListener("click", () => {
        const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        root.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      });
    }
    const nowCard = root.querySelector(".np-now") || root;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => { inView = entries[0].intersectionRatio >= 0.3; updateMini(); }, { threshold: [0, 0.3, 0.6] }).observe(nowCard);
    }
    if ("mediaSession" in navigator) {
      const handlers = { play, pause, previoustrack: prev, nexttrack: next };
      Object.keys(handlers).forEach((k) => { try { navigator.mediaSession.setActionHandler(k, handlers[k]); } catch (e) {} });
    }

    select(0, false);
  }

  window.NoodlePlaylist = { html, mount };
})();
