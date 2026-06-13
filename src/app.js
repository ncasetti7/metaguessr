import {
  DAILY_RESULT_PREFIX,
  MAX_POINTS_PER_ROUND,
  META_LIBRARY,
  ROUND_COUNT,
  ROUND_SECONDS,
} from "./library.js?v=3";
import {
  CLICKABLE_COUNTRIES,
  distanceBetween,
  loadWorld,
  mountMap,
} from "./map.js?v=3";

const app = document.getElementById("app");

const state = {
  dailyKey: utcDayKey(),
  dailyResult: null,
  phase: "idle",   // idle | loading | playing | result | final | dailyComplete
  mode: "daily",   // "daily" | "practice"
  practiceSeed: 0,
  session: [],
  roundIndex: 0,
  guess: null,      // selected country name (before submit)
  scores: [],
  deadline: 0,
  remaining: ROUND_SECONDS,
  timerId: null,
  features: null,
  mapView: { current: null },  // shared view ref across rounds
};

state.dailyResult = loadDailyResult(state.dailyKey);

// ── Persistence ───────────────────────────────────────────────────────────────

function utcDayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function loadDailyResult(dayKey) {
  const saved = localStorage.getItem(`${DAILY_RESULT_PREFIX}${dayKey}`);
  if (!saved) return null;
  try {
    const p = JSON.parse(saved);
    if (!p || !Array.isArray(p.scores)) return null;
    return {
      ...p,
      total: Number(p.total ?? p.scores.reduce((s, r) => s + Number(r.points || 0), 0)),
      maxTotal: Number(p.maxTotal ?? p.scores.length * MAX_POINTS_PER_ROUND),
    };
  } catch {
    return null;
  }
}

function saveDailyResult() {
  if (state.mode === "practice") return null;
  const total = state.scores.reduce((s, r) => s + r.points, 0);
  const result = {
    dayKey: state.dailyKey,
    completedAt: new Date().toISOString(),
    scores: state.scores,
    total,
    maxTotal: state.scores.length * MAX_POINTS_PER_ROUND,
  };
  localStorage.setItem(`${DAILY_RESULT_PREFIX}${state.dailyKey}`, JSON.stringify(result));
  state.dailyResult = result;
  return result;
}

// ── Game flow ─────────────────────────────────────────────────────────────────

async function startGame(mode = "daily") {
  state.mode = mode;
  state.dailyKey = utcDayKey();
  state.dailyResult = loadDailyResult(state.dailyKey);

  if (mode === "daily" && state.dailyResult) {
    state.phase = "dailyComplete";
    render();
    return;
  }

  state.phase = "loading";
  render();

  if (!state.features) {
    try {
      state.features = await loadWorld();
    } catch {
      state.phase = "idle";
      render();
      return;
    }
  }

  const active = META_LIBRARY.filter((m) => m.country && CLICKABLE_COUNTRIES.has(m.country));
  const seed = mode === "daily"
    ? hashString(state.dailyKey)
    : (state.practiceSeed = Date.now() & 0xffffffff);
  state.session = seededShuffle(active, seed).slice(0, Math.min(ROUND_COUNT, active.length));
  state.roundIndex = 0;
  state.guess = null;
  state.scores = [];
  state.mapView = { current: null };
  state.phase = state.session.length > 0 ? "playing" : "idle";
  if (state.phase === "playing") startRoundTimer();
  render();
}

function startRoundTimer() {
  stopTimer();
  state.remaining = ROUND_SECONDS;
  state.deadline = Date.now() + ROUND_SECONDS * 1000;
  state.timerId = window.setInterval(() => {
    state.remaining = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
    if (state.remaining <= 0) submitGuess();
    else updateTimerText();
  }, 250);
}

function stopTimer() {
  if (state.timerId) window.clearInterval(state.timerId);
  state.timerId = null;
}

function submitGuess() {
  if (state.phase !== "playing") return;
  stopTimer();

  const round = currentRound();
  const correct = state.guess === round.country;
  const timeRatio = state.remaining / ROUND_SECONDS;
  const points = correct ? Math.round(MAX_POINTS_PER_ROUND * (0.5 + 0.5 * timeRatio)) : 0;
  const distKm = state.guess
    ? distanceBetween(state.features, state.guess, round.country)
    : null;

  state.scores.push({
    metaId: round.id,
    category: round.category,
    country: round.country,
    flag: round.flag,
    guess: state.guess,
    correct,
    points,
    distKm,
  });

  if (state.roundIndex + 1 >= state.session.length) saveDailyResult();
  state.phase = "result";
  render();
}

