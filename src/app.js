import {
  DAILY_RESULT_PREFIX,
  DISTANCE_MAX,
  META_LIBRARY,
  ROUND_COUNT,
  ROUND_SECONDS,
  ROUND_SPECS,
  SCORE_DECAY_KM,
  TIER_BY_CATEGORY,
} from "./library.js?v=12";
import {
  CLICKABLE_COUNTRIES,
  distanceBetween,
  loadWorld,
  mountMap,
} from "./map.js?v=12";

const app = document.getElementById("app");

const TIER_LABEL = { hard: "Hard", medium: "Medium", easy: "Easy" };

const state = {
  dailyKey: utcDayKey(),
  dailyResult: null,
  phase: "idle",      // idle | loading | playing | result | final | dailyComplete
  mode: "daily",      // daily | practice
  practiceSeed: 0,
  session: [],        // [{ country, flag, clues:[hard,med,easy], wrongGuesses:[] }]
  roundIndex: 0,
  clueIndex: 0,       // which clue (0=hard,1=medium,2=easy) is showing
  guess: null,        // single selected country
  scores: [],         // one per finished round
  deadline: 0,
  remaining: ROUND_SECONDS,
  timerId: null,
  features: null,
  mapView: { current: null },
};

state.dailyResult = loadDailyResult(state.dailyKey);

// ── Flag lookup (emoji + flagcdn image, derived from the emoji's letters) ──────

const NAME_TO_FLAG = {};
for (const m of META_LIBRARY) {
  for (const c of m.countries) if (!NAME_TO_FLAG[c.name]) NAME_TO_FLAG[c.name] = c.flag;
}

function alpha2FromEmoji(flag) {
  if (!flag) return null;
  const cps = [...flag].map((ch) => ch.codePointAt(0));
  if (cps.length < 2 || cps[0] < 0x1f1e6) return null;
  return String.fromCharCode(cps[0] - 0x1f1e6 + 97, cps[1] - 0x1f1e6 + 97);
}

function makeFlagClue(name) {
  const flag = NAME_TO_FLAG[name];
  const a2 = alpha2FromEmoji(flag);
  return {
    isFlag: true,
    category: "Flags",
    flag,
    flagImage: a2 ? `https://flagcdn.com/w320/${a2}.png` : null,
    description: "The national flag.",
    countries: [{ name, flag }],
  };
}

// ── Persistence ────────────────────────────────────────────────────────────────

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
      maxTotal: Number(p.maxTotal ?? p.scores.reduce((s, r) => s + Number(r.maxPoints || 0), 0)),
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
    maxTotal: state.scores.reduce((s, r) => s + (r.maxPoints || 0), 0),
  };
  localStorage.setItem(`${DAILY_RESULT_PREFIX}${state.dailyKey}`, JSON.stringify(result));
  state.dailyResult = result;
  return result;
}

// ── Building rounds ──────────────────────────────────────────────────────────

// country name → { hard:[metas], medium:[metas], easy:[metas incl. flag] }
function countryMetaIndex() {
  const idx = {};
  const ensure = (n) => (idx[n] ||= { hard: [], medium: [], easy: [] });
  for (const m of META_LIBRARY) {
    const tier = TIER_BY_CATEGORY[m.category];
    if (!tier) continue;
    for (const c of m.countries) {
      if (CLICKABLE_COUNTRIES.has(c.name)) ensure(c.name)[tier].push(m);
    }
  }
  for (const name of CLICKABLE_COUNTRIES) {
    if (!NAME_TO_FLAG[name]) continue;
    ensure(name).easy.push(makeFlagClue(name));
  }
  return idx;
}

function pickOne(arr, seed) {
  return arr[Math.floor(mulberry32(seed >>> 0)() * arr.length)];
}

