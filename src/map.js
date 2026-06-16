export const MAP_W = 960;
export const MAP_H = 500;

// ISO numeric → meta library country name (only countries present in 110m topojson)
export const ISO_TO_COUNTRY = {
  8: "Albania", 32: "Argentina", 36: "Australia", 40: "Austria",
  50: "Bangladesh", 56: "Belgium", 64: "Bhutan", 68: "Bolivia",
  72: "Botswana", 76: "Brazil", 100: "Bulgaria", 116: "Cambodia",
  124: "Canada", 152: "Chile", 156: "China", 170: "Colombia",
  188: "Costa Rica", 191: "Croatia", 203: "Czech Republic",
  208: "Denmark", 214: "Dominican Republic", 218: "Ecuador",
  233: "Estonia", 748: "Eswatini", 246: "Finland", 250: "France",
  276: "Germany", 288: "Ghana", 300: "Greece", 304: "Greenland",
  320: "Guatemala", 348: "Hungary", 352: "Iceland", 356: "India",
  360: "Indonesia", 372: "Ireland", 376: "Israel", 380: "Italy",
  392: "Japan", 400: "Jordan", 404: "Kenya", 417: "Kyrgyzstan",
  418: "Laos", 428: "Latvia", 426: "Lesotho", 440: "Lithuania",
  442: "Luxembourg", 450: "Madagascar", 458: "Malaysia", 484: "Mexico",
  496: "Mongolia", 499: "Montenegro", 528: "Netherlands",
  554: "New Zealand", 566: "Nigeria", 807: "North Macedonia",
  578: "Norway", 586: "Pakistan", 275: "Palestine", 591: "Panama",
  604: "Peru", 608: "Philippines", 616: "Poland", 620: "Portugal",
  630: "Puerto Rico", 634: "Qatar", 642: "Romania", 643: "Russia",
  646: "Rwanda", 686: "Senegal", 688: "Serbia", 703: "Slovakia",
  705: "Slovenia", 710: "South Africa", 410: "South Korea",
  724: "Spain", 144: "Sri Lanka", 752: "Sweden", 756: "Switzerland",
  158: "Taiwan", 764: "Thailand", 788: "Tunisia", 792: "Turkey",
  800: "Uganda", 804: "Ukraine", 784: "United Arab Emirates (UAE)",
  826: "United Kingdom (UK)", 840: "United States of America (USA)",
  858: "Uruguay", 704: "Vietnam",
};

export const CLICKABLE_COUNTRIES = new Set(Object.values(ISO_TO_COUNTRY));

let cachedFeatures = null;

export async function loadWorld() {
  if (cachedFeatures) return cachedFeatures;

  const topo = await fetch(
    "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
  ).then((r) => r.json());

  cachedFeatures = topoFeatures(topo);
  return cachedFeatures;
}

// ── Topojson decoder (no external library) ──────────────────────────────────

function decodeArcs(topo) {
  const [sx, sy] = topo.transform.scale;
  const [tx, ty] = topo.transform.translate;
  return topo.arcs.map((arc) => {
    let px = 0, py = 0;
    return arc.map((pt) => {
      const lon = (px += pt[0]) * sx + tx;
      const lat = (py += pt[1]) * sy + ty;
      return [lon, lat];
    });
  });
}

function stitchRing(decodedArcs, indices) {
  const pts = [];
  for (const i of indices) {
    const arc = i >= 0 ? decodedArcs[i] : [...decodedArcs[~i]].reverse();
    for (let j = 0; j < arc.length - 1; j++) pts.push(arc[j]);
  }
  return pts;
}

function topoFeatures(topo) {
  const arcs = decodeArcs(topo);
  return topo.objects.countries.geometries.map((geom) => {
    const id = parseInt(geom.id, 10);
    const countryName = ISO_TO_COUNTRY[id] || null;
    let rings = [];

    if (geom.type === "Polygon") {
      rings = geom.arcs.map((r) => stitchRing(arcs, r));
    } else if (geom.type === "MultiPolygon") {
      rings = geom.arcs.flatMap((poly) => poly.map((r) => stitchRing(arcs, r)));
    }

    const centroid = computeCentroid(rings);
    return { id, countryName, rings, centroid };
  });
}

function computeCentroid(rings) {
  if (!rings.length) return null;
  // Use the largest ring for centroid (avoids tiny island outliers)
  const largest = rings.reduce((a, b) => (b.length > a.length ? b : a), rings[0]);
  if (!largest.length) return null;
  // Circular mean for longitude so antimeridian-crossing countries (Russia)
  // don't get a centroid pulled to the wrong side of the world.
  let cx = 0, cy = 0, sumLat = 0;
  for (const [lon, lat] of largest) {
    const r = (lon * Math.PI) / 180;
    cx += Math.cos(r);
    cy += Math.sin(r);
    sumLat += lat;
  }
  const meanLon = (Math.atan2(cy / largest.length, cx / largest.length) * 180) / Math.PI;
  return [meanLon, sumLat / largest.length];
}

