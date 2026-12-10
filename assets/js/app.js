/* ============================================================
   CRAM MODE - app logic (vanilla JS, no dependencies)
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.REVIEW_DATA;
  var SUBJECTS = DATA.subjects;
  var byId = {};
  SUBJECTS.forEach(function (s) { byId[s.id] = s; });

  var STORE_KEY = "crammode.v1";
  var BOSS_SIZE = 50;

  function defaultStore() {
    return { xp: 0, best: {}, bossBest: null, answered: {}, theme: null, sound: true };
  }

  var store = loadStore();
  var session = null;

  var main = document.getElementById("main");
  var live = document.getElementById("live");
  var xpChip = document.getElementById("xpChip");
  var levelChip = document.getElementById("levelChip");
  var xpFill = document.getElementById("xpFill");
  var soundBtn = document.getElementById("soundBtn");
  var themeBtn = document.getElementById("themeBtn");

  /* ---------------- utilities ---------------- */

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function levelFor(xp) { return 1 + Math.floor(xp / 150); }
  function levelProgress(xp) {
    var lvl = levelFor(xp);
    var into = xp - (lvl - 1) * 150;
    return { lvl: lvl, into: into, need: 150, pct: Math.min(100, (into / 150) * 100) };
  }

  function rankFor(pct) {
    if (pct >= 90) return "S";
    if (pct >= 80) return "A";
    if (pct >= 70) return "B";
    if (pct >= 60) return "C";
    return "D";
  }

  function rankLine(pct) {
    if (pct >= 90) return "Untouchable. The exam should be scared of you.";
    if (pct >= 80) return "Strong run. Sweep up the misses and you are golden.";
    if (pct >= 70) return "Solid base. One more lap locks it in.";
    if (pct >= 60) return "The ideas are there. Re-read the notes, then run it back.";
    return "Early days. Hit the Learn tab first, then try again.";
  }

  function pad2(n) { return String(n).padStart(2, "0"); }

  function formatElapsed(ms) {
    var total = Math.max(0, Math.round(ms / 1000));
    var m = Math.floor(total / 60);
    var s = total % 60;
    return m + ":" + pad2(s);
  }

  /* ---------------- persistence ---------------- */

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultStore();
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return defaultStore();

      var xp = Number(parsed.xp);
      xp = isFinite(xp) ? Math.max(0, Math.floor(xp)) : 0;

      var best = {};
      if (parsed.best && typeof parsed.best === "object") {
        Object.keys(parsed.best).forEach(function (k) {
          var b = parsed.best[k];
          if (b && typeof b === "object" && isFinite(Number(b.pct))) best[k] = b;
        });
      }

      var bossBest = parsed.bossBest;
      if (!bossBest || typeof bossBest !== "object" || !isFinite(Number(bossBest.pct))) bossBest = null;

      var answered = {};
      if (parsed.answered && typeof parsed.answered === "object") {
        Object.keys(parsed.answered).forEach(function (k) {
          var r = parsed.answered[k];
          if (r && typeof r === "object" && isFinite(Number(r.right)) && isFinite(Number(r.wrong))) {
            answered[k] = { right: Number(r.right), wrong: Number(r.wrong) };
          }
        });
      }

      return {
        xp: xp,
        best: best,
        bossBest: bossBest,
        answered: answered,
        theme: parsed.theme === "light" || parsed.theme === "dark" ? parsed.theme : null,
        sound: parsed.sound !== false
      };
    } catch (e) {
      return defaultStore();
    }
  }

  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* private mode */ }
  }

  /* ---------------- theme ---------------- */

  function resolveTheme() {
    if (store.theme === "light" || store.theme === "dark") return store.theme;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme() {
    var theme = resolveTheme();
    document.documentElement.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#101115" : "#f1f1ea");
    if (themeBtn) {
      themeBtn.textContent = theme === "dark" ? "GO LIGHT" : "GO DARK";
    }
  }

  function toggleTheme() {
    store.theme = resolveTheme() === "dark" ? "light" : "dark";
    saveStore();
    applyTheme();
  }

  /* ---------------- sound ---------------- */

  var audioCtx = null;

  function beep(kind) {
    if (!store.sound) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var ctx = audioCtx;
      var now = ctx.currentTime;
      var play = function (freq, t0, dur, type, gain) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = type || "sine";
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, now + t0);
        g.gain.exponentialRampToValueAtTime(gain || 0.05, now + t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, now + t0 + dur);
        o.connect(g); g.connect(ctx.destination);
        o.start(now + t0); o.stop(now + t0 + dur + 0.03);
      };
      if (kind === "correct") { play(523.25, 0, 0.12, "sine", 0.05); play(783.99, 0.07, 0.16, "sine", 0.05); }
      else if (kind === "wrong") { play(196, 0, 0.16, "square", 0.025); play(146.83, 0.09, 0.2, "square", 0.025); }
      else if (kind === "finish") { [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { play(f, i * 0.09, 0.2, "sine", 0.05); }); }
    } catch (e) { /* audio unavailable */ }
  }

  function renderSound() {
    if (!soundBtn) return;
    soundBtn.textContent = store.sound ? "SOUND ON" : "SOUND OFF";
  }

  /* ---------------- confetti ---------------- */

  var canvas = document.getElementById("confetti");
  var cctx = canvas ? canvas.getContext("2d") : null;
  var particles = [];
  var confettiRAF = null;

  function resizeCanvas() {
    if (!canvas) return;
    var dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function burstConfetti(count) {
    if (!cctx) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var colors = ["#FF5A2E", "#C9F73A", "#2F6FE8", "#3E8E5A", "#D9941B", "#C2417B"];
    for (var i = 0; i < count; i++) {
      particles.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 260,
        y: window.innerHeight * 0.32,
        vx: (Math.random() - 0.5) * 11,
        vy: Math.random() * -9 - 2,
        g: 0.25 + Math.random() * 0.16,
        size: 5 + Math.random() * 7,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.32,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0,
        ttl: 110 + Math.random() * 60,
        shape: Math.random() < 0.35 ? "circle" : "rect"
      });
    }
    if (!confettiRAF) confettiRAF = requestAnimationFrame(tickConfetti);
  }

  function tickConfetti() {
    cctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter(function (p) { return p.life < p.ttl && p.y < window.innerHeight + 60; });
    particles.forEach(function (p) {
      p.life++;
      p.vy += p.g;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.995;
      p.rot += p.vr;
      cctx.save();
      cctx.translate(p.x, p.y);
      cctx.rotate(p.rot);
      cctx.globalAlpha = Math.max(0, 1 - p.life / p.ttl);
      cctx.fillStyle = p.color;
      if (p.shape === "circle") {
        cctx.beginPath();
        cctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        cctx.fill();
      } else {
        cctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
      }
      cctx.restore();
    });
    if (particles.length) {
      confettiRAF = requestAnimationFrame(tickConfetti);
    } else {
      confettiRAF = null;
      cctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  /* ---------------- progress ---------------- */

  function subjectProgress(subject) {
    var mastered = 0;
    subject.questions.forEach(function (q) {
      var rec = store.answered[q.id];
      if (rec && rec.right > 0) mastered++;
    });
    var total = subject.questions.length;
    return { mastered: mastered, total: total, pct: total ? Math.round((mastered / total) * 100) : 0 };
  }

  function totalMastered() {
    var n = 0;
    SUBJECTS.forEach(function (s) { n += subjectProgress(s).mastered; });
    return n;
  }

  function totalQuestions() {
    var n = 0;
    SUBJECTS.forEach(function (s) { n += s.questions.length; });
    return n;
  }

  function missedQuestions(subject) {
    return subject.questions.filter(function (q) {
      var rec = store.answered[q.id];
      return rec && rec.wrong > 0;
    });
  }

  function recordAnswer(q, correct) {
    if (q.generated) return; // generated questions are ephemeral; keep storage small
    var rec = store.answered[q.id] || { right: 0, wrong: 0 };
    if (correct) rec.right++; else rec.wrong++;
    store.answered[q.id] = rec;
    saveStore();
  }

  /* ---------------- Smart Study (freshly generated questions) ---------------- */

  var SMART_SUBJECTS = { eapp: true, pe: true };
  var SMART_BATCH = 12;
  var genCounter = 0;

  function genId() {
    genCounter++;
    return "gen-" + Date.now().toString(36) + "-" + genCounter;
  }

  function pickOne(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function isSmartSubject(subject) {
    return !!(subject && SMART_SUBJECTS[subject.id]);
  }

  function packingCategories(subject) {
    var note = null;
    subject.notes.forEach(function (n) { if (n.title === "What to bring") note = n; });
    if (!note) return [];
    var cats = [];
    note.bullets.forEach(function (b) {
      var m = b.match(/^([^:]+):\s*(.+)$/);
      if (!m) return;
      cats.push({
        name: m[1].trim(),
        items: m[2].replace(/\.$/, "").split(", ").map(function (s) { return s.trim(); }).filter(Boolean)
      });
    });
    return cats;
  }

  function makeTermQuestion(subject) {
    var terms = subject.terms;
    var t = pickOne(terms);
    var others = shuffle(terms.filter(function (x) { return x.term !== t.term && x.def !== t.def; })).slice(0, 3);
    if (others.length < 3) return null;
    var options = shuffle([t.def].concat(others.map(function (o) { return o.def; })));
    return {
      id: genId(), generated: true, topic: "Smart Study - key terms",
      q: 'What does "' + t.term + '" mean?',
      options: options,
      answer: options.indexOf(t.def),
      explain: t.term + ": " + t.def
    };
  }

  function makeDefinitionQuestion(subject) {
    var terms = subject.terms;
    var t = pickOne(terms);
    var others = shuffle(terms.filter(function (x) { return x.term !== t.term; })).slice(0, 3);
    if (others.length < 3) return null;
    var options = shuffle([t.term].concat(others.map(function (o) { return o.term; })));
    return {
      id: genId(), generated: true, topic: "Smart Study - key terms",
      q: "Which term matches this description? \"" + t.def + "\"",
      options: options,
      answer: options.indexOf(t.term),
      explain: t.term + ": " + t.def
    };
  }

  function makePackingQuestion(subject) {
    var cats = packingCategories(subject);
    if (cats.length < 4) return null;
    var target = pickOne(cats);
    var item = pickOne(target.items);
    var otherCats = cats.filter(function (c) { return c.name !== target.name; });
    var kind = Math.random();

    if (kind < 0.4) {
      var names = shuffle([target.name].concat(shuffle(otherCats).slice(0, 3).map(function (c) { return c.name; })));
      return {
        id: genId(), generated: true, topic: "Smart Study - packing list",
        q: 'Which packing category does "' + item + '" belong to?',
        options: names,
        answer: names.indexOf(target.name),
        explain: item + " is in the " + target.name + " list."
      };
    }

    if (kind < 0.7) {
      var pool = [];
      otherCats.forEach(function (c) { c.items.forEach(function (i) { pool.push(i); }); });
      var opts = shuffle([item].concat(shuffle(pool).slice(0, 3)));
      return {
        id: genId(), generated: true, topic: "Smart Study - packing list",
        q: 'Which of these belongs in the "' + target.name + '" packing list?',
        options: opts,
        answer: opts.indexOf(item),
        explain: item + " is in the " + target.name + " list."
      };
    }

    var outsiders = [];
    otherCats.forEach(function (c) { c.items.forEach(function (i) { outsiders.push({ item: i, cat: c.name }); }); });
    var outsider = pickOne(outsiders);
    var insiders = shuffle(target.items).slice(0, 3);
    var all = shuffle(insiders.concat([outsider.item]));
    return {
      id: genId(), generated: true, topic: "Smart Study - packing list",
      q: 'Which of these is NOT part of the "' + target.name + '" list?',
      options: all,
      answer: all.indexOf(outsider.item),
      explain: outsider.item + " belongs to " + outsider.cat + "; the other options are all in " + target.name + "."
    };
  }

  function generateQuestions(subject, count) {
    var makers = [];
    if (subject.terms && subject.terms.length >= 4) makers.push(makeTermQuestion, makeDefinitionQuestion);
    if (subject.id === "pe") makers.push(makePackingQuestion);
    if (!makers.length) return [];
    var out = [];
    var seen = {};
    var guard = 0;
    while (out.length < count && guard < count * 25) {
      guard++;
      var q = pickOne(makers)(subject);
      if (!q || seen[q.q]) continue;
      seen[q.q] = true;
      out.push(q);
    }
    return out;
  }

  function practiceSet(subject) {
    var extra = isSmartSubject(subject) ? generateQuestions(subject, SMART_BATCH) : [];
    return { questions: shuffle(subject.questions.concat(extra)), smart: extra.length > 0 };
  }

  /* ---------------- header ---------------- */

  function renderHeader() {
    var lp = levelProgress(store.xp);
    if (xpChip) xpChip.textContent = store.xp + " XP";
    if (levelChip) levelChip.textContent = "LVL " + lp.lvl;
    if (xpFill) xpFill.style.width = lp.pct + "%";
  }

  /* ---------------- schedule ---------------- */

  function parseHM(s) { var p = s.split(":"); return Number(p[0]) * 60 + Number(p[1]); }

  function scheduleStatus() {
    var d = new Date();
    var now = d.getHours() * 60 + d.getMinutes();
    var i, block, a, b;
    for (i = 0; i < DATA.schedule.length; i++) {
      block = DATA.schedule[i];
      a = parseHM(block.start); b = parseHM(block.end);
      if (now >= a && now < b) return { block: block, state: "now" };
    }
    var next = null;
    for (i = 0; i < DATA.schedule.length; i++) {
      block = DATA.schedule[i];
      a = parseHM(block.start);
      if (now < a && (!next || a < parseHM(next.start))) next = block;
    }
    return next ? { block: next, state: "next" } : { block: null, state: null };
  }

  function subjectForBlock(block) { return block.subjectId ? byId[block.subjectId] : null; }

  /* ---------------- routing ---------------- */

  function parseRoute() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    if (!parts.length) return { view: "home" };
    if (parts[0] === "boss") return { view: "boss" };
    if (parts[0] === "s" && parts[1] && byId[parts[1]]) {
      return { view: "subject", id: parts[1], tab: parts[2] === "practice" ? "practice" : "learn" };
    }
    return { view: "home" };
  }

  function navigate(hash) {
    if (location.hash === hash) renderRoute();
    else location.hash = hash;
  }

  function sessionMatchesRoute(route) {
    if (!session) return false;
    if (session.mode === "boss") return route.view === "boss";
    return route.view === "subject" && route.tab === "practice" && route.id === session.subjectId;
  }

  function renderRoute() {
    var route = parseRoute();
    if (session && !sessionMatchesRoute(route)) session = null;

    if (route.view === "home") {
      renderHome();
    } else if (route.view === "boss") {
      if (session && session.active) renderQuiz();
      else if (session && session.finished) renderResults();
      else renderBossIntro();
    } else {
      if (route.tab === "practice") {
        if (session && session.active) renderQuiz();
        else if (session && session.finished) renderResults();
        else renderPracticeIntro(byId[route.id]);
      } else {
        renderLearn(byId[route.id]);
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    if (!(session && session.active)) {
      var heading = main.querySelector("h1");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      } else {
        main.focus({ preventScroll: true });
      }
    }
  }

  /* ---------------- shared partials ---------------- */

  function tabsFor(subject, active) {
    return (
      '<nav class="tabs" aria-label="Subject sections">' +
        '<a class="tab' + (active === "learn" ? " is-active" : "") + '" href="#/s/' + subject.id + '/learn"' + (active === "learn" ? ' aria-current="page"' : "") + ">Learn</a>" +
        '<a class="tab' + (active === "practice" ? " is-active" : "") + '" href="#/s/' + subject.id + '/practice"' + (active === "practice" ? ' aria-current="page"' : "") + ">Practice</a>" +
      "</nav>"
    );
  }

  function subjectHeader(subject, activeTab) {
    var prog = subjectProgress(subject);
    return (
      '<header class="subject-head" style="--subj:' + subject.color + '">' +
        '<a class="backlink" href="#/">&#8592; All subjects</a>' +
        '<div class="subject-title-row">' +
          '<span class="subject-mark" aria-hidden="true">' + esc(subject.mark) + "</span>" +
          '<div class="subject-title">' +
            '<h1>' + esc(subject.name) + "</h1>" +
            '<p class="subject-sub">' + esc(subject.subtitle) + " &middot; " + esc(subject.time) + "</p>" +
          "</div>" +
          '<div class="subject-progress">' +
            '<span class="mono-label">' + prog.mastered + "/" + prog.total + " mastered</span>" +
            '<div class="bar"><span style="width:' + prog.pct + '%"></span></div>' +
          "</div>" +
        "</div>" +
        tabsFor(subject, activeTab) +
      "</header>"
    );
  }

  function questionCode(q) {
    return q.code ? '<pre class="code" tabindex="0" role="region" aria-label="' + esc(q.topic) + ' code example"><code>' + esc(q.code) + "</code></pre>" : "";
  }

  function ringSvg(pct, label) {
    var r = 52;
    var c = 2 * Math.PI * r;
    var dash = (pct / 100) * c;
    return (
      '<div class="score-ring">' +
        '<svg viewBox="0 0 120 120" aria-hidden="true">' +
          '<circle class="ring-track" cx="60" cy="60" r="' + r + '"></circle>' +
          '<circle class="ring-fill" cx="60" cy="60" r="' + r + '" stroke-dasharray="' + dash + " " + c + '"></circle>' +
        "</svg>" +
        '<div class="ring-label"><strong>' + pct + '%</strong><span>' + esc(label) + "</span></div>" +
      "</div>"
    );
  }

  /* ---------------- home ---------------- */

  function renderHome() {
    document.title = "Cram Mode - Exam Reviewer";
    var sched = scheduleStatus();
    var mastered = totalMastered();
    var total = totalQuestions();

    var rail = DATA.schedule.map(function (block) {
      var subj = subjectForBlock(block);
      var isNow = sched.block === block && sched.state === "now";
      var isNext = sched.block === block && sched.state === "next";
      var inner =
        '<span class="rail-time">' + block.start + " - " + block.end + "</span>" +
        '<span class="rail-name">' + (block.break ? "Break" : esc(subj.name)) + "</span>" +
        '<span class="rail-sub">' + (block.break ? "Stretch, water, breathe" : esc(subj.tag)) + "</span>" +
        (isNow ? '<span class="rail-badge now">NOW</span>' : isNext ? '<span class="rail-badge next">NEXT</span>' : "");
      if (block.break) {
        return '<li class="rail-item is-break">' + inner + "</li>";
      }
      return (
        '<li class="rail-item" style="--subj:' + subj.color + '">' +
          '<a href="#/s/' + subj.id + '/learn">' + inner + "</a>" +
        "</li>"
      );
    }).join("");

    var cards = SUBJECTS.map(function (s, i) {
      var p = subjectProgress(s);
      return (
        '<a class="subject-card pop" href="#/s/' + s.id + '/learn" style="--subj:' + s.color + '; --i:' + i + '">' +
          '<div class="subject-card-top">' +
            '<span class="subject-card-mark">' + esc(s.mark) + "</span>" +
            '<span class="subject-card-time">' + esc(s.time) + "</span>" +
          "</div>" +
          '<h3>' + esc(s.name) + "</h3>" +
          '<p>' + esc(s.subtitle) + "</p>" +
          '<div class="subject-card-bottom">' +
            '<div class="bar"><span style="width:' + p.pct + '%"></span></div>' +
            '<span class="mono-label">' + p.mastered + "/" + p.total + " mastered</span>" +
          "</div>" +
        "</a>"
      );
    }).join("");

    var bossBest = store.bossBest;
    main.innerHTML =
      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<p class="hero-eyebrow"><span class="dot"></span> Review day &middot; 6:00 to 12:00</p>' +
          '<h1>Five subjects.<br>One morning.<br><span class="hl">Cram mode: on.</span></h1>' +
          '<p class="hero-sub">DBMS, EAPP, PE, MySQL, and PHP in one place: notes, key terms, and ' + total + " quiz questions with instant feedback.</p>" +
          '<div class="hero-actions">' +
            '<a class="btn btn-primary" href="#/s/oracle2/learn">Start with Oracle II</a>' +
            '<a class="btn" href="#/boss">Final boss round</a>' +
          "</div>" +
        "</div>" +
        '<aside class="hero-stats" aria-label="Your progress">' +
          '<div class="stat"><span class="stat-num">' + store.xp + '</span><span class="stat-label">Total XP</span></div>' +
          '<div class="stat"><span class="stat-num">' + mastered + "/" + total + '</span><span class="stat-label">Questions mastered</span></div>' +
          '<div class="stat"><span class="stat-num">' + (bossBest ? bossBest.pct + "%" : "-") + '</span><span class="stat-label">Best boss score</span></div>' +
          '<div class="stat stat-quote"><span class="stat-label">"The exam is just a quiz you already practiced."</span></div>' +
        "</aside>" +
      "</section>" +

      '<section class="section" aria-labelledby="lineupTitle">' +
        '<div class="section-head">' +
          '<h2 id="lineupTitle">Today&#39;s lineup</h2>' +
          '<p class="section-note">Tap a block to jump straight in.</p>' +
        "</div>" +
        '<ol class="rail">' + rail + "</ol>" +
      "</section>" +

      '<section class="section" aria-labelledby="subjectsTitle">' +
        '<div class="section-head">' +
          '<h2 id="subjectsTitle">Pick your battle</h2>' +
          '<p class="section-note">' + mastered + " of " + total + " questions mastered so far.</p>" +
        "</div>" +
        '<div class="subject-grid">' + cards + "</div>" +
      "</section>" +

      '<section class="boss-banner">' +
        '<div class="boss-copy">' +
          '<p class="mono-label">Mixed round</p>' +
          '<h2>Final boss</h2>' +
          '<p>' + BOSS_SIZE + ' random questions from all five subjects. Double XP, one rank at the end.</p>' +
        "</div>" +
        '<a class="btn btn-lime" href="#/boss">Face the boss</a>' +
      "</section>";
  }

  /* ---------------- learn ---------------- */

  function renderLearn(subject) {
    document.title = subject.name + " - Cram Mode";
    var notes = subject.notes.map(function (n, i) {
      var items = n.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("");
      return (
        '<article class="note-block pop" style="--i:' + i + '">' +
          '<p class="mono-label accent" style="--subj:' + subject.color + '">' + esc(n.kicker) + "</p>" +
          "<h2>" + esc(n.title) + "</h2>" +
          "<ul>" + items + "</ul>" +
        "</article>"
      );
    }).join("");

    var terms = subject.terms.map(function (t) {
      return (
        '<button type="button" class="term-card" data-action="flip" aria-expanded="false">' +
          '<span class="term-front">' + esc(t.term) + '</span>' +
          '<span class="term-back">' + esc(t.def) + "</span>" +
        "</button>"
      );
    }).join("");

    main.innerHTML =
      subjectHeader(subject, "learn") +
      '<div class="learn-grid" style="--subj:' + subject.color + '">' +
        '<div class="notes">' + notes + "</div>" +
        '<aside class="terms-panel" style="--subj:' + subject.color + '">' +
          '<p class="mono-label accent">Flip deck</p>' +
          "<h2>Key terms</h2>" +
          '<p class="terms-hint">Tap a card to flip it.</p>' +
          '<div class="term-deck">' + terms + "</div>" +
        "</aside>" +
      "</div>" +
      '<section class="practice-cta" style="--subj:' + subject.color + '">' +
        "<h2>Ready to test it?</h2>" +
        "<p>" + subject.questions.length + " questions, instant feedback, and an explanation after every answer.</p>" +
        '<a class="btn btn-primary" href="#/s/' + subject.id + '/practice">Practice ' + subject.questions.length + " questions</a>" +
      "</section>";
  }

  /* ---------------- practice intro ---------------- */

  function renderPracticeIntro(subject) {
    document.title = "Practice " + subject.name + " - Cram Mode";
    var best = store.best[subject.id];
    var missed = missedQuestions(subject);
    var smart = isSmartSubject(subject);
    var roundSize = subject.questions.length + (smart ? SMART_BATCH : 0);
    main.innerHTML =
      subjectHeader(subject, "practice") +
      '<section class="intro-card" style="--subj:' + subject.color + '">' +
        '<p class="mono-label accent">Practice round</p>' +
        "<h2>" + esc(subject.name) + " drill</h2>" +
        "<p>" + (smart
          ? "All " + subject.questions.length + " bank questions plus " + SMART_BATCH + " freshly generated ones, in random order. Answer, get instant feedback, read the why, move on."
          : "All " + subject.questions.length + " questions in random order. Answer, get instant feedback, read the why, move on.") + "</p>" +
        (smart ? '<p class="mono-label">Smart Study &middot; new generated questions every round</p>' : "") +
        '<div class="intro-stats">' +
          '<div class="mini-stat"><strong>' + (best ? best.pct + "%" : "-") + "</strong><span>Best score</span></div>" +
          '<div class="mini-stat"><strong>' + subjectProgress(subject).mastered + "/" + subject.questions.length + "</strong><span>Mastered</span></div>" +
          '<div class="mini-stat"><strong>' + missed.length + "</strong><span>Missed before</span></div>" +
          (smart ? '<div class="mini-stat"><strong>+' + SMART_BATCH + "</strong><span>Fresh each round</span></div>" : "") +
        "</div>" +
        '<div class="intro-actions">' +
          '<button class="btn btn-primary" data-action="start-practice" data-subject="' + subject.id + '">Start practice (' + roundSize + ")</button>" +
          (missed.length ? '<button class="btn" data-action="start-missed" data-subject="' + subject.id + '">Drill my ' + missed.length + " misses</button>" : "") +
        "</div>" +
      "</section>";
  }

  /* ---------------- boss intro ---------------- */

  function renderBossIntro() {
    document.title = "Final Boss - Cram Mode";
    var best = store.bossBest;
    main.innerHTML =
      '<header class="subject-head boss-head" style="--subj:var(--ink)">' +
        '<a class="backlink" href="#/">&#8592; All subjects</a>' +
        '<div class="subject-title-row">' +
          '<span class="subject-mark" aria-hidden="true">&#9889;</span>' +
          '<div class="subject-title"><h1>Final boss</h1><p class="subject-sub">' + BOSS_SIZE + ' mixed questions &middot; 2x XP &middot; all five subjects</p></div>' +
        "</div>" +
      "</header>" +
      '<section class="intro-card boss-card">' +
        '<p class="mono-label accent">Mixed round</p>' +
        "<h2>Everything, all at once</h2>" +
        "<p>Random questions from DBMS, EAPP, PE, MySQL, and PHP. Every correct answer is worth double XP. You get a rank at the end.</p>" +
        '<div class="intro-stats">' +
          '<div class="mini-stat"><strong>' + (best ? best.pct + "%" : "-") + "</strong><span>Best score</span></div>" +
          '<div class="mini-stat"><strong>' + BOSS_SIZE + '</strong><span>Questions</span></div>' +
          '<div class="mini-stat"><strong>2x</strong><span>XP</span></div>' +
        "</div>" +
        '<div class="intro-actions"><button class="btn btn-lime" data-action="start-boss">Start the boss round</button></div>' +
      "</section>";
  }

  /* ---------------- quiz ---------------- */

  function startSession(mode, subjectId, questions, opts) {
    opts = opts || {};
    session = {
      mode: mode,
      subjectId: subjectId,
      smart: !!opts.smart,
      coversBank: !!opts.coversBank,
      active: true,
      finished: false,
      questions: questions,
      index: 0,
      answered: false,
      chosen: null,
      answers: [],
      combo: 0,
      maxCombo: 0,
      xp: 0,
      startedAt: Date.now()
    };
    renderRoute();
  }

  function startBoss() {
    var all = [];
    SUBJECTS.forEach(function (s) {
      s.questions.forEach(function (q) { all.push(Object.assign({}, q, { subjectName: s.name })); });
    });
    startSession("boss", null, shuffle(all).slice(0, BOSS_SIZE));
  }

  function chooseOption(i) {
    if (!session || !session.active || session.answered) return;
    var q = session.questions[session.index];
    if (i < 0 || i >= q.options.length) return;
    var correct = i === q.answer;
    session.answered = true;
    session.chosen = i;
    var xpGained = 0;
    if (correct) {
      session.combo++;
      session.maxCombo = Math.max(session.maxCombo, session.combo);
      var bonus = Math.min(session.combo - 1, 5) * 2;
      var mult = session.mode === "boss" ? 2 : 1;
      xpGained = (10 + bonus) * mult;
      session.xp += xpGained;
      store.xp += xpGained;
      saveStore();
    } else {
      session.combo = 0;
    }
    session.answers.push({ q: q, chosen: i, correct: correct });
    recordAnswer(q, correct);
    renderHeader();
    beep(correct ? "correct" : "wrong");
    live.textContent = correct
      ? "Correct. " + q.explain + " Plus " + xpGained + " XP" + (session.combo > 1 ? ", combo x" + session.combo : "") + "."
      : "Not quite. The correct answer is " + q.options[q.answer] + ". " + q.explain;
    renderQuiz();
  }

  function nextQuestion() {
    if (!session || !session.active || !session.answered) return;
    if (session.index < session.questions.length - 1) {
      session.index++;
      session.answered = false;
      session.chosen = null;
      renderQuiz();
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      finishSession();
    }
  }

  function finishSession() {
    if (!session) return;
    session.active = false;
    session.finished = true;
    session.endedAt = Date.now();
    var total = session.questions.length;
    var right = session.answers.filter(function (a) { return a.correct; }).length;
    var pct = total ? Math.round((right / total) * 100) : 0;
    session.score = { right: right, total: total, pct: pct, rank: rankFor(pct) };

    if (session.mode === "boss") {
      if (!store.bossBest || pct > store.bossBest.pct) {
        store.bossBest = { pct: pct, right: right, total: total, date: Date.now() };
      }
    } else {
      var subject = byId[session.subjectId];
      var wholeSubject = subject && session.coversBank;
      var prev = store.best[session.subjectId];
      if (wholeSubject && (!prev || pct > prev.pct)) {
        store.best[session.subjectId] = { pct: pct, right: right, total: total, date: Date.now() };
      }
    }
    saveStore();
    beep("finish");
    live.textContent = "Round complete. Rank " + session.score.rank + ". " + right + " of " + total + " correct, " + pct + " percent.";
    if (pct >= 70) burstConfetti(pct >= 90 ? 170 : 110);
    renderRoute();
  }

  function renderQuiz() {
    var s = session;
    var q = s.questions[s.index];
    var total = s.questions.length;
    var num = s.index + 1;
    var answered = s.answered;
    var letters = ["A", "B", "C", "D", "E"];

    var opts = q.options.map(function (opt, i) {
      var cls = "option";
      if (answered) {
        if (i === q.answer) cls += " is-correct";
        else if (i === s.chosen) cls += " is-wrong";
        else cls += " is-dim";
      }
      var flag = "";
      if (answered) {
        if (i === q.answer && i === s.chosen) flag = ' <span class="option-flag">&#10003; correct - your answer</span>';
        else if (i === q.answer) flag = ' <span class="option-flag">&#10003; correct</span>';
        else if (i === s.chosen) flag = ' <span class="option-flag">&#10007; your answer</span>';
      }
      return (
        '<button class="' + cls + '" data-action="option" data-opt="' + i + '"' + (answered ? " disabled" : "") + ">" +
          '<span class="keycap">' + letters[i] + "</span>" +
          '<span class="option-text">' + esc(opt) + flag + "</span>" +
        "</button>"
      );
    }).join("");

    var subjectLabel = s.mode === "boss" ? (q.subjectName || "Mixed") : byId[s.subjectId].name;
    document.title = "Question " + num + " of " + total + " - " + subjectLabel + " - Cram Mode";
    var feedback = "";
    if (answered) {
      var correct = s.chosen === q.answer;
      feedback =
        '<div class="feedback ' + (correct ? "ok" : "bad") + '">' +
          '<p class="feedback-verdict">' + (correct ? "Correct!" : "Not quite.") + "</p>" +
          "<p>" + esc(q.explain) + "</p>" +
        "</div>";
    }

    main.innerHTML =
      '<section class="quiz-shell" aria-label="Quiz"' + (s.mode === "boss" ? "" : ' style="--subj:' + byId[s.subjectId].color + '"') + ">" +
        '<h1 class="sr-only">' + (s.mode === "boss" ? "Final boss round" : "Practice: " + esc(byId[s.subjectId].name)) + "</h1>" +
        '<div class="quiz-top">' +
          '<button class="backlink" data-action="exit">&#8592; Quit round</button>' +
          '<div class="quiz-meta">' +
            '<span class="pill">' + esc(subjectLabel) + "</span>" +
            '<span class="pill mono">Q ' + num + " / " + total + "</span>" +
            (s.combo > 1 ? '<span class="pill combo">&#9889; x' + s.combo + " combo</span>" : "") +
          "</div>" +
        "</div>" +
        '<div class="quiz-progress"><span style="width:' + ((num - 1) / total) * 100 + '%"></span></div>' +
        '<article class="question-card">' +
          '<p class="mono-label accent">' + esc(q.topic) + "</p>" +
          '<h2 class="question-text">' + esc(q.q) + "</h2>" +
          questionCode(q) +
          '<div class="options">' + opts + "</div>" +
          feedback +
          (answered ? '<div class="quiz-next"><button class="btn btn-primary" data-action="next">' + (s.index === total - 1 ? "See results" : "Next question") + " &#8594;</button></div>" : "") +
        "</article>" +
        '<p class="keyhint mono-label">Keys: 1-4 or A-D answer &middot; Enter next</p>' +
      "</section>";

    if (answered) {
      var nextBtn = main.querySelector('[data-action="next"]');
      if (nextBtn) nextBtn.focus({ preventScroll: true });
    } else {
      var first = main.querySelector('[data-action="option"]');
      if (first) first.focus({ preventScroll: true });
      live.textContent = "Question " + num + " of " + total + ". " + q.q;
    }
  }

  /* ---------------- results ---------------- */

  function renderResults() {
    var s = session;
    var score = s.score;
    var subject = s.subjectId ? byId[s.subjectId] : null;
    var elapsed = formatElapsed((s.endedAt || Date.now()) - s.startedAt);
    document.title = "Results: " + score.pct + "% - Cram Mode";

    var review = s.answers.map(function (a, i) {
      var q = a.q;
      var your = q.options[a.chosen];
      return (
        '<li class="review-item ' + (a.correct ? "ok" : "bad") + '">' +
          '<div class="review-top">' +
            '<span class="review-mark">' + (a.correct ? "&#10003;" : "&#10007;") + "</span>" +
            '<span class="review-q">' + (i + 1) + ". " + esc(q.q) + "</span>" +
          "</div>" +
          '<p class="review-line">Your answer: <strong>' + esc(your) + "</strong></p>" +
          (a.correct ? "" : '<p class="review-line">Correct answer: <strong>' + esc(q.options[q.answer]) + "</strong></p>") +
          '<p class="review-explain">' + esc(q.explain) + "</p>" +
        "</li>"
      );
    }).join("");

    main.innerHTML =
      '<section class="results"' + (subject ? ' style="--subj:' + subject.color + '"' : "") + ">" +
        '<a class="backlink" href="' + (subject ? "#/s/" + subject.id + "/learn" : "#/") + '">&#8592; ' + (subject ? esc(subject.name) : "All subjects") + "</a>" +
        '<div class="result-card ' + (s.mode === "boss" ? "boss" : "") + '">' +
          '<div class="result-stamp rank-' + score.rank + '" aria-hidden="true">' + score.rank + "</div>" +
          '<span class="sr-only">Rank ' + score.rank + ".</span>" +
          ringSvg(score.pct, "accuracy") +
          '<p class="mono-label">' + (s.mode === "boss" ? "Boss round complete" : esc(subject.name) + " practice complete") + "</p>" +
          '<h1 class="result-title"><span class="sr-only">Results: </span>' + (score.pct >= 90 ? "Flawless." : score.pct >= 70 ? "Well played." : "Keep going.") + "</h1>" +
          '<p class="result-line">' + rankLine(score.pct) + "</p>" +
          '<div class="result-stats">' +
            '<div class="mini-stat"><strong>' + score.right + "/" + score.total + "</strong><span>Correct</span></div>" +
            '<div class="mini-stat"><strong>x' + s.maxCombo + "</strong><span>Best combo</span></div>" +
            '<div class="mini-stat"><strong>+' + s.xp + "</strong><span>XP earned</span></div>" +
            '<div class="mini-stat"><strong>' + elapsed + "</strong><span>Time</span></div>" +
          "</div>" +
          '<div class="intro-actions">' +
            '<button class="btn btn-primary" data-action="retry">Run it again</button>' +
            '<a class="btn" href="' + (subject ? "#/s/" + subject.id + "/learn" : "#/") + '">Back to ' + (subject ? "notes" : "subjects") + "</a>" +
          "</div>" +
        "</div>" +
        '<details class="review-block" open>' +
          "<summary>Question review <span class=\"mono-label\">" + score.right + " right / " + (score.total - score.right) + " missed</span></summary>" +
          '<ol class="review-list">' + review + "</ol>" +
        "</details>" +
      "</section>";
  }

  /* ---------------- actions ---------------- */

  function handleAction(el) {
    var action = el.getAttribute("data-action");
    if (!action) return;

    if (action === "start-practice") {
      var subject = byId[el.getAttribute("data-subject")];
      if (subject) {
        var set = practiceSet(subject);
        startSession("practice", subject.id, set.questions, { smart: set.smart, coversBank: true });
      }
    } else if (action === "start-missed") {
      var subj = byId[el.getAttribute("data-subject")];
      var missed = subj ? missedQuestions(subj) : [];
      if (missed.length) startSession("practice", subj.id, shuffle(missed));
    } else if (action === "start-boss") {
      startBoss();
    } else if (action === "option") {
      chooseOption(Number(el.getAttribute("data-opt")));
    } else if (action === "next") {
      nextQuestion();
    } else if (action === "retry") {
      if (!session) return;
      if (session.mode === "boss") {
        startBoss();
      } else if (session.smart) {
        var again = byId[session.subjectId];
        if (again) {
          var fresh = practiceSet(again);
          startSession("practice", again.id, fresh.questions, { smart: fresh.smart, coversBank: true });
        }
      } else {
        startSession("practice", session.subjectId, shuffle(session.questions), { coversBank: session.coversBank });
      }
    } else if (action === "exit") {
      if (window.confirm("Quit this round? Answered questions stay saved, but this round's score will be lost.")) {
        session = null;
        renderRoute();
      }
    } else if (action === "flip") {
      el.classList.toggle("flipped");
      el.setAttribute("aria-expanded", el.classList.contains("flipped") ? "true" : "false");
    } else if (action === "sound") {
      store.sound = !store.sound;
      saveStore();
      renderSound();
      if (store.sound) beep("correct");
    } else if (action === "theme") {
      toggleTheme();
    } else if (action === "reset") {
      if (window.confirm("Reset ALL progress? XP, best scores, and mastered questions will be cleared.")) {
        store = defaultStore();
        saveStore();
        applyTheme();
        renderHeader();
        renderSound();
        if (location.hash === "#/" || location.hash === "") renderRoute();
        else location.hash = "#/";
      }
    }
  }

  /* ---------------- events ---------------- */

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (el) handleAction(el);
  });

  var skipLink = document.querySelector(".skip");
  if (skipLink) {
    skipLink.addEventListener("click", function (e) {
      e.preventDefault();
      main.focus();
      main.scrollIntoView();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (!session || !session.active) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (!main.contains(document.activeElement)) return; // shortcuts only while the quiz has focus

    if (e.key === "Enter") {
      if (e.target.closest("button, a, summary")) return; // let the focused control handle it
      if (session.answered) { e.preventDefault(); nextQuestion(); }
      return;
    }
    if (session.answered) return;
    var q = session.questions[session.index];
    var i = -1;
    if (/^[1-5]$/.test(e.key)) i = Number(e.key) - 1;
    else if (/^[a-e]$/i.test(e.key)) i = e.key.toLowerCase().charCodeAt(0) - 97;
    if (i >= 0 && i < q.options.length) { e.preventDefault(); chooseOption(i); }
  });

  window.addEventListener("hashchange", renderRoute);

  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onScheme = function () { if (!store.theme) applyTheme(); };
    if (mq.addEventListener) mq.addEventListener("change", onScheme);
    else if (mq.addListener) mq.addListener(onScheme);
  }

  /* ---------------- init ---------------- */

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  applyTheme();
  renderHeader();
  renderSound();
  renderRoute();
})();
