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
  return { toBase, fromBase, convertUnits, TEMP_UNITS, convertCurrency, parseRatesResponse, formatRate };
})();
if (typeof window !== 'undefined') window.CalcolatorePure = CalcolatorePure;
if (typeof module !== 'undefined' && module.exports) module.exports = CalcolatorePure;
