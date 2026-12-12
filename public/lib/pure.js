/* Logica pura del Calcolatore: nessuna dipendenza dal DOM.
   Usata da app.js nel browser e dai test con Node (tests/).
   Le formule qui sono le stesse dell'app originale. */
const CalcolatorePure = (() => {
  const toBase = (u, x) => (u.f !== undefined ? x * u.f : u.to(x));
  const fromBase = (u, b) => (u.f !== undefined ? b / u.f : u.from(b));
  const convertUnits = (x, fromUnit, toUnit) => {
    if (fromUnit === toUnit) return x;
    return fromBase(toUnit, toBase(fromUnit, x));
  };
  // Unità di temperatura dell'app (base: gradi Celsius).
  const TEMP_UNITS = {
    c:  { id: 'c',  to: (x) => x,                from: (b) => b },
    f:  { id: 'f',  to: (x) => (x - 32) * 5 / 9, from: (b) => b * 9 / 5 + 32 },
    k:  { id: 'k',  to: (x) => x - 273.15,       from: (b) => b + 273.15 },
    r:  { id: 'r',  to: (x) => (x - 491.67) * 5 / 9, from: (b) => (b + 273.15) * 9 / 5 },
    re: { id: 're', to: (x) => x * 1.25,         from: (b) => b * 0.8 },
  };
  const convertCurrency = (x, fromRate, toRate) =>
    (!fromRate || !toRate) ? NaN : (x / fromRate) * toRate;
  // Valida la risposta di open.er-api.com come faceva refreshRates().
  // Restituisce {ts, next, rates} oppure null se la risposta non è valida.
  const parseRatesResponse = (j, nowMs = Date.now()) => {
    if (!j || j.result !== 'success' || !j.rates || !j.rates.EUR || !j.rates.USD) return null;
    return {
      ts: (j.time_last_update_unix || nowMs / 1000) * 1000,
      next: (j.time_next_update_unix || 0) * 1000,
      rates: j.rates,
    };
  };
  const formatRate = (n) =>
    Number.isFinite(n) ? n.toLocaleString('it-IT', { maximumSignificantDigits: 6 }) : '—';

  /* --- "Sta nel foglio e scala consigliata" (sezione Scale) ---
     Formati ISO 216 in mm, lato corto x lato lungo. */
  const PAPER_SIZES = {
    A4: [210, 297], A3: [297, 420], A2: [420, 594], A1: [594, 841], A0: [841, 1189],
  };
  const PAPER_ORDER = ['A4', 'A3', 'A2', 'A1', 'A0'];
  /* Scale standard dalla più grande (più dettagliata) alla più piccola.
     factor = dimensione sul foglio / dimensione reale (stessa unità). */
  const STANDARD_SCALES = [
    { label: '10:1', factor: 10, n: 10, kind: 'enl' },
    { label: '5:1', factor: 5, n: 5, kind: 'enl' },
    { label: '2:1', factor: 2, n: 2, kind: 'enl' },
    { label: '1:1', factor: 1, n: 1, kind: 'nat' },
    ...[2, 5, 10, 20, 25, 50, 75, 100, 200, 500, 1000, 2000, 5000]
      .map((n) => ({ label: `1:${n}`, factor: 1 / n, n, kind: 'red' })),
  ];
  const MM_PER_UNIT = { mm: 1, cm: 10, m: 1000, km: 1000000 };
  const toMm = (value, unit) =>
    (Number.isFinite(value) && MM_PER_UNIT[unit]) ? value * MM_PER_UNIT[unit] : NaN;

  /* Calcola se un oggetto (dimensioni reali in mm) sta in un foglio e la
     scala standard più grande che ci sta nell'area utile.
     orientation: 'auto' | 'portrait' | 'landscape'; marginMm per lato;
     titleBlockMm = spazio extra riservato in basso (cartiglio).
     L'oggetto viene centrato nell'area utile. */
  const fitOnSheet = (opts) => {
    const o = opts || {};
    const objW = o.objWmm, objH = o.objHmm;
    const margin = o.marginMm === undefined ? 10 : o.marginMm;
    const titleBlock = o.titleBlockMm === undefined ? 0 : o.titleBlockMm;
    const size = PAPER_SIZES[o.paper];
    if (!size || !Number.isFinite(objW) || !Number.isFinite(objH) || objW <= 0 || objH <= 0 ||
        !Number.isFinite(margin) || margin < 0 ||
        !Number.isFinite(titleBlock) || titleBlock < 0) {
      return { ok: false, error: 'invalid' };
    }
    const orientations = o.orientation === 'portrait' ? ['portrait']
      : o.orientation === 'landscape' ? ['landscape'] : ['portrait', 'landscape'];
    const EPS = 1e-9;
    const attempts = [];
    for (const orientation of orientations) {
      const sheetW = orientation === 'portrait' ? size[0] : size[1];
      const sheetH = orientation === 'portrait' ? size[1] : size[0];
      const usableW = sheetW - 2 * margin;
      const usableH = sheetH - 2 * margin - titleBlock;
      if (usableW <= 0 || usableH <= 0) {
        attempts.push({ orientation, sheetW, sheetH, usableW, usableH, error: 'margin' });
        continue;
      }
      // Fattore massimo che fa stare l'oggetto nell'area utile.
      const maxFactor = Math.min(usableW / objW, usableH / objH);
      const fitting = STANDARD_SCALES.filter((s) => s.factor <= maxFactor * (1 + EPS));
      const scale = fitting.length ? fitting[0] : null;
      const factor = scale ? scale.factor : maxFactor;
      const drawnW = objW * factor, drawnH = objH * factor;
      attempts.push({
        orientation, sheetW, sheetH, usableW, usableH, maxFactor,
        scale, fittingScales: fitting.map((s) => s.label),
        drawnW, drawnH,
        margins: {
          left: (sheetW - drawnW) / 2, right: (sheetW - drawnW) / 2,
          top: margin + (usableH - drawnH) / 2,
          bottom: margin + titleBlock + (usableH - drawnH) / 2,
        },
        occupancy: (drawnW * drawnH) / (usableW * usableH) * 100,
        customDenominator: 1 / maxFactor,
      });
    }
    const usable = attempts.filter((a) => !a.error);
    if (!usable.length) return { ok: false, error: 'margin', paper: o.paper };
    // Orientamento migliore: scala standard più grande; a pari scala,
    // fattore massimo più alto (oggetto più "giusto" nel foglio).
    usable.sort((a, b) => {
      const fa = a.scale ? a.scale.factor : 0, fb = b.scale ? b.scale.factor : 0;
      if (fb !== fa) return fb - fa;
      return b.maxFactor - a.maxFactor;
    });
    const best = usable[0];
    return {
      ok: true, fits: !!best.scale, paper: o.paper,
      orientation: best.orientation,
      suggestedOrientation: orientations.length > 1 ? best.orientation : null,
      sheetW: best.sheetW, sheetH: best.sheetH,
      usableW: best.usableW, usableH: best.usableH,
      scale: best.scale, fittingScales: best.fittingScales,
      drawnW: best.drawnW, drawnH: best.drawnH,
      margins: best.margins, occupancy: best.occupancy,
      customDenominator: best.customDenominator,
      marginMm: margin, titleBlockMm: titleBlock,
    };
  };

  return { toBase, fromBase, convertUnits, TEMP_UNITS, convertCurrency, parseRatesResponse, formatRate,
    PAPER_SIZES, PAPER_ORDER, STANDARD_SCALES, toMm, fitOnSheet };
})();
if (typeof window !== 'undefined') window.CalcolatorePure = CalcolatorePure;
if (typeof module !== 'undefined' && module.exports) module.exports = CalcolatorePure;
