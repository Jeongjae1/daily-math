/* =========================================================
   매일 수학 - 학습 엔진
   - 날짜별 자동 배정(시작일 기준 하루 1개)
   - 문제는 난수 생성기로 매번 다르게 출제 (문제은행 사실상 무한)
   - 오답이면 같은 유형의 '유사 문제'로 다시 출제
   - 필기 캔버스(연습장) + 필기 이미지 저장
   - 정답/오답 기록 · 학습 현황 대시보드 · 진도 저장(localStorage)
   ========================================================= */

(function () {
  "use strict";

  const STORE_KEY = "dailymath_progress_v2";
  const SKETCH_KEY = "dailymath_sketch_v1";
  const app = document.getElementById("app");
  const dayListEl = document.getElementById("dayList");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");

  const DAYS = (window.CURRICULUM && window.CURRICULUM.days) || [];
  const SLOTS = [{ i: 0, gen: "easy", label: "쉬움", badge: "🟢 쉬움" }, { i: 1, gen: "hard", label: "도전", badge: "🟠 도전" }];

  // ---------- 저장소 ----------
  function loadJSON(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  let progress = loadJSON(STORE_KEY);
  progress.solved = progress.solved || {};       // key -> true (한 번이라도 정답)
  progress.results = progress.results || {};      // key -> { correct, submitted, attempts, ts }
  progress.salt = progress.salt || {};            // key -> 재생성 횟수(유사문제 시드)
  progress.notes = progress.notes || {};          // key -> 입력한 답
  if (progress.instances) { delete progress.instances; }  // 구버전 캐시 제거(항상 최신 코드로 생성)
  let sketches = loadJSON(SKETCH_KEY);            // key -> { img, ts }

  function saveProgress() { saveJSON(STORE_KEY, progress); }
  function saveSketches() { return saveJSON(SKETCH_KEY, sketches); }

  // ---------- 날짜 자동 배정 ----------
  function ymd(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function parseYmd(s) { const p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  if (!progress.startDate) { progress.startDate = ymd(new Date()); saveProgress(); }
  function assignedIndex() {
    const start = parseYmd(progress.startDate);
    const today = new Date(); const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const elapsed = Math.floor((t - start) / 86400000);
    return Math.max(0, Math.min(DAYS.length - 1, elapsed));
  }

  // ---------- 시드 난수(mulberry32) ----------
  function strHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function mulberry32(a) { return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  function keyOf(day, slot) { return day.id + "-" + slot.i; }
  const instCache = {};   // 세션 캐시(저장소에 남기지 않음 → 코드 변경이 항상 반영됨)
  function getInstance(day, slot) {
    const key = keyOf(day, slot);
    const salt = progress.salt[key] || 0;
    const ck = key + ":" + salt;
    if (instCache[ck]) return instCache[ck];
    const rng = mulberry32(strHash(key) ^ Math.imul(salt + 1, 2654435761));
    const inst = day.gen[slot.gen](rng);   // 시드가 같아 문제는 동일하게 재현되며, 항상 현재 코드로 생성
    instCache[ck] = inst;
    return inst;
  }
  function regenerate(day, slot) {   // 유사 문제
    const key = keyOf(day, slot);
    progress.salt[key] = (progress.salt[key] || 0) + 1;
    progress.notes[key] = "";
    saveProgress();
    return getInstance(day, slot);
  }

  function isDayDone(day) { return SLOTS.every((s) => progress.solved[keyOf(day, s)]); }
  function firstUnsolvedDay() { const d = DAYS.find((day) => !isDayDone(day)); return d ? d.id : DAYS[DAYS.length - 1].id; }

  let currentId = DAYS[assignedIndex()].id;   // 기본: 오늘 배정된 날
  let view = "day";

  // ---------- 유틸 ----------
  function normalizeAnswer(s) {
    return String(s).replace(/\s+/g, "").replace(/[°˚도]/g, "").replace(/[㎝cmCM]/g, "")
      .replace(/[，,]/g, "").replace(/[’'`´]/g, "").toLowerCase().trim();
  }
  function typeset(node) { if (window.MathJax && window.MathJax.typesetPromise) window.MathJax.typesetPromise([node]).catch(function () {}); }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  // ---------- 사이드바 ----------
  function toggleSidebar(open) {
    if (open) { sidebar.classList.add("open"); sidebar.setAttribute("aria-hidden", "false"); overlay.hidden = false; }
    else { sidebar.classList.remove("open"); sidebar.setAttribute("aria-hidden", "true"); overlay.hidden = true; }
  }
  document.getElementById("menuBtn").onclick = () => toggleSidebar(true);
  document.getElementById("closeSidebar").onclick = () => toggleSidebar(false);
  overlay.onclick = () => toggleSidebar(false);
  document.getElementById("statsBtn").onclick = () => { view = "dashboard"; renderDashboard(); };

  function renderSidebar() {
    const done = DAYS.filter(isDayDone).length;
    const pct = DAYS.length ? Math.round((done / DAYS.length) * 100) : 0;
    document.getElementById("progressSummary").innerHTML =
      '<div>완료 <b>' + done + '</b> / 전체 ' + DAYS.length + '일 &nbsp;(' + pct + '%)</div>' +
      '<div class="progress-bar"><span style="width:' + pct + '%"></span></div>';
    dayListEl.innerHTML = "";
    let lastUnit = null;
    DAYS.forEach((day) => {
      if (day.unit !== lastUnit) {
        const u = document.createElement("div"); u.className = "unit-label"; u.textContent = day.unit;
        dayListEl.appendChild(u); lastUnit = day.unit;
      }
      const btn = document.createElement("button");
      if (day.id === currentId && view === "day") btn.classList.add("active");
      const dn = isDayDone(day);
      btn.innerHTML = '<span class="dot ' + (dn ? "done" : "") + '">' + (dn ? "✓" : day.id) + '</span><span>' + day.title + '</span>';
      btn.onclick = () => { view = "day"; goTo(day.id); toggleSidebar(false); };
      dayListEl.appendChild(btn);
    });
  }

  // ---------- 필기 캔버스 (연습장) ----------
  function setupCanvas(canvas) {
    const ctx = canvas.getContext("2d");
    let strokes = [], current = null, drawing = false, mode = "pen";
    let W = 300, H = 230;
    function drawStroke(c, s) {
      c.lineJoin = "round"; c.lineCap = "round";
      c.strokeStyle = s.mode === "eraser" ? "#ffffff" : "#1b2a4a";
      c.lineWidth = s.mode === "eraser" ? 22 : 2.8;
      c.beginPath();
      s.pts.forEach((p, i) => { i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); });
      if (s.pts.length === 1) c.lineTo(s.pts[0].x + 0.1, s.pts[0].y + 0.1);
      c.stroke();
    }
    function resize() {
      const rect = canvas.getBoundingClientRect(); W = rect.width; H = rect.height;
      const dpr = window.devicePixelRatio || 1; canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); redraw();
    }
    function redraw() { ctx.clearRect(0, 0, W, H); strokes.forEach((s) => drawStroke(ctx, s)); }
    function pos(e) { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    canvas.addEventListener("pointerdown", (e) => { e.preventDefault(); drawing = true; canvas.setPointerCapture(e.pointerId); current = { mode, pts: [pos(e)] }; strokes.push(current); redraw(); });
    canvas.addEventListener("pointermove", (e) => { if (!drawing) return; e.preventDefault(); current.pts.push(pos(e)); redraw(); });
    function end() { drawing = false; current = null; }
    canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", end); canvas.addEventListener("pointerleave", end);
    window.addEventListener("resize", resize); setTimeout(resize, 30);
    function exportImage() {
      if (strokes.length === 0) return null;
      const scale = Math.min(1, 440 / W); const off = document.createElement("canvas");
      off.width = Math.round(W * scale); off.height = Math.round(H * scale);
      const o = off.getContext("2d"); o.fillStyle = "#ffffff"; o.fillRect(0, 0, off.width, off.height); o.scale(scale, scale);
      strokes.forEach((s) => drawStroke(o, s));
      try { return off.toDataURL("image/jpeg", 0.7); } catch (e) { return null; }
    }
    return { setMode: (m) => { mode = m; }, clear: () => { strokes = []; redraw(); }, undo: () => { strokes.pop(); redraw(); }, isEmpty: () => strokes.length === 0, exportImage };
  }

  // ---------- 문제 블록 ----------
  function renderProblem(day, slot) {
    const key = keyOf(day, slot);
    const prob = getInstance(day, slot);
    const alreadySolved = !!progress.solved[key];

    const wrap = document.createElement("div");
    wrap.className = "problem " + slot.gen;
    wrap.innerHTML =
      '<span class="level-badge ' + slot.gen + '">' + slot.badge + '</span>' +
      '<div class="q-text">' + prob.q + '</div>' +
      '<div class="pad-wrap">' +
        '<div class="pad-toolbar">' +
          '<button type="button" data-tool="pen" class="active">✏️ 펜</button>' +
          '<button type="button" data-tool="eraser">🩹 지우개</button>' +
          '<button type="button" data-tool="undo">↩︎ 실행취소</button>' +
          '<button type="button" data-tool="clear">🗑 전체 지우기</button>' +
          '<button type="button" class="btn-save-sketch">💾 연습장 저장</button>' +
          '<span class="pad-hint">연습장처럼 손으로 풀어보세요 · 저장하면 학습 현황에서 다시 볼 수 있어요</span>' +
        '</div>' +
        '<canvas class="pad-canvas"></canvas><span class="save-note"></span>' +
      '</div>' +
      '<div class="answer-row">' +
        '<input type="text" class="ans-input" inputmode="' + (prob.inputmode || "text") + '" placeholder="' + (prob.answerHint || "정답 입력") + '" />' +
        '<button type="button" class="btn-primary btn-grade">채점하기</button>' +
        '<button type="button" class="btn-ghost btn-sol">해설 보기</button>' +
      '</div>' +
      '<div class="feedback"></div>' +
      '<div class="retry-area"></div>' +
      '<div class="solution"><h4>해설</h4>' + prob.solution +
        (prob.answerLabel ? '<p style="margin-top:8px"><b>정답: ' + prob.answerLabel + '</b></p>' : '') + '</div>';

    const pad = setupCanvas(wrap.querySelector(".pad-canvas"));
    const saveNote = wrap.querySelector(".save-note");
    function saveSketch(show) {
      const img = pad.exportImage();
      if (!img) { if (show) { saveNote.textContent = "연습장이 비어 있어요."; saveNote.className = "save-note warn"; } return; }
      sketches[key] = { img, ts: Date.now() }; const ok = saveSketches();
      if (show) { saveNote.textContent = ok ? "✓ 저장됨" : "저장 공간이 가득 찼어요."; saveNote.className = "save-note " + (ok ? "ok" : "warn"); setTimeout(() => { saveNote.textContent = ""; }, 2500); }
    }
    wrap.querySelectorAll(".pad-toolbar button").forEach((b) => {
      b.onclick = () => {
        const t = b.dataset.tool;
        if (t === "undo") return pad.undo();
        if (t === "clear") return pad.clear();
        if (b.classList.contains("btn-save-sketch")) return saveSketch(true);
        pad.setMode(t);
        wrap.querySelectorAll('.pad-toolbar [data-tool="pen"],.pad-toolbar [data-tool="eraser"]').forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
      };
    });

    const ansInput = wrap.querySelector(".ans-input");
    const fb = wrap.querySelector(".feedback");
    const sol = wrap.querySelector(".solution");
    const retry = wrap.querySelector(".retry-area");
    if (progress.notes[key]) ansInput.value = progress.notes[key];
    ansInput.addEventListener("input", () => { progress.notes[key] = ansInput.value; saveProgress(); });

    function offerRetry() {
      retry.innerHTML = '<div class="retry-note">💡 비슷한 문제로 한 번 더 풀어볼까요?</div><button type="button" class="btn-primary btn-retry">🔁 유사 문제 풀기</button>';
      retry.querySelector(".btn-retry").onclick = () => {
        const fresh = renderProblem(day, slot); // 새 인스턴스(유사문제)
        wrap.replaceWith(fresh); typeset(fresh);
      };
    }
    function grade() {
      const raw = ansInput.value; const user = normalizeAnswer(raw);
      if (user === "") { fb.className = "feedback show no"; fb.textContent = "답을 입력해 주세요."; return; }
      const accepts = (prob.accept || [prob.answer]).map(normalizeAnswer);
      const correct = accepts.includes(user);
      const prev = progress.results[key];
      progress.results[key] = { correct, submitted: raw.trim(), attempts: (prev && prev.attempts ? prev.attempts : 0) + 1, ts: Date.now() };
      if (correct) progress.solved[key] = true;
      saveProgress();
      if (!pad.isEmpty()) { sketches[key] = { img: pad.exportImage(), ts: Date.now() }; saveSketches(); }
      if (correct) {
        fb.className = "feedback show ok"; fb.textContent = "정답입니다! 잘했어요 🎉";
        retry.innerHTML = ""; renderSidebar(); maybeShowDone(day);
      } else {
        fb.className = "feedback show no"; fb.textContent = "아직 정답이 아니에요. 해설을 보고, 유사 문제로 한 번 더 풀어보세요.";
        sol.classList.add("show"); offerRetry();
      }
    }
    wrap.querySelector(".btn-grade").onclick = grade;
    ansInput.addEventListener("keydown", (e) => { if (e.key === "Enter") grade(); });
    wrap.querySelector(".btn-sol").onclick = () => sol.classList.toggle("show");

    if (alreadySolved) { fb.className = "feedback show ok"; fb.textContent = "이미 맞힌 문제예요 ✓"; }
    return wrap;
  }

  function maybeShowDone(day) { if (isDayDone(day)) { const el = document.getElementById("dayDone"); if (el) el.style.display = "block"; } }

  // ---------- 하루 렌더링 ----------
  function renderDay(id) {
    view = "day";
    const idx = DAYS.findIndex((d) => d.id === id); if (idx < 0) return;
    const day = DAYS[idx]; currentId = id; saveProgress();
    app.innerHTML = "";

    // 오늘 배정 배너
    const aIdx = assignedIndex();
    const banner = document.createElement("div");
    banner.className = "assign-banner";
    let bh = '📅 학습 시작일 <b>' + progress.startDate + '</b> · 오늘은 <b>' + (aIdx + 1) + '일차</b>가 배정됐어요';
    if (id !== DAYS[aIdx].id) bh += ' <button id="gotoToday" class="link-btn">오늘 학습으로</button>';
    banner.innerHTML = bh;
    app.appendChild(banner);

    const nav = document.createElement("div");
    nav.className = "day-nav";
    nav.innerHTML =
      '<button id="prevDay" ' + (idx === 0 ? "disabled" : "") + '>← 이전</button>' +
      '<span class="day-index">' + (idx + 1) + ' / ' + DAYS.length + '일차</span>' +
      '<button id="nextDay" ' + (idx === DAYS.length - 1 ? "disabled" : "") + '>다음 →</button>';
    app.appendChild(nav);

    const head = document.createElement("div");
    head.innerHTML = '<span class="unit-chip">' + day.unit + '</span><h2 class="day-title">' + day.title + '</h2>';
    app.appendChild(head);

    const learn = document.createElement("section");
    learn.className = "card";
    learn.innerHTML =
      '<h2><span class="tag learn">오늘의 학습</span></h2>' +
      '<p class="section-lead">' + day.intro + '</p>' +
      (day.figure ? '<div class="concept-figure">' + day.figure + '</div>' : '') +
      '<div class="concept">' + day.concept + '</div>' +
      '<div class="key-box"><strong>꼭 기억해요 ✦</strong><br>' + day.key + '</div>';
    app.appendChild(learn);

    const quiz = document.createElement("section");
    quiz.className = "card";
    quiz.innerHTML = '<h2>✅ 점검 문제</h2><p class="section-lead">숫자가 매번 달라져요. 틀리면 비슷한 문제로 한 번 더 풀 수 있어요.</p>';
    SLOTS.forEach((s) => quiz.appendChild(renderProblem(day, s)));
    app.appendChild(quiz);

    const done = document.createElement("div");
    done.id = "dayDone"; done.className = "day-done";
    done.style.display = isDayDone(day) ? "block" : "none";
    done.innerHTML = "🎉 오늘 학습 완료! 내일 또 만나요." + (idx < DAYS.length - 1 ? '<div class="roadmap-note">‘다음 →’ 을 눌러 계속할 수 있어요.</div>' : "");
    app.appendChild(done);

    const gt = document.getElementById("gotoToday"); if (gt) gt.onclick = () => goTo(DAYS[aIdx].id);
    document.getElementById("prevDay").onclick = () => idx > 0 && goTo(DAYS[idx - 1].id);
    document.getElementById("nextDay").onclick = () => idx < DAYS.length - 1 && goTo(DAYS[idx + 1].id);

    typeset(app); renderSidebar(); window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function goTo(id) { renderDay(id); }

  // ---------- 학습 현황 대시보드 ----------
  function renderDashboard() {
    view = "dashboard";
    const totalDays = DAYS.length, totalProblems = DAYS.length * SLOTS.length;
    const doneDays = DAYS.filter(isDayDone).length;
    let correct = 0, wrong = 0, attempted = 0;
    DAYS.forEach((d) => SLOTS.forEach((s) => {
      const k = keyOf(d, s), r = progress.results[k];
      if (progress.solved[k]) correct++;
      if (r) { attempted++; if (!progress.solved[k] && !r.correct) wrong++; }
    }));
    const pct = Math.round((doneDays / totalDays) * 100);

    app.innerHTML = "";
    const head = document.createElement("div");
    head.className = "day-nav";
    head.innerHTML = '<button id="backBtn">← 학습으로</button><span class="day-index">📊 학습 현황</span><span></span>';
    app.appendChild(head);

    const summary = document.createElement("section");
    summary.className = "card";
    summary.innerHTML =
      '<h2>전체 진행 상황</h2>' +
      '<p class="section-lead">학습 시작일 ' + progress.startDate + ' · 오늘 배정 ' + (assignedIndex() + 1) + '일차</p>' +
      '<div class="stat-grid">' +
        '<div class="stat"><div class="stat-num">' + doneDays + ' / ' + totalDays + '</div><div class="stat-lab">완료한 날</div></div>' +
        '<div class="stat"><div class="stat-num" style="color:var(--ok)">' + correct + '</div><div class="stat-lab">맞힌 문제</div></div>' +
        '<div class="stat"><div class="stat-num" style="color:var(--no)">' + wrong + '</div><div class="stat-lab">틀린(미해결)</div></div>' +
        '<div class="stat"><div class="stat-num">' + attempted + ' / ' + totalProblems + '</div><div class="stat-lab">시도한 문제</div></div>' +
      '</div>' +
      '<div class="progress-bar" style="margin-top:14px"><span style="width:' + pct + '%"></span></div>' +
      '<p class="section-lead" style="margin-top:8px">전체의 ' + pct + '% 완료</p>' +
      '<button id="resetBtn" class="btn-reset">기록 전체 초기화</button>';
    app.appendChild(summary);

    let lastUnit = null, section = null;
    DAYS.forEach((day) => {
      if (day.unit !== lastUnit) {
        section = document.createElement("section"); section.className = "card dash-unit";
        section.innerHTML = '<h3 class="dash-unit-title">' + day.unit + '</h3>';
        app.appendChild(section); lastUnit = day.unit;
      }
      const row = document.createElement("div"); row.className = "dash-day";
      const chips = SLOTS.map((s) => {
        const k = keyOf(day, s), r = progress.results[k];
        let cls = "todo", label = "미완료";
        if (progress.solved[k]) { cls = "ok"; label = "정답"; }
        else if (r && !r.correct) { cls = "no"; label = "오답"; }
        const sub = r ? ' <span class="pchip-ans">제출: ' + esc(r.submitted) + (r.attempts > 1 ? " (" + r.attempts + "회)" : "") + '</span>' : "";
        return '<div class="pchip ' + cls + '"><b>' + s.label + '</b> · ' + label + sub + '</div>';
      }).join("");
      const sk = SLOTS.map((s) => { const k = keyOf(day, s), im = sketches[k]; return im ? '<img class="sketch-thumb" src="' + im.img + '" alt="필기" data-full="' + im.img + '" title="클릭하면 크게 보기"/>' : ""; }).join("");
      row.innerHTML =
        '<div class="dash-day-head"><b>' + day.id + '일차</b> · ' + day.title + '</div>' +
        '<div class="pchip-row">' + chips + '</div>' + (sk ? '<div class="sketch-row">' + sk + '</div>' : "");
      row.querySelector(".dash-day-head").onclick = () => { view = "day"; goTo(day.id); };
      section.appendChild(row);
    });

    app.querySelectorAll(".sketch-thumb").forEach((img) => { img.onclick = () => openImage(img.dataset.full); });
    document.getElementById("backBtn").onclick = () => { view = "day"; renderDay(currentId); };
    document.getElementById("resetBtn").onclick = () => {
      if (confirm("모든 학습 기록(진도·정답·연습장 이미지·문제)을 지우고 오늘부터 다시 시작할까요? 되돌릴 수 없어요.")) {
        progress = { solved: {}, results: {}, instances: {}, salt: {}, notes: {}, startDate: ymd(new Date()) };
        sketches = {}; saveProgress(); saveSketches();
        currentId = DAYS[assignedIndex()].id; renderSidebar(); renderDashboard();
      }
    };
    renderSidebar(); window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openImage(src) {
    const m = document.createElement("div"); m.className = "img-modal";
    m.innerHTML = '<div class="img-modal-inner"><img src="' + src + '" alt="필기 크게 보기"/><div class="img-modal-hint">아무 곳이나 누르면 닫혀요</div></div>';
    m.onclick = () => document.body.removeChild(m); document.body.appendChild(m);
  }

  // ---------- 시작 ----------
  if (!DAYS.length) { app.innerHTML = '<div class="card">학습 데이터를 불러오지 못했어요. curriculum.js 를 확인해 주세요.</div>'; return; }
  renderDay(currentId);
})();
