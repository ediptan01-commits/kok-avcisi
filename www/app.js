/* Kök Avcısı – uygulama mantığı (bundler yok; Capacitor eklentileri registerPlugin ile) */
(function () {
  "use strict";

  const ROOTS = window.ROOTS;
  const LANGS = window.LANGS;
  const BY_ID = Object.fromEntries(ROOTS.map((r) => [r.id, r]));
  const ROUNDS_PER_GAME = 8;
  const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

  /* ================= Yerel eklentiler ================= */
  const isNative = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const plugin = (name) => (isNative && window.Capacitor.registerPlugin ? window.Capacitor.registerPlugin(name) : null);
  const Haptics = plugin("Haptics");
  const Share = plugin("Share");
  const Prefs = plugin("Preferences");
  const AppP = plugin("App");
  const StatusBar = plugin("StatusBar");

  /* ================= Kayıt ================= */
  const STORE_KEY = "kok-avcisi-v1";
  const DEFAULTS = {
    sound: true, haptic: true, theme: "system",
    best: 0, games: 0, seen: {}, daily: {}, streak: 0, bestStreak: 0, lastDaily: null
  };
  let S = { ...DEFAULTS };

  async function loadStore() {
    let raw = null;
    try {
      if (Prefs) raw = (await Prefs.get({ key: STORE_KEY })).value;
      else raw = localStorage.getItem(STORE_KEY);
    } catch (e) { raw = null; }
    if (raw) { try { S = { ...DEFAULTS, ...JSON.parse(raw) }; } catch (e) { S = { ...DEFAULTS }; } }
  }
  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      const raw = JSON.stringify(S);
      try {
        if (Prefs) await Prefs.set({ key: STORE_KEY, value: raw });
        else localStorage.setItem(STORE_KEY, raw);
      } catch (e) { /* kayıt başarısızsa oyun yine çalışır */ }
    }, 150);
  }

  /* ================= Yardımcılar ================= */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  function shuffle(a, rnd = Math.random) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    return b;
  }
  function mulberry32(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function dateKey(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function prettyDate(d = new Date()) { return `${d.getDate()} ${MONTHS[d.getMonth()]}`; }
  function dayNumber(d = new Date()) {
    const utc = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.floor(utc / 86400000);
  }
  const DAILY_ORDER = shuffle(ROOTS.map((r) => r.id), mulberry32(20261201));
  function dailyRootId(d = new Date()) { return DAILY_ORDER[dayNumber(d) % DAILY_ORDER.length]; }
  function untilMidnight() {
    const now = new Date();
    const mid = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const m = Math.max(0, Math.round((mid - now) / 60000));
    return `${Math.floor(m / 60)} sa ${m % 60} dk`;
  }
  function rootLabel(R) { return R.root.join(R.root.length > 1 && R.root[0].length === 1 ? "-" : " / "); }
  function anchorHTML(R) {
    if (!R.mark) return R.anchor;
    const i = R.anchor.lastIndexOf(R.mark);
    if (i < 0) return R.anchor;
    return R.anchor.slice(0, i) + "<u>" + R.mark + "</u>" + R.anchor.slice(i + R.mark.length);
  }
  function toast(msg, ms = 2200) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), ms);
  }

  /* ================= Ses ve titreşim ================= */
  let actx = null;
  function tone(freq, start, dur, type = "sine", gain = 0.12) {
    if (!S.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      const t0 = actx.currentTime + start;
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(gain, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(actx.destination);
      o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) { /* ses yoksa sessiz devam */ }
  }
  const sfx = {
    tap() { tone(660, 0, 0.06, "triangle", 0.06); },
    good() { tone(659, 0, 0.14); tone(988, 0.09, 0.22); },
    bad() { tone(196, 0, 0.22, "sawtooth", 0.05); },
    perfect() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.08, 0.3, "triangle", 0.09)); }
  };
  function buzz(kind) {
    if (!S.haptic) return;
    try {
      if (Haptics) {
        if (kind === "tap") Haptics.impact({ style: "LIGHT" });
        else if (kind === "good") Haptics.notification({ type: "SUCCESS" });
        else if (kind === "bad") Haptics.notification({ type: "ERROR" });
        else if (kind === "perfect") Haptics.impact({ style: "HEAVY" });
      } else if (navigator.vibrate) {
        navigator.vibrate(kind === "tap" ? 8 : kind === "bad" ? [30, 40, 30] : kind === "perfect" ? [20, 30, 20, 30, 40] : 25);
      }
    } catch (e) { /* titreşim desteklenmiyor */ }
  }
  function feedback(kind) { buzz(kind); if (sfx[kind]) sfx[kind](); }

  /* ================= Tema ================= */
  function applyTheme() {
    const root = document.documentElement;
    if (S.theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", S.theme);
    const dark = S.theme === "dark" || (S.theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const bg = dark ? "#111714" : "#E9EEE7";
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = bg;
    if (StatusBar) {
      try {
        StatusBar.setStyle({ style: dark ? "DARK" : "LIGHT" });
        StatusBar.setBackgroundColor({ color: bg });
      } catch (e) { /* eski Android */ }
    }
  }
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);

  /* ================= Gezinme ================= */
  let tab = "home";
  let G = null; // aktif oyun
  const view = $("#view");
  let animNext = true;
  new MutationObserver(() => {
    if (!animNext) return;
    const sc = view.querySelector(".screen"); if (sc) sc.classList.add("enter");
    animNext = false;
  }).observe(view, { childList: true });
  const signed = (n) => (n < 0 ? "−" + Math.abs(n) : "+" + n);

  function setTab(t) {
    tab = t; G = null; animNext = true;
    document.body.classList.remove("in-game");
    $("#tabbar").hidden = false;
    $$(".tab").forEach((b) => b.setAttribute("aria-current", b.dataset.tab === t ? "page" : "false"));
    renderTab();
    window.scrollTo(0, 0);
  }
  function renderTab() {
    if (tab === "home") renderHome();
    else if (tab === "dict") renderDict();
    else renderSettings();
  }
  $$(".tab").forEach((b) => b.addEventListener("click", () => { if (tab !== b.dataset.tab) { feedback("tap"); setTab(b.dataset.tab); } }));

  /* ================= Ana sayfa ================= */
  const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="4" width="28" height="10" rx="3" fill="var(--accent)"/><path d="M20 14 V24 M20 20 C14 22 12 26 10 34 M20 20 C26 22 28 26 30 34 M20 24 C19 28 20 31 20 36" stroke="var(--accent)" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;

  function marksFor(res) {
    return "🟩".repeat(res.found) + "🟨".repeat(res.missed) + "🟥".repeat(res.wrong);
  }
  function currentStreak() {
    if (!S.lastDaily) return 0;
    const today = dateKey();
    const y = new Date(); y.setDate(y.getDate() - 1);
    return S.lastDaily === today || S.lastDaily === dateKey(y) ? S.streak : 0;
  }

  let homeTimer = null;
  function renderHome() {
    clearInterval(homeTimer);
    const today = dateKey();
    const dRes = S.daily[today];
    const R = BY_ID[dailyRootId()];
    const seenCount = Object.keys(S.seen).filter((k) => BY_ID[k]).length;
    const streak = currentStreak();

    const dailyCard = dRes
      ? `<section class="card hero" aria-label="Günün kökü">
          <div class="hero-row"><span class="eyebrow">Günün kökü · ${prettyDate()}</span><span class="hero-meta">🔥 ${streak} gün</span></div>
          <div class="hero-word">${R.anchor}</div>
          <div class="daily-marks" aria-label="Sonuç">${dRes.langOk ? "✅" : "❌"} ${marksFor(dRes)}</div>
          <div class="hero-row"><span class="hero-meta">${signed(dRes.pts)} puan · Yenisi ${untilMidnight()} sonra</span></div>
          <button class="btn block" id="shareDaily">${ICON_SHARE} Sonucu paylaş</button>
        </section>`
      : `<section class="card hero" aria-label="Günün kökü">
          <div class="hero-row"><span class="eyebrow">Günün kökü · ${prettyDate()}</span><span class="hero-meta">🔥 ${streak} gün</span></div>
          <div class="hero-word">?</div>
          <p>Herkes için aynı kök. Bir tur, tek şans. Her gün oynayıp serini büyüt.</p>
          <button class="btn block" id="playDaily">Bugünün kökünü çöz</button>
        </section>`;

    view.innerHTML = `<div class="screen">
      <header class="brand">${LOGO}<div><h1>Kök Avcısı</h1><small>Kelimelerin akrabalarını bul</small></div></header>
      ${dailyCard}
      <section class="card">
        <span class="eyebrow">Serbest oyun</span>
        <h2>${ROUNDS_PER_GAME} kök, ${ROUNDS_PER_GAME} tur</h2>
        <p class="muted">Henüz görmediğin kökler önce gelir. Rekorun: <b>${S.best}</b></p>
        <button class="btn block ghost" id="playFree">Oyunu başlat</button>
      </section>
      <div class="stats-grid">
        <div class="stat-tile"><b>${seenCount}<small style="font-size:0.9rem;color:var(--muted)">/${ROOTS.length}</small></b><span>Öğrenilen kök</span><div class="meter"><i style="width:${Math.round(seenCount / ROOTS.length * 100)}%"></i></div></div>
        <div class="stat-tile"><b class="flame">${streak}</b><span>Günlük seri · en uzun ${S.bestStreak}</span></div>
        <div class="stat-tile"><b>${S.games}</b><span>Oynanan oyun</span></div>
        <div class="stat-tile"><b>${S.best}</b><span>Serbest oyun rekoru</span></div>
      </div>
    </div>`;
    const pd = $("#playDaily"); if (pd) pd.addEventListener("click", () => { feedback("tap"); startGame("daily"); });
    const sd = $("#shareDaily"); if (sd) sd.addEventListener("click", () => shareDaily());
    $("#playFree").addEventListener("click", () => { feedback("tap"); startGame("free"); });
    if (dRes) homeTimer = setInterval(() => { if (tab === "home" && !G) renderHome(); else clearInterval(homeTimer); }, 60000);
  }

  const ICON_SHARE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function dailyShareText() {
    const res = S.daily[dateKey()];
    if (!res) return "";
    return `Kök Avcısı · ${prettyDate()}\n${res.langOk ? "✅" : "❌"} Dil\n${marksFor(res)}\n${signed(res.pts)} puan · 🔥 ${currentStreak()} gün`;
  }
  async function shareDaily() {
    const text = dailyShareText();
    feedback("tap");
    try {
      if (Share) { await Share.share({ title: "Kök Avcısı", text, dialogTitle: "Sonucu paylaş" }); return; }
      if (navigator.share) { await navigator.share({ text }); return; }
    } catch (e) { if (e && /cancel/i.test(String(e.message || e))) return; }
    try { await navigator.clipboard.writeText(text); toast("Sonuç panoya kopyalandı"); }
    catch (e) { toast("Paylaşılamadı"); }
  }

  /* ================= Oyun ================= */
  function startGame(mode) {
    let order;
    if (mode === "daily") order = [dailyRootId()];
    else {
      const unseen = shuffle(ROOTS.filter((r) => !S.seen[r.id]).map((r) => r.id));
      const seen = shuffle(ROOTS.filter((r) => S.seen[r.id]).map((r) => r.id));
      order = unseen.concat(seen).slice(0, ROUNDS_PER_GAME);
      order = shuffle(order);
    }
    animNext = true;
    G = { mode, order, r: 0, score: 0, history: [], exitArmed: 0 };
    setupRound();
    document.body.classList.add("in-game");
    $("#tabbar").hidden = true;
    renderGame();
    window.scrollTo(0, 0);
  }
  const cur = () => BY_ID[G.order[G.r]];
  function setupRound() {
    Object.assign(G, { phase: "lang", langPick: null, picks: [], roundPts: 0, perfect: false });
    G.tiles = shuffle(cur().words.map((_, i) => i));
  }
  function addScore(n) {
    G.score = Math.max(0, G.score + n);
    const el = $("#gScore");
    if (el) { el.textContent = G.score; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
  }
  function chooseLang(l) {
    G.langPick = l;
    const ok = l === cur().lang;
    if (ok) { G.roundPts += 10; feedback("good"); } else feedback("bad");
    G.phase = "pick";
    renderGame();
    if (ok) addScore(10);
  }
  function toggleTile(i) {
    const k = G.picks.indexOf(i);
    if (k >= 0) G.picks.splice(k, 1); else G.picks.push(i);
    feedback("tap");
    const b = $(`.tile[data-i="${i}"]`);
    if (b) b.setAttribute("aria-pressed", String(k < 0));
    updatePickBar();
  }
  function check() {
    const R = cur();
    let pts = 0, found = 0, missed = 0, wrong = 0;
    R.words.forEach((w, i) => {
      const p = G.picks.includes(i);
      if (w.ok && p) { pts += 10; found++; }
      else if (w.ok) missed++;
      else if (p) { pts -= 5; wrong++; }
    });
    G.perfect = missed === 0 && wrong === 0;
    if (G.perfect) pts += 20;
    G.roundPts += pts;
    G.result = { found, missed, wrong };
    G.phase = "reveal";
    S.seen[R.id] = true;
    G.history.push({ id: R.id, pts: G.roundPts, perfect: G.perfect });

    if (G.mode === "daily") {
      const today = dateKey();
      const y = new Date(); y.setDate(y.getDate() - 1);
      S.streak = S.lastDaily === dateKey(y) ? S.streak + 1 : S.lastDaily === today ? S.streak : 1;
      S.lastDaily = today;
      S.bestStreak = Math.max(S.bestStreak, S.streak);
      S.daily[today] = { id: R.id, pts: G.roundPts, langOk: G.langPick === R.lang, found, missed, wrong };
      S.games++;
    }
    save();
    renderGame();
    addScore(pts);
    if (G.perfect) feedback("perfect"); else if (found > wrong) feedback("good"); else feedback("bad");
  }
  function nextRound() {
    feedback("tap");
    animNext = true;
    G.r++;
    if (G.r >= G.order.length) {
      G.phase = "end";
      S.games++;
      G.newBest = G.score > S.best;
      if (G.newBest) S.best = G.score;
      save();
    } else setupRound();
    renderGame();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function quitGame() { setTab("home"); }

  const ICON_X = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;

  function gameTop() {
    const n = G.order.length;
    const bars = G.order.map((_, i) => `<i class="${G.phase === "end" || i < G.r ? "done" : i === G.r ? "now" : ""}"></i>`).join("");
    return `<div class="game-top">
      <button class="icon-btn" id="gQuit" aria-label="Oyundan çık">${ICON_X}</button>
      <div class="progress" aria-label="Tur ${Math.min(G.r + 1, n)} / ${n}">${bars}</div>
      <div class="score-pill" id="gScore" aria-label="Puan">${G.score}</div>
    </div>`;
  }

  function renderGame() {
    if (G.phase === "end") return renderEnd();
    const R = cur();
    const okCount = R.words.filter((w) => w.ok).length;
    const label = G.mode === "daily" ? `Günün kökü · ${prettyDate()}` : `Tur ${G.r + 1} / ${G.order.length}`;
    let html = `<div class="screen game">${gameTop()}
      <div class="anchor-block"><span class="eyebrow">${label}</span><div class="anchor">${anchorHTML(R)}</div></div>`;
    let bar = "";

    if (G.phase === "lang") {
      html += `<p class="q">${R.q || "Bu kelime Türkçeye hangi dilden geldi?"}</p>
        <div class="lang-grid">${LANGS.map((l) => `<button class="chip" data-lang="${l}">${l}</button>`).join("")}</div>`;
    } else {
      const right = G.langPick === R.lang;
      html += `<div class="verdict">
          ${right ? `<span class="pill good">Doğru · +10</span>` : `<span class="pill bad">Senin cevabın: ${G.langPick}</span>`}
          <span>${right ? "Kökü buldun." : `Doğrusu ${R.lang}${R.via ? ", " + R.via.toLowerCase() : ""}.`}</span>
        </div>
        <div class="plate"><div class="stamps">${R.root.map((c) => `<span class="stamp">${c}</span>`).join("")}</div>
          <div class="plate-text"><b>${R.lang} kök</b><span>Anlamı: ${R.meaning}${R.via ? ` (${R.via})` : ""}</span></div></div>`;

      const reveal = G.phase === "reveal";
      html += `<div class="task"><p>${reveal ? "Kelime ailesi" : "Bu kökten gelenleri seç"}</p>
        <small id="pickInfo">${reveal ? `${G.result.found}/${okCount} bulundu` : `${okCount} akraba var`}</small></div>
        <div class="tiles">`;
      G.tiles.forEach((i) => {
        const w = R.words[i];
        const p = G.picks.includes(i);
        if (!reveal) {
          html += `<button class="tile" data-i="${i}" aria-pressed="${p}"><span class="w">${w.w}</span></button>`;
        } else {
          let cls = "calm", tag = "Akraba değil";
          if (w.ok && p) { cls = "hit"; tag = "Buldun · +10"; }
          else if (w.ok) { cls = "missed"; tag = "Kaçırdın"; }
          else if (p) { cls = "wrong"; tag = "Tuzak · −5"; }
          html += `<button class="tile ${cls}" disabled><span class="tag">${tag}</span><span class="w">${w.w}</span><span class="g">${w.g}</span></button>`;
        }
      });
      html += `</div>`;

      if (!reveal) {
        bar = `<span class="actionbar-info" id="pickCount">${G.picks.length} seçili</span>
          <button class="btn" id="gCheck" ${G.picks.length ? "" : "disabled"}>Kontrol et</button>`;
      } else {
        html += (G.perfect ? `<div class="perfect-banner">Kusursuz tur! +20</div>` : "") +
          `<div class="legend"><span><i class="l-hit"></i>Buldun</span><span><i class="l-miss"></i>Kaçırdın</span><span><i class="l-bad"></i>Tuzağa düştün</span></div>
          <div class="note"><h3>Bunu biliyor muydun?</h3><p>${R.note}</p></div>`;
        if (G.mode === "daily") {
          bar = `<button class="btn ghost" id="gShare">${ICON_SHARE} Paylaş</button><button class="btn" id="gDone">Bitti</button>`;
        } else {
          bar = `<span class="actionbar-info">Bu tur <em>${signed(G.roundPts)}</em></span>
            <button class="btn" id="gNext">${G.r + 1 >= G.order.length ? "Sonuçlar" : "Sonraki kök"}</button>`;
        }
      }
    }
    html += `</div>`;
    if (bar) html += `<div class="actionbar"><div class="actionbar-inner">${bar}</div></div>`;
    view.innerHTML = html;

    $("#gQuit").addEventListener("click", () => { feedback("tap"); quitGame(); });
    $$(".chip[data-lang]").forEach((b) => b.addEventListener("click", () => chooseLang(b.dataset.lang)));
    $$(".tile[data-i]").forEach((b) => b.addEventListener("click", () => toggleTile(+b.dataset.i)));
    const c = $("#gCheck"); if (c) c.addEventListener("click", check);
    const n = $("#gNext"); if (n) n.addEventListener("click", nextRound);
    const sh = $("#gShare"); if (sh) sh.addEventListener("click", shareDaily);
    const d = $("#gDone"); if (d) d.addEventListener("click", () => { feedback("tap"); setTab("home"); });
  }
  function updatePickBar() {
    const pc = $("#pickCount"); if (pc) pc.textContent = `${G.picks.length} seçili`;
    const c = $("#gCheck"); if (c) c.disabled = G.picks.length === 0;
  }

  function renderEnd() {
    const perfects = G.history.filter((h) => h.perfect).length;
    const max = G.order.reduce((s, id) => s + 30 + BY_ID[id].words.filter((w) => w.ok).length * 10, 0);
    view.innerHTML = `<div class="screen game">${gameTop()}
      <span class="eyebrow">Oyun bitti</span>
      <div><div class="final-score">${G.score}</div>
        <p class="muted">${max} puan üzerinden · ${perfects} kusursuz tur${G.newBest ? " · <b style=\"color:var(--good)\">Yeni rekor!</b>" : ""}</p></div>
      <section class="card"><span class="eyebrow">Bu oyunda karşılaştığın kökler</span>
        <ul class="log">${G.history.map((h) => { const R = BY_ID[h.id]; return `<li><span class="mini">${rootLabel(R)}</span>
          <span class="desc"><b>${R.anchor}</b><span>${R.lang} · ${R.meaning}</span></span><span class="pts">${signed(h.pts)}</span></li>`; }).join("")}</ul>
        <p class="muted" style="font-size:0.86rem">Hepsi artık Sözlük'te.</p>
      </section>
    </div>
    <div class="actionbar"><div class="actionbar-inner">
      <button class="btn ghost" id="eHome">Ana sayfa</button><button class="btn" id="eAgain">Yeniden oyna</button>
    </div></div>`;
    $("#gQuit").addEventListener("click", () => { feedback("tap"); quitGame(); });
    $("#eHome").addEventListener("click", () => { feedback("tap"); setTab("home"); });
    $("#eAgain").addEventListener("click", () => { feedback("tap"); startGame("free"); });
    if (G.newBest) feedback("perfect");
  }

  /* ================= Sözlük ================= */
  const ICON_CHEV = `<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const ICON_LOCK = `<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;

  function renderDict() {
    const seenCount = ROOTS.filter((r) => S.seen[r.id]).length;
    let html = `<div class="screen"><h1 class="screen-title">Sözlük</h1>
      <p class="screen-sub">${seenCount} / ${ROOTS.length} kök açıldı. Oynadıkça yenileri açılır.</p>`;
    LANGS.slice(1).concat(LANGS[0]).forEach((lang) => {
      const list = ROOTS.filter((r) => r.lang === lang);
      if (!list.length) return;
      const open = list.filter((r) => S.seen[r.id]).length;
      html += `<div class="dict-group"><h3><span>${lang}</span><span>${open}/${list.length}</span></h3>`;
      list.forEach((R) => {
        const ok = !!S.seen[R.id];
        html += ok
          ? `<button class="dict-row" data-id="${R.id}"><span class="mini">${rootLabel(R)}</span><span class="desc"><b>${R.anchor}</b><span>${R.meaning}</span></span>${ICON_CHEV}</button>`
          : `<div class="dict-row locked" aria-label="Kilitli kök"><span class="mini">• • •</span><span class="desc"><b>Kilitli</b><span>Oyunda karşılaşınca açılır</span></span>${ICON_LOCK}</div>`;
      });
      html += `</div>`;
    });
    html += `</div>`;
    view.innerHTML = html;
    $$(".dict-row[data-id]").forEach((b) => b.addEventListener("click", () => { feedback("tap"); openSheet(b.dataset.id); }));
  }

  function openSheet(id) {
    const R = BY_ID[id];
    const sheet = $("#sheet");
    const fam = R.words.filter((w) => w.ok);
    const traps = R.words.filter((w) => !w.ok);
    const li = (w, ok) => `<li><span class="mark ${ok ? "ok" : "no"}">${ok ? "✓" : "✕"}</span><div><b>${w.w}</b><span>${w.g}</span></div></li>`;
    sheet.innerHTML = `<div class="sheet-inner">
      <div class="grabber"></div>
      <div class="sheet-head"><div><span class="eyebrow">${R.lang}${R.via ? " · " + R.via : ""}</span><div class="anchor">${R.anchor}</div></div>
        <button class="icon-btn" id="sheetClose" aria-label="Kapat">${ICON_X}</button></div>
      <div class="plate"><div class="stamps">${R.root.map((c) => `<span class="stamp">${c}</span>`).join("")}</div>
        <div class="plate-text"><b>${R.lang} kök</b><span>Anlamı: ${R.meaning}</span></div></div>
      <section class="card"><span class="eyebrow">Kelime ailesi</span><div class="word-list"><ul>${fam.map((w) => li(w, true)).join("")}</ul></div></section>
      <section class="card"><span class="eyebrow">Benzeyen ama akraba olmayanlar</span><div class="word-list"><ul>${traps.map((w) => li(w, false)).join("")}</ul></div></section>
      <div class="note"><h3>Bunu biliyor muydun?</h3><p>${R.note}</p></div>
    </div>`;
    sheet.hidden = false; $("#sheetBackdrop").hidden = false;
    sheet.scrollTop = 0;
    $("#sheetClose").addEventListener("click", closeSheet);
  }
  function closeSheet() { $("#sheet").hidden = true; $("#sheetBackdrop").hidden = true; }
  $("#sheetBackdrop").addEventListener("click", closeSheet);

  /* ================= Ayarlar ================= */
  let confirmReset = false;
  function renderSettings() {
    const sw = (id, on) => `<button class="switch" id="${id}" role="switch" aria-checked="${on}"></button>`;
    view.innerHTML = `<div class="screen"><h1 class="screen-title">Ayarlar</h1>
      <div class="set-list">
        <div class="set-row"><div class="label"><b>Ses</b><span>Doğru ve yanlışta kısa sesler</span></div>${sw("swSound", S.sound)}</div>
        <div class="set-row"><div class="label"><b>Titreşim</b><span>Dokunuşlarda hafif geri bildirim</span></div>${sw("swHaptic", S.haptic)}</div>
        <div class="set-row"><div class="label"><b>Tema</b></div>
          <div class="seg" role="group" aria-label="Tema">
            ${[["system", "Sistem"], ["light", "Açık"], ["dark", "Koyu"]].map(([v, l]) => `<button data-theme-opt="${v}" aria-pressed="${S.theme === v}">${l}</button>`).join("")}
          </div></div>
      </div>
      <section class="card">
        <h2>İlerlemeyi sıfırla</h2>
        <p class="muted">Sözlük, rekor ve günlük seri silinir. Ayarların kalır.</p>
        ${confirmReset
          ? `<p><b>Emin misin? Bu işlem geri alınamaz.</b></p><div class="confirm-row"><button class="btn ghost" id="rsNo">Vazgeç</button><button class="btn danger-fill" id="rsYes">Evet, sıfırla</button></div>`
          : `<button class="btn ghost danger block" id="rsAsk">İlerlemeyi sıfırla</button>`}
      </section>
      <p class="about">Kök Avcısı · ${ROOTS.length} kök · 5 dil<br>Kökenler Türkçe etimoloji sözlüklerindeki yaygın görüşlere dayanır.</p>
    </div>`;
    $("#swSound").addEventListener("click", () => { S.sound = !S.sound; save(); feedback("tap"); renderSettings(); });
    $("#swHaptic").addEventListener("click", () => { S.haptic = !S.haptic; save(); feedback("tap"); renderSettings(); });
    $$("[data-theme-opt]").forEach((b) => b.addEventListener("click", () => { S.theme = b.dataset.themeOpt; save(); applyTheme(); feedback("tap"); renderSettings(); }));
    const a = $("#rsAsk"); if (a) a.addEventListener("click", () => { confirmReset = true; feedback("tap"); renderSettings(); });
    const no = $("#rsNo"); if (no) no.addEventListener("click", () => { confirmReset = false; renderSettings(); });
    const yes = $("#rsYes"); if (yes) yes.addEventListener("click", () => {
      Object.assign(S, { best: 0, games: 0, seen: {}, daily: {}, streak: 0, bestStreak: 0, lastDaily: null });
      confirmReset = false; save(); feedback("bad"); toast("İlerleme sıfırlandı"); renderSettings();
    });
  }

  /* ================= Android geri tuşu ================= */
  function handleBack() {
    if (!$("#sheet").hidden) { closeSheet(); return; }
    if (G) {
      if (G.phase === "end" || (G.mode === "daily" && G.phase === "reveal")) { setTab("home"); return; }
      const now = Date.now();
      if (now - G.exitArmed < 2000) { quitGame(); return; }
      G.exitArmed = now;
      toast("Oyundan çıkmak için tekrar geri'ye bas");
      return;
    }
    if (tab !== "home") { setTab("home"); return; }
    if (AppP) AppP.exitApp();
  }
  if (AppP) { try { AppP.addListener("backButton", handleBack); } catch (e) { /* yok */ } }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") handleBack(); });

  /* ================= Başlat ================= */
  (async function boot() {
    await loadStore();
    applyTheme();
    setTab("home");
    // Uygulama arka plandan dönünce günün kökü ve geri sayım güncellensin
    document.addEventListener("visibilitychange", () => { if (!document.hidden && !G && tab === "home") renderHome(); });
  })();
})();