function buildSession(seed) {
  const idx = countryMetaIndex();
  const eligible = [...CLICKABLE_COUNTRIES].filter(
    (n) => idx[n] && idx[n].hard.length && idx[n].medium.length && idx[n].easy.length
  );
  const order = seededShuffle(eligible, seed).slice(0, Math.min(ROUND_COUNT, eligible.length));
  return order.map((name, i) => {
    const spec = ROUND_SPECS[i];
    return {
      country: name,
      flag: NAME_TO_FLAG[name],
      // one meta per tier this round needs, shown one at a time
      clues: spec.tiers.map((t) => pickOne(idx[name][t], seed ^ hashString(t + i))),
      base: spec.base,
      mult: spec.mult,
      maxPoints: spec.base[0] * spec.mult,
      wrongGuesses: [],
    };
  });
}

// ── Game flow ────────────────────────────────────────────────────────────────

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

  const seed = mode === "daily"
    ? hashString(state.dailyKey)
    : (state.practiceSeed = Date.now() & 0xffffffff);
  state.session = buildSession(seed);
  state.roundIndex = 0;
  state.clueIndex = 0;
  state.guess = null;
  state.scores = [];
  state.mapView = { current: null };
  state.phase = state.session.length > 0 ? "playing" : "idle";
  if (state.phase === "playing") startClueTimer();
  render();
}

function startClueTimer() {
  stopTimer();
  state.remaining = ROUND_SECONDS;
  state.deadline = Date.now() + ROUND_SECONDS * 1000;
  state.timerId = window.setInterval(() => {
    state.remaining = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
    if (state.remaining <= 0) resolveClue();
    else updateTimerText();
  }, 250);
}

function stopTimer() {
  if (state.timerId) window.clearInterval(state.timerId);
  state.timerId = null;
}

function currentRound() {
  return state.session[state.roundIndex];
}

function clueAccepted(clue) {
  return clue.countries.filter((c) => CLICKABLE_COUNTRIES.has(c.name)).map((c) => c.name);
}

// Called by Submit, by the timer, and by Skip (guess may be null).
// All of a round's points (clue bonuses and the distance fallback) scale by the
// round's multiplier.
function resolveClue() {
  if (state.phase !== "playing") return;
  stopTimer();

  const round = currentRound();
  const clue = round.clues[state.clueIndex];
  const accepted = clueAccepted(clue);
  const guess = state.guess;

  if (guess && accepted.includes(guess)) {
    finishRound({ correct: true, points: round.base[state.clueIndex] * round.mult, distKm: 0, guess, clue });
    return;
  }

  if (guess && !round.wrongGuesses.includes(guess)) round.wrongGuesses.push(guess);

  if (state.clueIndex < round.clues.length - 1) {
    state.clueIndex += 1;
    state.guess = null;
    startClueTimer();
    render();
    return;
  }

  // Missed the final clue → distance from the last guess to the country, × mult.
  const d = guess ? distanceBetween(state.features, guess, round.country) : null;
  const base = d != null && Number.isFinite(d) ? Math.round(DISTANCE_MAX * Math.exp(-d / SCORE_DECAY_KM)) : 0;
  finishRound({ correct: false, points: base * round.mult, distKm: d, guess, clue });
}

function skipClue() {
  state.guess = null;
  resolveClue();
}

function finishRound({ correct, points, distKm, guess, clue }) {
  const round = currentRound();
  state.scores.push({
    country: round.country,
    flag: round.flag,
    category: clue.category,
    tier: TIER_BY_CATEGORY[clue.category],
    solvedClue: correct ? state.clueIndex : -1,
    cluesShown: state.clueIndex + 1,
    mult: round.mult,
    maxPoints: round.maxPoints,
    correct,
    points,
    distKm,
    guess,
    acceptedCountries: clue.countries.filter((c) => CLICKABLE_COUNTRIES.has(c.name)),
  });
  if (state.roundIndex + 1 >= state.session.length) saveDailyResult();
  state.phase = "result";
  render();
}

function nextRound() {
  if (state.phase !== "result") return;
  state.roundIndex += 1;
  state.clueIndex = 0;
  state.guess = null;
  if (state.roundIndex >= state.session.length) {
    saveDailyResult();
    state.phase = "final";
    render();
    return;
  }
  state.phase = "playing";
  startClueTimer();
  render();
}