// ── Projection ───────────────────────────────────────────────────────────────

function project([lon, lat]) {
  return [
    ((lon + 180) / 360) * MAP_W,
    ((90 - lat) / 180) * MAP_H,
  ];
}

function unproject([x, y]) {
  return [(x / MAP_W) * 360 - 180, 90 - (y / MAP_H) * 180];
}

function ringsToPath(rings) {
  return rings
    .map((ring) => {
      if (!ring.length) return "";
      // Split the ring wherever consecutive points leap more than half the map
      // width — that's an antimeridian crossing (e.g. Russia's far east), which
      // would otherwise draw a horizontal strip straight across the map.
      let d = "";
      let prevX = null;
      let open = false;
      for (const ll of ring) {
        const [x, y] = project(ll);
        if (prevX !== null && Math.abs(x - prevX) > MAP_W / 2) {
          d += "Z"; // close current sub-polygon
          open = false;
        }
        d += `${open ? "L" : "M"}${x},${y}`;
        open = true;
        prevX = x;
      }
      if (open) d += "Z";
      return d;
    })
    .join("");
}

// ── Map view state ───────────────────────────────────────────────────────────

function fullView() {
  return { x: 0, y: 0, w: MAP_W, h: MAP_H };
}

function clampView({ x, y, w, h }) {
  const minW = MAP_W / 8;
  const minH = MAP_H / 8;
  const cw = Math.max(minW, Math.min(MAP_W, w));
  const ch = Math.max(minH, Math.min(MAP_H, h));
  return {
    x: Math.max(0, Math.min(MAP_W - cw, x)),
    y: Math.max(0, Math.min(MAP_H - ch, y)),
    w: cw,
    h: ch,
  };
}

function zoomView(view, focus, factor) {
  const nextW = Math.max(MAP_W / 8, Math.min(MAP_W, view.w / factor));
  const nextH = Math.max(MAP_H / 8, Math.min(MAP_H, view.h / factor));
  const rx = (focus.x - view.x) / view.w;
  const ry = (focus.y - view.y) / view.h;
  return clampView({ x: focus.x - rx * nextW, y: focus.y - ry * nextH, w: nextW, h: nextH });
}

// ── mountMap ──────────────────────────────────────────────────────────────────

