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
    if (!j || j.result !== 'success' || !j.rates || typeof j.rates !== 'object') return null;
    /* Ogni tasso deve essere un numero finito e positivo: un tasso
       negativo o nullo (risposta corrotta/manomessa) darebbe cambi
       assurdi invece di far scattare il ripiego sui tassi salvati. */
    const vals = Object.values(j.rates);
    if (!vals.length || !vals.every((v) => Number.isFinite(v) && v > 0)) return null;
    if (!j.rates.EUR || !j.rates.USD) return null;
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
    { label: '100:1', factor: 100, n: 100, kind: 'enl' },
    { label: '50:1', factor: 50, n: 50, kind: 'enl' },
    { label: '20:1', factor: 20, n: 20, kind: 'enl' },
    { label: '10:1', factor: 10, n: 10, kind: 'enl' },
    { label: '5:1', factor: 5, n: 5, kind: 'enl' },
    { label: '2:1', factor: 2, n: 2, kind: 'enl' },
    { label: '1:1', factor: 1, n: 1, kind: 'nat' },
    ...[2, 5, 10, 20, 25, 50, 75, 100, 125, 150, 200, 250, 500, 1000, 2000, 5000, 10000, 25000, 50000]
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
      /* Senza scala standard si consiglia 1:ceil(1/maxFactor):
         dimensioni disegnate e margini devono usare quel fattore,
         non il massimo esatto, o i numeri mostrati non tornano. */
      const factor = scale ? scale.factor : 1 / Math.ceil(1 / maxFactor);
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


  /* --- Geometria e pendenze ---
     Tutte le misure in ingresso usano la stessa unità: area e volume
     escono in quella unità al quadrato / al cubo. Errori come codici,
     così l'interfaccia li traduce in messaggi semplici. */
  const pos = (x) => Number.isFinite(x) && x > 0;
  /* Risultato rappresentabile: con misure enormi area/volume possono
     andare in Infinity pur con input finiti; in quel caso errore
     esplicito 'tooLarge' invece di una scheda con "—". */
  const finRes = (r, keys) => keys.every((k) => r[k] === null || r[k] === undefined || Number.isFinite(r[k]))
    ? r : { ok: false, error: 'tooLarge' };
  /* Raggio e diametro entrambi scritti devono essere coerenti
     (diametro = 2·raggio, tolleranza relativa 1e-9): prima il
     diametro veniva ignorato in silenzio. */
  const radiusOf = (d) => {
    const hasR = d.radius !== undefined && d.radius !== null && d.radius !== '';
    const hasD = d.diameter !== undefined && d.diameter !== null && d.diameter !== '';
    if (hasR && !pos(d.radius)) return { error: 'invalid' };
    if (hasD && !pos(d.diameter)) return { error: 'invalid' };
    if (hasR && hasD && Math.abs(d.diameter - 2 * d.radius) > 1e-9 * Math.max(d.diameter, 2 * d.radius)) {
      return { error: 'inconsistent' };
    }
    const r = hasR ? d.radius : (hasD ? d.diameter / 2 : NaN);
    return pos(r) ? { r } : { error: 'invalid' };
  };
  const optPos = (x) => x === undefined || x === null || x === '' || pos(x);
  const triangleOk = (a, b, c) => pos(a) && pos(b) && pos(c) &&
    a + b > c && a + c > b && b + c > a;

  /* Figure piane: area e, quando i dati bastano, perimetro.
     dims: square{side} rectangle{width,height}
     triangle{base,height,sideA,sideB,sideC} circle{radius|diameter}
     trapezoid{baseMajor,baseMinor,height,legA,legB}
     parallelogram{base,height,side} */
  const planeShape = (shape, dims) => {
    const d = dims || {};
    switch (shape) {
      case 'square':
        if (!pos(d.side)) return { ok: false, error: 'invalid' };
        return finRes({ ok: true, area: d.side * d.side, perimeter: 4 * d.side }, ['area', 'perimeter']);
      case 'rectangle':
        if (!pos(d.width) || !pos(d.height)) return { ok: false, error: 'invalid' };
        return finRes({ ok: true, area: d.width * d.height, perimeter: 2 * (d.width + d.height) }, ['area', 'perimeter']);
      case 'triangle': {
        if (!pos(d.base) || !pos(d.height)) return { ok: false, error: 'invalid' };
        const sides = [d.sideA, d.sideB, d.sideC];
        const given = sides.filter((s) => s !== undefined && s !== null && s !== '').length;
        let perimeter = null;
        if (given === 3) {
          if (!triangleOk(d.sideA, d.sideB, d.sideC)) return { ok: false, error: 'triangle' };
          /* L'altezza non può superare il lato più lungo. */
          if (d.height > Math.max(d.sideA, d.sideB, d.sideC) * (1 + 1e-12)) {
            return { ok: false, error: 'inconsistent' };
          }
          perimeter = d.sideA + d.sideB + d.sideC;
        } else if (given > 0 && !sides.every(optPos)) {
          return { ok: false, error: 'invalid' };
        }
        return finRes({ ok: true, area: d.base * d.height / 2, perimeter }, ['area', 'perimeter']);
      }
      case 'circle': {
        const rr = radiusOf(d);
        if (rr.error) return { ok: false, error: rr.error };
        const r = rr.r;
        return finRes({ ok: true, area: Math.PI * r * r, perimeter: 2 * Math.PI * r, radius: r, diameter: 2 * r }, ['area', 'perimeter']);
      }
      case 'trapezoid': {
        if (!pos(d.baseMajor) || !pos(d.baseMinor) || !pos(d.height)) return { ok: false, error: 'invalid' };
        const legs = [d.legA, d.legB];
        const given = legs.filter((s) => s !== undefined && s !== null && s !== '').length;
        let perimeter = null;
        if (given === 2) {
          if (!pos(d.legA) || !pos(d.legB)) return { ok: false, error: 'invalid' };
          /* Un lato obliquo non può essere più corto dell'altezza. */
          if (d.legA < d.height * (1 - 1e-12) || d.legB < d.height * (1 - 1e-12)) {
            return { ok: false, error: 'inconsistent' };
          }
          perimeter = d.baseMajor + d.baseMinor + d.legA + d.legB;
        } else if (given > 0 && !legs.every(optPos)) {
          return { ok: false, error: 'invalid' };
        }
        return finRes({ ok: true, area: (d.baseMajor + d.baseMinor) * d.height / 2, perimeter }, ['area', 'perimeter']);
      }
      case 'parallelogram': {
        if (!pos(d.base) || !pos(d.height)) return { ok: false, error: 'invalid' };
        if (!optPos(d.side)) return { ok: false, error: 'invalid' };
        if (pos(d.side) && d.side < d.height * (1 - 1e-12)) {
          return { ok: false, error: 'inconsistent' };
        }
        const perimeter = pos(d.side) ? 2 * (d.base + d.side) : null;
        return finRes({ ok: true, area: d.base * d.height, perimeter }, ['area', 'perimeter']);
      }
      default:
        return { ok: false, error: 'invalid' };
    }
  };

  /* Solidi: box{length,width,height} cylinder{radius|diameter,height}
     prism{base,height,length} (prisma a base triangolare). */
  const solidVolume = (solid, dims) => {
    const d = dims || {};
    switch (solid) {
      case 'box':
        if (!pos(d.length) || !pos(d.width) || !pos(d.height)) return { ok: false, error: 'invalid' };
        return finRes({ ok: true, volume: d.length * d.width * d.height,
          surface: 2 * (d.length * d.width + d.length * d.height + d.width * d.height) }, ['volume', 'surface']);
      case 'cylinder': {
        const rr = radiusOf(d);
        if (rr.error) return { ok: false, error: rr.error };
        const r = rr.r;
        if (!pos(d.height)) return { ok: false, error: 'invalid' };
        return finRes({ ok: true, volume: Math.PI * r * r * d.height,
          surface: 2 * Math.PI * r * (r + d.height), radius: r, diameter: 2 * r }, ['volume', 'surface']);
      }
      case 'prism':
        if (!pos(d.base) || !pos(d.height) || !pos(d.length)) return { ok: false, error: 'invalid' };
        return finRes({ ok: true, volume: d.base * d.height / 2 * d.length, surface: null }, ['volume']);
      default:
        return { ok: false, error: 'invalid' };
    }
  };

  /* Pitagora: esattamente due lati noti tra cateti a, b e ipotenusa c.
     Restituisce tutti e tre i lati e quale è stato calcolato. */
  const pythagoras = (sides) => {
    const s = sides || {};
    const known = ['a', 'b', 'c'].filter((k) => pos(s[k]));
    const given = ['a', 'b', 'c'].filter((k) => s[k] !== undefined && s[k] !== null && s[k] !== '');
    if (given.length !== 2 || known.length !== 2) return { ok: false, error: 'invalid' };
    let { a, b, c } = s, found;
    if (!pos(c)) { c = Math.hypot(a, b); found = 'c'; }
    else if (!pos(a)) {
      if (b >= c) return { ok: false, error: 'leg' };
      a = Math.sqrt((c - b) * (c + b)); if (!Number.isFinite(a)) a = c * Math.sqrt(1 - (b / c) * (b / c)); found = 'a';
    } else {
      if (a >= c) return { ok: false, error: 'leg' };
      b = Math.sqrt((c - a) * (c + a)); if (!Number.isFinite(b)) b = c * Math.sqrt(1 - (a / c) * (a / c)); found = 'b';
    }
    return finRes({ ok: true, a, b, c, found, area: a * b / 2, perimeter: a + b + c }, ['a', 'b', 'c', 'area', 'perimeter']);
  };

  /* Pendenze: rise = dislivello (può essere negativo in discesa),
     run = distanza orizzontale, sempre più grande di zero. */
  const slopeFromRiseRun = (rise, run) => {
    if (!Number.isFinite(rise) || !pos(run)) return { ok: false, error: 'invalid' };
    const ratio = rise / run;
    if (!Number.isFinite(ratio) || !Number.isFinite(ratio * 100)) return { ok: false, error: 'tooLarge' };
    return { ok: true, rise, run, ratio, percent: ratio * 100,
      degrees: Math.atan(ratio) * 180 / Math.PI,
      oneIn: ratio === 0 ? null : 1 / Math.abs(ratio) };
  };
  const slopeFromPercent = (percent, run) => {
    if (!Number.isFinite(percent) || !pos(run)) return { ok: false, error: 'invalid' };
    return slopeFromRiseRun(percent / 100 * run, run);
  };
  const percentToDegrees = (percent) =>
    Number.isFinite(percent) ? Math.atan(percent / 100) * 180 / Math.PI : NaN;
  const degreesToPercent = (degrees) =>
    (Number.isFinite(degrees) && Math.abs(degrees) < 90)
      ? Math.tan(degrees * Math.PI / 180) * 100 : NaN;

  /* --- Cantiere e rilievo ---
     Coordinate planimetriche in metri: X verso Est, Y verso Nord,
     Z quota. Azimut topografico: gradi dal Nord in senso orario
     (Nord 0°, Est 90°, Sud 180°, Ovest 270°), quindi atan2(ΔX, ΔY). */
  const fin = (x) => Number.isFinite(x);
  const surveyPoints = (a, b) => {
    if (!a || !b || ![a.x, a.y, a.z, b.x, b.y, b.z].every(fin)) {
      return { ok: false, error: 'invalid' };
    }
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    const plan = Math.hypot(dx, dy);
    if (!fin(plan)) return { ok: false, error: 'tooLarge' };
    if (!(plan > 0)) {
      /* Stessa X,Y: se anche Z coincide è lo stesso punto; se Z
         differisce i punti sono uno sopra l'altro: distanza
         inclinata = |ΔZ|, azimut e pendenza indefiniti. */
      if (dz === 0) return { ok: false, error: 'samePoint', dx, dy, dz, plan };
      return { ok: true, vertical: true, dx, dy, dz, plan: 0,
        slopeDist: Math.abs(dz), percent: null, degrees: dz > 0 ? 90 : -90, azimuth: null };
    }
    const slopeDist = Math.hypot(plan, dz);
    if (!fin(slopeDist) || !fin(dz / plan * 100)) return { ok: false, error: 'tooLarge' };
    let azimuth = Math.atan2(dx, dy) * 180 / Math.PI;
    if (azimuth < 0) azimuth += 360;
    return { ok: true, dx, dy, dz, plan, slopeDist,
      percent: dz / plan * 100,
      degrees: Math.atan2(dz, plan) * 180 / Math.PI,
      azimuth };
  };

  /* Area di un poligono da coordinate (formula di Gauss / shoelace).
     Punti in ordine lungo il perimetro; la chiusura è automatica e un
     eventuale ultimo punto uguale al primo viene ignorato. */
  const polygonArea = (points) => {
    if (!Array.isArray(points)) return { ok: false, error: 'invalid' };
    const pts = points.slice();
    if (pts.length > 1) {
      const f = pts[0], l = pts[pts.length - 1];
      if (f && l && f.x === l.x && f.y === l.y) pts.pop();
    }
    if (pts.length < 3 || !pts.every((p) => p && fin(p.x) && fin(p.y))) {
      return { ok: false, error: 'invalid' };
    }
    /* Auto-intersezione (es. punti in ordine incrociato, "bowtie"):
       la shoelace darebbe un'area netta fuorviante, quindi errore
       dedicato invece di "degenerate". Controllo O(n²) con n punti
       scritti a mano: trascurabile. */
    const orient = (p, q, r) => Math.sign((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x));
    const segCross = (p1, p2, p3, p4) => {
      const o1 = orient(p1, p2, p3), o2 = orient(p1, p2, p4);
      const o3 = orient(p3, p4, p1), o4 = orient(p3, p4, p2);
      return o1 !== 0 && o2 !== 0 && o3 !== 0 && o4 !== 0 && o1 !== o2 && o3 !== o4;
    };
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 2; j < pts.length; j++) {
        if (i === 0 && j === pts.length - 1) continue;
        if (segCross(pts[i], pts[(i + 1) % pts.length], pts[j], pts[(j + 1) % pts.length])) {
          return { ok: false, error: 'selfIntersect', count: pts.length };
        }
      }
    }
    let twice = 0, perimeter = 0;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], q = pts[(i + 1) % pts.length];
      twice += p.x * q.y - q.x * p.y;
      perimeter += Math.hypot(q.x - p.x, q.y - p.y);
    }
    const area = Math.abs(twice) / 2;
    if (!fin(area) || !fin(perimeter)) return { ok: false, error: 'tooLarge' };
    if (!(area > 0)) return { ok: false, error: 'degenerate', perimeter, count: pts.length };
    return { ok: true, area, perimeter, count: pts.length, signedArea: twice / 2 };
  };

  /* Scavo a pianta rettangolare con scarpa su tutti i lati.
     length/width = dimensioni del fondo, depth = profondità,
     slope = allargamento orizzontale per 1 di profondità (0 = pareti
     verticali). In alto ogni lato cresce di 2·slope·depth. Volume con
     la formula del prismatoide V = h/6·(A_fondo + A_alto + 4·A_metà),
     esatta perché le dimensioni variano linearmente con la quota. */
  const excavationVolume = (o) => {
    const d = o || {};
    if (!pos(d.length) || !pos(d.width) || !pos(d.depth) ||
        !fin(d.slope) || d.slope < 0) return { ok: false, error: 'invalid' };
    const grow = d.slope * d.depth;
    const topLength = d.length + 2 * grow, topWidth = d.width + 2 * grow;
    const bottomArea = d.length * d.width, topArea = topLength * topWidth;
    const midArea = (d.length + grow) * (d.width + grow);
    const volume = d.depth / 6 * (bottomArea + topArea + 4 * midArea);
    if (!fin(volume) || !fin(topArea)) return { ok: false, error: 'tooLarge' };
    return { ok: true, volume, bottomArea, topArea, topLength, topWidth };
  };

  /* Quantità materiali con sfrido percentuale.
     mode: concrete{length,width,thickness}
           masonry{length,height,thickness,openings}
           plaster{length,height,openings}
           tiles{length,height,openings,tileWidthCm,tileHeightCm}
     openings = superficie da sottrarre (porte/finestre), in m².
     Restituisce quantità netta e con sfrido; per le piastrelle anche
     il numero intero di piastrelle (arrotondato per eccesso). */
  const materialQuantity = (mode, o) => {
    const d = o || {};
    const waste = d.waste === undefined ? 0 : d.waste;
    const openings = d.openings === undefined ? 0 : d.openings;
    if (!fin(waste) || waste < 0 || waste > 200 ||
        !fin(openings) || openings < 0) return { ok: false, error: 'invalid' };
    const factor = 1 + waste / 100;
    let net, unit, extra = {};
    if (mode === 'concrete') {
      if (!pos(d.length) || !pos(d.width) || !pos(d.thickness)) return { ok: false, error: 'invalid' };
      net = d.length * d.width * d.thickness; unit = 'm3';
      extra = { area: d.length * d.width };
    } else if (mode === 'masonry' || mode === 'plaster' || mode === 'tiles') {
      if (!pos(d.length) || !pos(d.height)) return { ok: false, error: 'invalid' };
      const gross = d.length * d.height;
      net = gross - openings;
      if (!(net > 0)) return { ok: false, error: 'openings', gross };
      unit = 'm2'; extra = { gross };
      if (mode === 'masonry') {
        if (!pos(d.thickness)) return { ok: false, error: 'invalid' };
        extra.volume = net * d.thickness;
        extra.volumeWithWaste = extra.volume * factor;
      }
      if (mode === 'tiles') {
        if (!pos(d.tileWidthCm) || !pos(d.tileHeightCm)) return { ok: false, error: 'invalid' };
        const tileArea = d.tileWidthCm / 100 * (d.tileHeightCm / 100);
        extra.tileArea = tileArea;
        /* Epsilon: 12,6 / 0,36 = 35 esatto, ma in virgola mobile
           diventa 35,00000000000001 e il ceil darebbe 36 piastrelle. */
        const ceilEps = (q) => Math.ceil(q - 1e-9 * Math.max(1, Math.abs(q)));
        extra.tilesNet = ceilEps(net / tileArea);
        extra.tiles = ceilEps(net * factor / tileArea);
      }
    } else return { ok: false, error: 'invalid' };
    const withWaste = net * factor;
    if (!fin(net) || !fin(withWaste)) return { ok: false, error: 'tooLarge' };
    return { ok: true, mode, net, withWaste, waste, unit, ...extra };
  };

  return { toBase, fromBase, convertUnits, TEMP_UNITS, convertCurrency, parseRatesResponse, formatRate,
    PAPER_SIZES, PAPER_ORDER, STANDARD_SCALES, toMm, fitOnSheet,
    planeShape, solidVolume, pythagoras, slopeFromRiseRun, slopeFromPercent,
    percentToDegrees, degreesToPercent,
    surveyPoints, polygonArea, excavationVolume, materialQuantity };
})();
if (typeof window !== 'undefined') window.CalcolatorePure = CalcolatorePure;
if (typeof module !== 'undefined' && module.exports) module.exports = CalcolatorePure;