function nextRound() {
  if (state.phase !== "result") return;
  state.roundIndex++;
  state.guess = null;
  if (state.roundIndex >= state.session.length) {
    saveDailyResult();
    state.phase = "final";
    render();
    return;
  }
  state.phase = "playing";
  startRoundTimer();
  render();
}

function currentRound() {
  return state.session[state.roundIndex];
}

// ── Render ────────────────────────────────────────────────────────────────────

function render() {
  app.className = "app-shell";

  switch (state.phase) {
    case "idle":
    case "dailyComplete":
      return renderStart();
    case "loading":
      return renderLoading();
    case "final":
      return renderFinal();
    case "playing":
    case "result":
      return renderGame();
  }
}

function renderStart() {
  const result = state.dailyResult;
  app.innerHTML = `
    <main class="start-screen">
      <section class="start-copy">
        <p class="eyebrow">Daily GeoGuessr Meta Quiz</p>
        <h1>MetaGuessr</h1>
        <p>Spot the GeoGuessr tell — guess the country on the map. ${ROUND_COUNT} rounds, ${ROUND_SECONDS}s each.</p>
        ${result ? `
          <div class="already-played">
            <p class="eyebrow">Today's result</p>
            <div class="daily-total">
              <strong>${result.total.toLocaleString()}</strong>
              <span>/ ${result.maxTotal.toLocaleString()}</span>
            </div>
            <div class="score-list">
              ${result.scores.map((s) => `
                <div class="score-row">
                  <span>${s.flag} ${escHtml(s.country)}</span>
                  <strong class="${s.correct ? "pts-correct" : "pts-wrong"}">${s.points.toLocaleString()}</strong>
                </div>`).join("")}
            </div>
            <p class="next-unlock">Next daily challenge in ${timeUntilNextUtcDay()}</p>
          </div>
        ` : `<button class="primary-button" data-start>Start today's challenge</button>`}
        <button class="practice-button" data-practice>Practice mode</button>
      </section>
    </main>`;
  app.querySelector("[data-start]")?.addEventListener("click", () => startGame("daily"));
  app.querySelector("[data-practice]").addEventListener("click", () => startGame("practice"));
}

function renderLoading() {
  app.innerHTML = `
    <main class="start-screen">
      <section class="start-copy">
        <p class="eyebrow">Loading</p>
        <h1>MetaGuessr</h1>
        <p>Fetching world map…</p>
      </section>
    </main>`;
}

function renderFinal() {
  const scores = state.scores;
  const total = scores.reduce((s, r) => s + r.points, 0);
  const maxTotal = scores.length * MAX_POINTS_PER_ROUND;
  const correct = scores.filter((s) => s.correct).length;
  const isPractice = state.mode === "practice";
  app.innerHTML = `
    <main class="start-screen">
      <section class="start-copy">
        <p class="eyebrow">${isPractice ? "Practice" : "Daily challenge"} complete</p>
        <h1>${total.toLocaleString()} <span class="total-denom">/ ${maxTotal.toLocaleString()}</span></h1>
        <p>${correct}/${scores.length} correct</p>
        <div class="score-list">
          ${scores.map((s) => `
            <div class="score-row">
              <span>${s.flag} ${escHtml(s.country)}</span>
              <strong class="${s.correct ? "pts-correct" : "pts-wrong"}">${s.correct ? "✓" : "✗"} ${s.points.toLocaleString()}</strong>
            </div>`).join("")}
        </div>
        ${isPractice
          ? `<button class="primary-button" data-practice style="margin-top:16px">Play again</button>
             <button class="practice-button" data-home style="margin-top:8px">← Back to home</button>`
          : `<p class="final-note">Saved for ${state.dailyKey} UTC.</p>
             <button class="practice-button" data-practice style="margin-top:16px">Try practice mode</button>`}
      </section>
    </main>`;
  app.querySelector("[data-practice]")?.addEventListener("click", () => startGame("practice"));
  app.querySelector("[data-home]")?.addEventListener("click", () => { state.phase = "idle"; render(); });
}

function renderGame() {
  const isResult = state.phase === "result";
  const round = currentRound();
  const lastScore = isResult ? state.scores[state.scores.length - 1] : null;

  app.innerHTML = `
    <main class="game-screen ${isResult ? "is-result" : ""}">
      <div class="meta-image-wrap">
        <img class="meta-image" src="${escAttr(round.src)}" alt="" draggable="false" />
      </div>

      <div class="top-hud">
        <div class="hud-block">
          <span>Round</span>
          <strong>${state.roundIndex + 1} / ${state.session.length}</strong>
        </div>
        <div class="hud-block hud-category">
          <span>${state.mode === "practice" ? "Practice" : "Category"}</span>
          <strong>${escHtml(round.category)}</strong>
        </div>
        <div class="hud-block hud-timer ${!isResult && state.remaining <= 10 ? "timer-urgent" : ""}">
          <span>Time</span>
          <strong data-timer>${formatTime(state.remaining)}</strong>
        </div>
      </div>

      <div class="map-panel">
        ${isResult ? `
          <div class="result-banner ${lastScore.correct ? "banner-correct" : "banner-wrong"}">
            <div class="result-main">
              <span class="result-label">${lastScore.correct ? "Correct!" : lastScore.guess ? "Wrong" : "Time's up"}</span>
              <span class="result-country">${round.flag} ${escHtml(round.country)}</span>
              ${!lastScore.correct && lastScore.distKm != null ? `<span class="result-dist">${formatKm(lastScore.distKm)} away</span>` : ""}
            </div>
            <strong class="result-pts">${lastScore.points > 0 ? "+" : ""}${lastScore.points.toLocaleString()}</strong>
          </div>
          <div class="meta-desc">${escHtml(round.description)}</div>
        ` : ""}

        <div class="map-frame" data-map></div>

        ${isResult ? `
          <button class="next-btn" data-next>
            ${state.roundIndex + 1 >= state.session.length ? "See final score" : "Next round →"}
          </button>
        ` : `
          <div class="map-footer">
            <span class="selected-label" data-selected-label>${state.guess ? `📍 ${escHtml(state.guess)}` : "Click a country to guess"}</span>
            <button class="submit-btn" data-submit ${state.guess ? "" : "disabled"}>Submit</button>
          </div>
        `}
      </div>
    </main>`;

  mountMap(app.querySelector("[data-map]"), {
    features: state.features,
    guessCountry: isResult ? lastScore?.guess : state.guess,
    answerCountry: isResult ? round.country : null,
    interactive: !isResult,
    viewRef: state.mapView,
    onPick: (country) => {
      state.guess = country;
      // Surgically update SVG classes — no full re-render needed
      const mapEl = app.querySelector("[data-map]");
      mapEl.querySelectorAll(".country-selected").forEach((el) =>
        el.classList.remove("country-selected")
      );
      mapEl.querySelectorAll("[data-country]").forEach((el) => {
        if (el.dataset.country === country) el.classList.add("country-selected");
      });
      const lbl = app.querySelector("[data-selected-label]");
      if (lbl) lbl.textContent = `📍 ${country}`;
      const btn = app.querySelector("[data-submit]");
      if (btn) btn.disabled = false;
    },
  });

  app.querySelector("[data-submit]")?.addEventListener("click", submitGuess);
  app.querySelector("[data-next]")?.addEventListener("click", nextRound);
  updateTimerText();
}

function updateTimerText() {
  const el = app.querySelector("[data-timer]");
  if (el) el.textContent = formatTime(state.remaining);
}

// ── Seeded RNG ────────────────────────────────────────────────────────────────

function seededShuffle(items, seed) {
  const rng = mulberry32(seed);
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function mulberry32(seed) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 0x100000000;
  };
}

function hashString(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

// ── Formatting ────────────────────────────────────────────────────────────────

function formatTime(s) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function formatKm(km) {
  if (!Number.isFinite(km)) return "?";
  return km < 100 ? `${km.toFixed(0)} km` : `${Math.round(km).toLocaleString()} km`;
}

function timeUntilNextUtcDay(now = new Date()) {
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
  const mins = Math.max(1, Math.ceil((next - now.getTime()) / 60000));
  const h = Math.floor(mins / 60), m = mins % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hr`;
  return `${h} hr ${m} min`;
}

function escHtml(v) {
  return String(v)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function escAttr(v) {
  return escHtml(v);
}

render();