export function mountMap(container, opts) {
  const { features, onPick, interactive, viewRef } = opts;
  // guesses: country names the player picked.
  // answerCountries: every accepted country (result screen) — all highlighted.
  // closestGuess / nearestAnswer: endpoints of the connecting line.
  const guesses = opts.guesses || [];
  const guessSet = new Set(guesses);
  const wrongGuesses = opts.wrongGuesses || [];   // earlier misses this round
  const wrongSet = new Set(wrongGuesses);
  const answerCountries = opts.answerCountries || null;
  const answerSet = new Set(answerCountries || []);
  const closestGuess = opts.closestGuess || null;
  const nearestAnswer = opts.nearestAnswer || null;
  const isResult = !!answerCountries;

  // Build paths
  const paths = features
    .filter((f) => f.countryName)
    .map((f) => {
      const d = ringsToPath(f.rings);
      if (!d) return "";
      const name = f.countryName;
      let cls = "country";
      if (isResult && answerSet.has(name)) cls += " country-correct";
      else if (isResult && guessSet.has(name)) cls += " country-wrong";
      else if (!isResult && guessSet.has(name)) cls += " country-selected";
      else if (!isResult && wrongSet.has(name)) cls += " country-wrong country-dim";
      return `<path class="${cls}" d="${d}" data-country="${escAttr(name)}" />`;
    })
    .join("");

  // Markers + connecting line (result screen only)
  let lineSvg = "";
  const centroidOf = (name) => features.find((f) => f.countryName === name)?.centroid;

  if (isResult) {
    // Line from the closest guess to the nearest accepted answer
    if (closestGuess && nearestAnswer && !answerSet.has(closestGuess)) {
      const gf = centroidOf(closestGuess);
      const af = centroidOf(nearestAnswer);
      if (gf && af) {
        const [gx, gy] = project(gf);
        const [ax, ay] = project(af);
        lineSvg += `<line class="centroid-line" x1="${gx}" y1="${gy}" x2="${ax}" y2="${ay}" />`;
      }
    }
    // Marker on every wrong guess
    for (const g of guesses) {
      if (answerSet.has(g)) continue;
      const gf = centroidOf(g);
      if (gf) { const [x, y] = project(gf); lineSvg += markerSvg(x, y, "marker-wrong"); }
    }
    // A marker on each accepted answer, on top
    for (const a of answerCountries) {
      const af = centroidOf(a);
      if (af) { const [x, y] = project(af); lineSvg += markerSvg(x, y, "marker-correct"); }
    }
  } else {
    // Selection phase: dim markers on earlier misses, bright on current pick
    for (const g of wrongGuesses) {
      const gf = centroidOf(g);
      if (gf) { const [x, y] = project(gf); lineSvg += markerSvg(x, y, "marker-wrong marker-dim"); }
    }
    for (const g of guesses) {
      const gf = centroidOf(g);
      if (gf) { const [x, y] = project(gf); lineSvg += markerSvg(x, y, "marker-selected"); }
    }
  }

  const view = viewRef?.current || fullView();

  container.innerHTML = `
    <div class="map-controls">
      <button type="button" data-zoom="out" title="Zoom out">−</button>
      <span data-zoom-pct>${Math.round((MAP_W / view.w) * 100)}%</span>
      <button type="button" data-zoom="in" title="Zoom in">+</button>
      <button type="button" data-zoom="reset" title="Reset">↺</button>
    </div>
    <svg class="map-svg" viewBox="${view.x} ${view.y} ${view.w} ${view.h}">
      <rect width="${MAP_W}" height="${MAP_H}" class="ocean" />
      ${paths}
      ${lineSvg}
    </svg>
  `;

  const svg = container.querySelector("svg");
  const zoomPct = container.querySelector("[data-zoom-pct]");

  function applyView(v) {
    if (viewRef) viewRef.current = v;
    svg.setAttribute("viewBox", `${v.x} ${v.y} ${v.w} ${v.h}`);
    if (zoomPct) zoomPct.textContent = `${Math.round((MAP_W / v.w) * 100)}%`;
  }

  function getView() {
    return viewRef?.current || fullView();
  }

  container.querySelector(".map-controls").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-zoom]");
    if (!btn) return;
    e.stopPropagation();
    const v = getView();
    const center = { x: v.x + v.w / 2, y: v.y + v.h / 2 };
    if (btn.dataset.zoom === "in") applyView(zoomView(v, center, 1.6));
    else if (btn.dataset.zoom === "out") applyView(zoomView(v, center, 1 / 1.6));
    else applyView(fullView());
  });

  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    const focus = svgPoint(svg, e);
    applyView(zoomView(getView(), focus, e.deltaY < 0 ? 1.3 : 1 / 1.3));
  }, { passive: false });

  // Read the target country at pointerdown — BEFORE setPointerCapture redirects
  // e.target on subsequent events to the SVG element itself.
  let drag = null, pendingPick = null;

  svg.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    const path = e.target.closest("[data-country]");
    pendingPick = interactive && path ? path.dataset.country : null;
    drag = { cx: e.clientX, cy: e.clientY, view: getView() };
    svg.setPointerCapture(e.pointerId);
  });

  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.cx, dy = e.clientY - drag.cy;
    if (Math.abs(dx) + Math.abs(dy) > 4) pendingPick = null; // pan, not click
    const rect = svg.getBoundingClientRect();
    const v = drag.view;
    applyView(clampView({
      x: v.x - (dx / rect.width) * v.w,
      y: v.y - (dy / rect.height) * v.h,
      w: v.w, h: v.h,
    }));
  });

  svg.addEventListener("pointerup", (e) => {
    try { svg.releasePointerCapture(e.pointerId); } catch { /* capture may already be lost */ }
    drag = null;
    if (pendingPick) { onPick(pendingPick); pendingPick = null; }
  });

  svg.addEventListener("pointercancel", () => {
    drag = null;
    pendingPick = null;
  });

  // Fallback: a plain click also selects, in case pointer events behave
  // unexpectedly on a given browser. didPan guards against drag-then-release.
  if (interactive) {
    svg.addEventListener("click", (e) => {
      const path = e.target.closest("[data-country]");
      if (path && !drag) onPick(path.dataset.country);
    });
  }

  applyView(view);
}

// ── Distance ─────────────────────────────────────────────────────────────────

export function distanceBetween(features, countryA, countryB) {
  const fa = features.find((f) => f.countryName === countryA);
  const fb = features.find((f) => f.countryName === countryB);
  if (!fa?.centroid || !fb?.centroid) return null;
  return haversine(fa.centroid, fb.centroid);
}

function haversine([lon1, lat1], [lon2, lat2]) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function svgPoint(svg, e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const m = pt.matrixTransform(svg.getScreenCTM().inverse());
  return { x: m.x, y: m.y };
}

function markerSvg(x, y, cls) {
  return `<circle class="${cls}" cx="${x}" cy="${y}" r="7" />`;
}

function escAttr(v) {
  return String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