// ── Render ───────────────────────────────────────────────────────────────────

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
      return renderPlay();
    case "result":
      return renderResult();
  }
}

function answerLabel(s) {
  if (s.country) return `${s.flag} ${escHtml(s.country)}`;
  const cs = s.answerCountries || [];
  return cs.length ? `${cs.map((c) => c.flag).join("")} ${escHtml(cs[0].name)}` : "—";
}

function renderStart() {
  const result = state.dailyResult;
  app.innerHTML = `
    <main class="start-screen">
      <section class="start-copy">
        <p class="eyebrow">Daily GeoGuessr Meta Quiz</p>
        <h1>MetaGuessr</h1>
        <p>Name one country per round from its GeoGuessr tells, revealed a clue at a time. The ${ROUND_COUNT} rounds get harder and worth more: rounds 1-2 give a hard→medium→easy clue (9000/7000/5000), rounds 3-4 drop the easy clue at ×2, and round 5 is a single hard meta at ×3. ${ROUND_SECONDS}s a clue.</p>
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
                  <span>${answerLabel(s)}</span>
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
  const maxTotal = scores.reduce((s, r) => s + (r.maxPoints || 0), 0);
  const correct = scores.filter((s) => s.correct).length;
  const isPractice = state.mode === "practice";
  app.innerHTML = `
    <main class="start-screen">
      <section class="start-copy">
        <p class="eyebrow">${isPractice ? "Practice" : "Daily challenge"} complete</p>
        <h1>${total.toLocaleString()} <span class="total-denom">/ ${maxTotal.toLocaleString()}</span></h1>
        <p>${correct}/${scores.length} countries named</p>
        <div class="score-list">
          ${scores.map((s) => `
            <div class="score-row">
              <span>${answerLabel(s)}${s.correct ? ` <em class="clue-tag">clue ${s.solvedClue + 1}</em>` : ""}</span>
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

function clueImageHtml(clue) {
  if (clue.isFlag) {
    return `
      <div class="flag-wrap">
        ${clue.flagImage
          ? `<img class="meta-image flag-image" src="${escAttr(clue.flagImage)}" alt="" draggable="false"
                 onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />`
          : ""}
        <span class="flag-fallback" style="${clue.flagImage ? "display:none" : "display:flex"}">${clue.flag || "🏳️"}</span>
      </div>`;
  }
  return `<img class="meta-image" src="${escAttr(clue.src)}" alt="" draggable="false" />`;
}

function renderPlay() {
  const round = currentRound();
  const clue = round.clues[state.clueIndex];
  const tier = TIER_BY_CATEGORY[clue.category];
  const worth = round.base[state.clueIndex] * round.mult;
  const lastClue = round.clues.length - 1;

  app.innerHTML = `
    <main class="game-screen">
      <div class="top-hud">
        <div class="hud-block">
          <span>Round</span>
          <strong>${state.roundIndex + 1} / ${state.session.length}${round.mult > 1 ? ` <em class="mult-badge">×${round.mult}</em>` : ""}</strong>
        </div>
        <div class="hud-block hud-category">
          <span>Clue ${state.clueIndex + 1}/${round.clues.length} · ${TIER_LABEL[tier]} · ${worth.toLocaleString()} pts</span>
          <strong>${escHtml(clue.category)}</strong>
        </div>
        <div class="hud-block hud-timer ${state.remaining <= 10 ? "timer-urgent" : ""}">
          <span>Time</span>
          <strong data-timer>${formatTime(state.remaining)}</strong>
        </div>
      </div>

      <div class="meta-image-wrap">
        ${clueImageHtml(clue)}
      </div>

      <div class="map-panel">
        ${round.wrongGuesses.length ? `<div class="clue-hint">Not ${round.wrongGuesses.map(escHtml).join(", ")} — here's an easier clue.</div>` : ""}
        <div class="map-frame" data-map></div>
        <div class="map-footer">
          <span class="selected-label" data-selected-label></span>
          ${state.clueIndex < lastClue ? `<button class="skip-btn" data-skip>Skip clue</button>` : ""}
          <button class="submit-btn" data-submit ${state.guess ? "" : "disabled"}>Submit</button>
        </div>
      </div>
    </main>`;

  mountMap(app.querySelector("[data-map]"), {
    features: state.features,
    guesses: state.guess ? [state.guess] : [],
    wrongGuesses: round.wrongGuesses,
    interactive: true,
    viewRef: state.mapView,
    onPick: (country) => selectGuess(country),
  });

  updateSelectedLabel();
  app.querySelector("[data-submit]")?.addEventListener("click", () => resolveClue());
  app.querySelector("[data-skip]")?.addEventListener("click", skipClue);
  updateTimerText();
}

function renderResult() {
  const round = currentRound();
  const score = state.scores[state.scores.length - 1];
  const badge = score.correct
    ? `Solved on clue ${score.solvedClue + 1}`
    : score.guess ? "Missed" : "Time's up";

  app.innerHTML = `
    <main class="game-screen result-view">
      <div class="result-scroll">
        <div class="result-banner ${score.correct ? "banner-correct" : "banner-wrong"}">
          <div class="result-main">
            <span class="result-label">${badge}</span>
            <span class="result-country">${round.flag} ${escHtml(round.country)}</span>
            ${!score.correct && score.distKm != null ? `<span class="result-dist">your guess ${formatKm(score.distKm)} away</span>` : ""}
          </div>
          <strong class="result-pts">${score.points > 0 ? "+" : ""}${score.points.toLocaleString()}</strong>
        </div>

        <div class="result-map"><div class="map-frame" data-map></div></div>

        <div class="clues-gallery">
          <p class="gallery-title">All clues for ${round.flag} ${escHtml(round.country)}</p>
          ${round.clues.map((c, k) => {
            const t = TIER_BY_CATEGORY[c.category];
            return `
              <div class="clue-card ${k === score.solvedClue ? "solved" : ""}">
                <div class="clue-card-img">${clueImageHtml(c)}</div>
                <div class="clue-card-body">
                  <span class="clue-card-tag">Clue ${k + 1} · ${TIER_LABEL[t]} · ${escHtml(c.category)}${k === score.solvedClue ? " · solved here" : ""}</span>
                  <p>${escHtml(c.description || "")}</p>
                </div>
              </div>`;
          }).join("")}
        </div>
      </div>

      <button class="next-btn result-next" data-next>
        ${state.roundIndex + 1 >= state.session.length ? "See final score" : "Next round →"}
      </button>
    </main>`;

  mountMap(app.querySelector("[data-map]"), {
    features: state.features,
    guesses: score.guess ? [score.guess] : [],
    closestGuess: score.guess,
    nearestAnswer: round.country,
    answerCountries: score.acceptedCountries.map((c) => c.name),
    interactive: false,
    viewRef: state.mapView,
    onPick: () => {},
  });

  app.querySelector("[data-next]")?.addEventListener("click", nextRound);
}

function selectGuess(country) {
  state.guess = country;
  const mapEl = app.querySelector("[data-map]");
  mapEl.querySelectorAll(".country-selected").forEach((el) => el.classList.remove("country-selected"));
  mapEl.querySelectorAll("[data-country]").forEach((el) => {
    if (el.dataset.country === country) el.classList.add("country-selected");
  });
  updateSelectedLabel();
  const btn = app.querySelector("[data-submit]");
  if (btn) btn.disabled = false;
}

function updateSelectedLabel() {
  const lbl = app.querySelector("[data-selected-label]");
  if (lbl) lbl.textContent = state.guess ? `📍 ${state.guess}` : "Tap a country to guess";
}

function updateTimerText() {
  const el = app.querySelector("[data-timer]");
  if (el && state.phase === "playing") el.textContent = formatTime(state.remaining);
}

// ── Seeded RNG / helpers ──────────────────────────────────────────────────────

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
