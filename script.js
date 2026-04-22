/* ==========================================================================
   Bankroll Control Tool
   Local, vanilla, privacy first. No recommendations, no bookie connections.
   ========================================================================== */

(() => {
  "use strict";

  /* ========================================================================
     Storage schema
     ======================================================================== */
  const STORAGE_KEY = "bankroll_tool_v1";
  const LANG_KEY = "bank_lang";
  const WELCOME_KEY = "bank_welcomed";
  const SCHEMA_VERSION = 1;

  const DEFAULT_STATE = {
    version: SCHEMA_VERSION,
    settings: { bancaInicial: 1000, moneda: "€" },
    bets: []
  };

  /* ========================================================================
     i18n
     ======================================================================== */
  const I18N = {
    es: {
      "brand.sub": "Tracking analítico de banca",
      "nav.dashboard": "Dashboard",
      "nav.bets": "Apuestas",
      "nav.tools": "Herramientas",
      "nav.breakdowns": "Análisis",
      "nav.data": "Datos",

      "hero.eyebrow": "Bankroll control",
      "hero.title.1": "Tu banca,",
      "hero.title.2": "en números honestos.",
      "hero.sub": "EV, Kelly, equity curve y drawdown. Sin tipsters, sin recomendaciones, sin bookmakers conectados. Solo tus datos, en tu navegador.",
      "hero.bancaInicial": "Banca inicial",
      "hero.moneda": "Moneda",
      "hero.guardar": "Guardar ajustes",

      "dashboard.title": "Dashboard",
      "dashboard.range.all": "Todo",

      "kpi.banca": "Banca actual",
      "kpi.roi.sub": "Profit / stake total",
      "kpi.yield.sub": "Profit / número de apuestas",
      "kpi.winrate": "Win rate",

      "chart.title": "Curva de equity",
      "chart.ath": "ATH",
      "chart.dd": "Drawdown máx.",
      "chart.empty": "Registra tu primera apuesta para ver la curva.",

      "stat.totalBets": "Apuestas totales",
      "stat.avgStake": "Stake medio",
      "stat.avgOdds": "Cuota media",
      "stat.currentStreak": "Racha actual",
      "stat.bestStreak": "Mejor racha",
      "stat.worstStreak": "Peor racha",
      "stat.maxDD": "Drawdown máx.",
      "stat.profit": "Profit total",

      "bets.title": "Registro de apuestas",
      "bets.new": "Nueva apuesta",

      "form.date": "Fecha",
      "form.sport": "Deporte",
      "form.event": "Evento",
      "form.market": "Mercado",
      "form.selection": "Selección",
      "form.odds": "Cuota (decimal)",
      "form.stake": "Stake",
      "form.prob": "Probabilidad estimada (%)",
      "form.prob.help": "estimar",
      "form.outcome": "Resultado",
      "form.notes": "Notas",
      "form.cancel": "Cancelar",
      "form.save": "Guardar apuesta",

      "sport.football": "Fútbol",
      "sport.basketball": "Baloncesto",
      "sport.tennis": "Tenis",
      "sport.other": "Otros",

      "outcome.win": "Ganada",
      "outcome.loss": "Perdida",
      "outcome.void": "Anulada",
      "outcome.pending": "Pendiente",

      "filter.sport": "Deporte",
      "filter.outcome": "Resultado",
      "filter.from": "Desde",
      "filter.to": "Hasta",
      "filter.all": "Todos",
      "filter.clear": "Limpiar filtros",

      "th.date": "Fecha",
      "th.sport": "Deporte",
      "th.event": "Evento",
      "th.market": "Mercado",
      "th.selection": "Selección",
      "th.odds": "Cuota",
      "th.stake": "Stake",
      "th.prob": "Prob.",
      "th.ev": "EV",
      "th.outcome": "Resultado",
      "th.profit": "Profit",
      "th.actions": "Acciones",
      "table.empty": "Sin apuestas registradas todavía.",

      "widgets.title": "Herramientas",
      "evkelly.title": "EV y Kelly",
      "evkelly.odds": "Cuota decimal",
      "evkelly.prob": "Probabilidad estimada (%)",
      "evkelly.banca": "Banca (€)",
      "evkelly.note": "Kelly fraccionado (1/2 o 1/4) reduce la varianza y es más robusto ante errores en tu estimación de probabilidad. El Kelly puro es matemáticamente óptimo solo si tu probabilidad es perfecta.",
      "evk.probImp": "Prob. implícita",
      "evk.edge": "Edge",
      "evk.evUnit": "EV por euro",

      "odds.title": "Conversor de cuotas",
      "odds.decimal": "Decimal",
      "odds.american": "Americana",
      "odds.fractional": "Fraccional",
      "odds.impProb": "Prob. implícita (%)",
      "odds.note": "Escribe en cualquier campo. Los otros tres se actualizan en tiempo real.",

      "est.title": "Estimador de probabilidad",
      "est.tab.devig": "Cuotas justas (devig)",
      "est.tab.ai": "Prompt para IA",
      "est.devig.intro": "Introduce las cuotas que dan 2 o 3 bookies distintos al mismo mercado. El tool calcula la probabilidad \"justa\" eliminando el margen. Cuanto más cerca del 100%, menor margen tiene el bookie.",
      "est.2way": "2 vías (tenis, moneyline)",
      "est.3way": "3 vías (1X2)",
      "est.oddsA": "Cuota A",
      "est.oddsB": "Cuota B",
      "est.oddsC": "Cuota empate (X)",
      "est.margin": "Margen del bookie:",
      "est.implied": "Implícita",
      "est.fair": "Justa",
      "est.use": "Usar",
      "est.empty": "Introduce al menos las cuotas A y B para calcular.",
      "est.ai.intro": "Genera un prompt estructurado y pégalo en tu IA preferida. Devuelve la probabilidad aquí manualmente.",
      "est.ai.event": "Evento",
      "est.ai.market": "Mercado",
      "est.ai.selection": "Selección",
      "est.ai.date": "Fecha",
      "est.ai.prompt": "Prompt generado",
      "est.ai.copy": "Copiar prompt",
      "est.ai.fill": "Rellenar desde apuesta",
      "est.ai.disclaimer": "Las IAs no son fiables estimando probabilidades exactas de partidos concretos. Úsalo como punto de partida, nunca como verdad. Contrasta siempre con cuotas devig o con tu propio modelo.",
      "toast.copied": "Prompt copiado al portapapeles",
      "toast.copyFail": "No se pudo copiar. Selecciónalo manualmente.",
      "toast.probUsed": "Probabilidad aplicada a la apuesta",
      "toast.noBetFields": "Rellena el formulario de apuesta primero",


      "breakdowns.title": "Análisis por categoría",
      "breakdowns.sport": "Por deporte",
      "breakdowns.odds": "Por rango de cuotas",
      "bk.sport": "Deporte",
      "bk.range": "Rango",
      "bk.bets": "Apuestas",
      "bk.roi": "ROI",
      "bk.yield": "Yield",
      "bk.wr": "Win rate",

      "data.title": "Datos",
      "data.export": "Exportar",
      "data.exportDesc": "Descarga tu historial completo. Úsalo como backup o para analizar en Excel.",
      "data.import": "Importar",
      "data.importDesc": "Carga un CSV o JSON generado antes. Se validan las columnas requeridas antes de añadir.",
      "data.choose": "Seleccionar archivo",
      "data.reset": "Reset total",
      "data.resetDesc": "Borra todas las apuestas y vuelve a la banca inicial. Irreversible.",
      "data.resetBtn": "Reset total",

      "footer.disclaimer": "Tool de tracking y análisis. No es asesoramiento financiero ni de apuestas. Juega con responsabilidad. +18.",
      "footer.made": "Hecho por",
      "footer.help": "Ayuda sobre juego",

      "welcome.title": "Bienvenido",
      "welcome.p1": "Esta herramienta es solo para tracking y análisis de tu banca de apuestas.",
      "welcome.li1": "No es asesoramiento financiero ni de apuestas.",
      "welcome.li2": "Tus datos viven solo en este navegador. Nada se envía a ningún servidor.",
      "welcome.li3": "No damos picks, recomendaciones ni conectamos con bookmakers.",
      "welcome.li4": "Juega con responsabilidad. +18.",
      "welcome.ok": "Entendido",

      "confirm.title": "¿Seguro?",
      "confirm.msg": "Esta acción no se puede deshacer.",
      "confirm.cancel": "Cancelar",
      "confirm.ok": "Confirmar",

      "alert.losingStreak": "Racha de 5 pérdidas seguidas. Considera bajar stakes o parar.",
      "warn.stake5": "Este stake supera el 5% de tu banca.",
      "warn.negEv": "Valor esperado negativo según tu estimación.",
      "toast.saved": "Ajustes guardados",
      "toast.betSaved": "Apuesta guardada",
      "toast.betUpdated": "Apuesta actualizada",
      "toast.betDeleted": "Apuesta eliminada",
      "toast.imported": "Importado correctamente",
      "toast.importError": "Error al importar",
      "toast.reset": "Reset completado",
      "confirm.deleteBet": "Eliminar esta apuesta",
      "confirm.resetAll": "Borrar todas las apuestas y ajustes",
      "oddsRange.low": "Muy baja",
      "oddsRange.mid": "Media baja",
      "oddsRange.high": "Media alta",
      "oddsRange.very": "Alta"
    },

    en: {
      "brand.sub": "Analytic bankroll tracking",
      "nav.dashboard": "Dashboard",
      "nav.bets": "Bets",
      "nav.tools": "Tools",
      "nav.breakdowns": "Breakdowns",
      "nav.data": "Data",

      "hero.eyebrow": "Bankroll control",
      "hero.title.1": "Your bankroll,",
      "hero.title.2": "in honest numbers.",
      "hero.sub": "EV, Kelly, equity curve and drawdown. No tipsters, no recommendations, no bookie connections. Just your data, in your browser.",
      "hero.bancaInicial": "Starting bankroll",
      "hero.moneda": "Currency",
      "hero.guardar": "Save settings",

      "dashboard.title": "Dashboard",
      "dashboard.range.all": "All",

      "kpi.banca": "Current bankroll",
      "kpi.roi.sub": "Profit / total stake",
      "kpi.yield.sub": "Profit / number of bets",
      "kpi.winrate": "Win rate",

      "chart.title": "Equity curve",
      "chart.ath": "ATH",
      "chart.dd": "Max drawdown",
      "chart.empty": "Log your first bet to see the curve.",

      "stat.totalBets": "Total bets",
      "stat.avgStake": "Avg stake",
      "stat.avgOdds": "Avg odds",
      "stat.currentStreak": "Current streak",
      "stat.bestStreak": "Best streak",
      "stat.worstStreak": "Worst streak",
      "stat.maxDD": "Max drawdown",
      "stat.profit": "Total profit",

      "bets.title": "Bet log",
      "bets.new": "New bet",

      "form.date": "Date",
      "form.sport": "Sport",
      "form.event": "Event",
      "form.market": "Market",
      "form.selection": "Selection",
      "form.odds": "Decimal odds",
      "form.stake": "Stake",
      "form.prob": "Estimated probability (%)",
      "form.prob.help": "estimate",
      "form.outcome": "Outcome",
      "form.notes": "Notes",
      "form.cancel": "Cancel",
      "form.save": "Save bet",

      "sport.football": "Football",
      "sport.basketball": "Basketball",
      "sport.tennis": "Tennis",
      "sport.other": "Other",

      "outcome.win": "Win",
      "outcome.loss": "Loss",
      "outcome.void": "Void",
      "outcome.pending": "Pending",

      "filter.sport": "Sport",
      "filter.outcome": "Outcome",
      "filter.from": "From",
      "filter.to": "To",
      "filter.all": "All",
      "filter.clear": "Clear filters",

      "th.date": "Date",
      "th.sport": "Sport",
      "th.event": "Event",
      "th.market": "Market",
      "th.selection": "Selection",
      "th.odds": "Odds",
      "th.stake": "Stake",
      "th.prob": "Prob.",
      "th.ev": "EV",
      "th.outcome": "Outcome",
      "th.profit": "Profit",
      "th.actions": "Actions",
      "table.empty": "No bets logged yet.",

      "widgets.title": "Tools",
      "evkelly.title": "EV and Kelly",
      "evkelly.odds": "Decimal odds",
      "evkelly.prob": "Estimated probability (%)",
      "evkelly.banca": "Bankroll",
      "evkelly.note": "Fractional Kelly (1/2 or 1/4) reduces variance and is more robust against errors in your probability estimate. Full Kelly is mathematically optimal only if your probability is perfect.",
      "evk.probImp": "Implied prob.",
      "evk.edge": "Edge",
      "evk.evUnit": "EV per unit",

      "odds.title": "Odds converter",
      "odds.decimal": "Decimal",
      "odds.american": "American",
      "odds.fractional": "Fractional",
      "odds.impProb": "Implied prob. (%)",
      "odds.note": "Type in any field. The other three update in real time.",

      "est.title": "Probability estimator",
      "est.tab.devig": "Fair odds (devig)",
      "est.tab.ai": "AI prompt",
      "est.devig.intro": "Enter the odds two or three different bookies give on the same market. The tool computes the \"fair\" probability by removing the margin. The closer to 100%, the lower the bookie's margin.",
      "est.2way": "2-way (tennis, moneyline)",
      "est.3way": "3-way (1X2)",
      "est.oddsA": "Odds A",
      "est.oddsB": "Odds B",
      "est.oddsC": "Draw odds (X)",
      "est.margin": "Bookie margin:",
      "est.implied": "Implied",
      "est.fair": "Fair",
      "est.use": "Use",
      "est.empty": "Enter at least odds A and B to compute.",
      "est.ai.intro": "Generate a structured prompt and paste it into your favorite AI. Bring the probability back here manually.",
      "est.ai.event": "Event",
      "est.ai.market": "Market",
      "est.ai.selection": "Selection",
      "est.ai.date": "Date",
      "est.ai.prompt": "Generated prompt",
      "est.ai.copy": "Copy prompt",
      "est.ai.fill": "Fill from bet",
      "est.ai.disclaimer": "LLMs are not reliable at estimating exact probabilities of specific matches. Use them as a starting point, never as truth. Always cross-check with devig odds or your own model.",
      "toast.copied": "Prompt copied to clipboard",
      "toast.copyFail": "Could not copy. Select it manually.",
      "toast.probUsed": "Probability applied to the bet",
      "toast.noBetFields": "Fill the bet form first",


      "breakdowns.title": "Breakdowns",
      "breakdowns.sport": "By sport",
      "breakdowns.odds": "By odds range",
      "bk.sport": "Sport",
      "bk.range": "Range",
      "bk.bets": "Bets",
      "bk.roi": "ROI",
      "bk.yield": "Yield",
      "bk.wr": "Win rate",

      "data.title": "Data",
      "data.export": "Export",
      "data.exportDesc": "Download your full history. Use it as backup or to analyze in Excel.",
      "data.import": "Import",
      "data.importDesc": "Load a CSV or JSON you previously exported. Required columns are validated before appending.",
      "data.choose": "Choose file",
      "data.reset": "Full reset",
      "data.resetDesc": "Wipe all bets and reset to starting bankroll. Irreversible.",
      "data.resetBtn": "Full reset",

      "footer.disclaimer": "Tracking and analytics tool. Not financial or betting advice. Gamble responsibly. 18+.",
      "footer.made": "Built by",
      "footer.help": "Gambling help",

      "welcome.title": "Welcome",
      "welcome.p1": "This tool is only for tracking and analyzing your betting bankroll.",
      "welcome.li1": "It is not financial or betting advice.",
      "welcome.li2": "Your data lives only in this browser. Nothing is sent to a server.",
      "welcome.li3": "We do not provide picks, recommendations or bookmaker connections.",
      "welcome.li4": "Gamble responsibly. 18+.",
      "welcome.ok": "Got it",

      "confirm.title": "Sure?",
      "confirm.msg": "This action cannot be undone.",
      "confirm.cancel": "Cancel",
      "confirm.ok": "Confirm",

      "alert.losingStreak": "5 losses in a row. Consider lowering stakes or stopping.",
      "warn.stake5": "This stake exceeds 5% of your bankroll.",
      "warn.negEv": "Negative expected value based on your estimate.",
      "toast.saved": "Settings saved",
      "toast.betSaved": "Bet saved",
      "toast.betUpdated": "Bet updated",
      "toast.betDeleted": "Bet deleted",
      "toast.imported": "Imported successfully",
      "toast.importError": "Import failed",
      "toast.reset": "Reset complete",
      "confirm.deleteBet": "Delete this bet",
      "confirm.resetAll": "Delete all bets and settings",
      "oddsRange.low": "Very low",
      "oddsRange.mid": "Mid low",
      "oddsRange.high": "Mid high",
      "oddsRange.very": "High"
    }
  };

  let currentLang = localStorage.getItem(LANG_KEY) || "es";

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || (I18N.es[key] || key);
  }

  function applyI18n() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      const translated = t(key);
      if (translated) el.textContent = translated;
    });
    document.querySelectorAll(".lang-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.lang === currentLang);
    });
  }

  /* ========================================================================
     State
     ======================================================================== */
  let state = loadState();
  let currentRange = "all";
  let currentSort = { key: "date", dir: "desc" };
  let editingBetId = null;
  let equityChart = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return migrate(parsed);
    } catch (err) {
      console.warn("State load failed, using defaults", err);
      return structuredClone(DEFAULT_STATE);
    }
  }

  function migrate(s) {
    if (!s.version || s.version < SCHEMA_VERSION) {
      s.version = SCHEMA_VERSION;
    }
    if (!s.settings) s.settings = { ...DEFAULT_STATE.settings };
    if (typeof s.settings.bancaInicial !== "number") s.settings.bancaInicial = 1000;
    if (typeof s.settings.moneda !== "string") s.settings.moneda = "€";
    if (!Array.isArray(s.bets)) s.bets = [];
    s.bets = s.bets.map(normalizeBet).filter(Boolean);
    return s;
  }

  function normalizeBet(b) {
    if (!b || typeof b !== "object") return null;
    return {
      id: b.id || cryptoId(),
      date: b.date || new Date().toISOString().slice(0, 10),
      sport: b.sport || "Otros",
      event: String(b.event || "").slice(0, 120),
      market: String(b.market || "").slice(0, 80),
      selection: String(b.selection || "").slice(0, 80),
      odds: num(b.odds),
      stake: num(b.stake),
      prob: b.prob === null || b.prob === "" || b.prob === undefined ? null : num(b.prob),
      outcome: ["Win", "Loss", "Void", "Pending"].includes(b.outcome) ? b.outcome : "Pending",
      notes: String(b.notes || "").slice(0, 280),
      createdAt: b.createdAt || Date.now()
    };
  }

  function cryptoId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "id_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
  }

  function num(v) { const n = Number(v); return Number.isFinite(n) ? n : 0; }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("State save failed", err);
    }
  }

  /* ========================================================================
     Calculations
     ======================================================================== */

  function profitOf(bet) {
    if (bet.outcome === "Win") return bet.stake * (bet.odds - 1);
    if (bet.outcome === "Loss") return -bet.stake;
    return 0;
  }

  function impliedProb(odds) { return odds > 0 ? 1 / odds : 0; }

  function evPerUnit(odds, probPct) {
    if (!probPct && probPct !== 0) return null;
    const p = probPct / 100;
    return p * odds - 1;
  }

  function kellyFraction(odds, probPct) {
    if (!probPct && probPct !== 0) return null;
    const p = probPct / 100;
    const b = odds - 1;
    if (b <= 0) return 0;
    const k = (p * odds - 1) / b;
    return k;
  }

  function filterByRange(bets, range) {
    if (range === "all" || !range) return bets;
    const now = new Date();
    let from;
    if (range === "ytd") {
      from = new Date(now.getFullYear(), 0, 1);
    } else {
      const days = { "7d": 7, "30d": 30, "90d": 90 }[range] || 0;
      from = new Date(now.getTime() - days * 86400000);
    }
    return bets.filter(b => new Date(b.date) >= from);
  }

  function sortedBets(bets) {
    const sorted = [...bets].sort((a, b) => {
      const da = new Date(a.date).getTime() || 0;
      const db = new Date(b.date).getTime() || 0;
      if (da !== db) return da - db;
      return (a.createdAt || 0) - (b.createdAt || 0);
    });
    return sorted;
  }

  function computeMetrics(bets) {
    const initial = state.settings.bancaInicial || 0;
    const chrono = sortedBets(bets);
    let banca = initial;
    let peak = initial;
    let maxDD = 0;
    let wins = 0, losses = 0, voids = 0, pending = 0;
    let totalStake = 0;
    let totalProfit = 0;
    let oddsSum = 0;
    let resolvedCount = 0;
    const equity = [{ x: null, y: initial, label: "start" }];

    chrono.forEach(b => {
      const p = profitOf(b);
      if (b.outcome !== "Pending" && b.outcome !== "Void") {
        totalStake += b.stake;
        totalProfit += p;
        resolvedCount++;
        oddsSum += b.odds;
        if (b.outcome === "Win") wins++;
        if (b.outcome === "Loss") losses++;
      }
      if (b.outcome === "Void") voids++;
      if (b.outcome === "Pending") pending++;
      banca += p;
      if (banca > peak) peak = banca;
      if (peak > 0) {
        const dd = (banca / peak) - 1;
        if (dd < maxDD) maxDD = dd;
      }
      equity.push({ x: b.date, y: banca, id: b.id });
    });

    const roi = totalStake > 0 ? (totalProfit / totalStake) : 0;
    const yieldRatio = totalStake > 0 ? totalProfit / totalStake : 0;
    const winRate = (wins + losses) > 0 ? wins / (wins + losses) : 0;
    const avgStake = resolvedCount > 0 ? totalStake / resolvedCount : 0;
    const avgOdds = resolvedCount > 0 ? oddsSum / resolvedCount : 0;

    const streaks = computeStreaks(chrono);

    return {
      banca, peak, maxDD,
      wins, losses, voids, pending,
      totalBets: bets.length,
      resolvedCount,
      totalStake, totalProfit,
      roi, yieldRatio, winRate,
      avgStake, avgOdds,
      streaks,
      equity
    };
  }

  function computeStreaks(chrono) {
    let current = 0;
    let best = 0;
    let worst = 0;
    let runningW = 0, runningL = 0;
    chrono.forEach(b => {
      if (b.outcome === "Win") {
        runningW = runningW > 0 ? runningW + 1 : 1;
        runningL = 0;
        if (runningW > best) best = runningW;
        current = runningW;
      } else if (b.outcome === "Loss") {
        runningL = runningL > 0 ? runningL + 1 : 1;
        runningW = 0;
        if (runningL > worst) worst = runningL;
        current = -runningL;
      }
    });
    return { current, best, worst };
  }

  function lastFiveLosses(bets) {
    const resolved = sortedBets(bets).filter(b => b.outcome === "Win" || b.outcome === "Loss");
    if (resolved.length < 5) return false;
    const last5 = resolved.slice(-5);
    return last5.every(b => b.outcome === "Loss");
  }

  /* ========================================================================
     Formatting
     ======================================================================== */
  const nf = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nfInt = new Intl.NumberFormat("en-US");
  const pctFmt = n => (n * 100).toFixed(2) + "%";
  const signedPct = n => (n > 0 ? "+" : "") + (n * 100).toFixed(2) + "%";

  function money(n) {
    const m = state.settings.moneda || "€";
    const abs = Math.abs(n);
    const sign = n < 0 ? "-" : "";
    return `${sign}${m}${nf.format(abs)}`;
  }

  function signedMoney(n) {
    const sign = n > 0 ? "+" : n < 0 ? "-" : "";
    return `${sign}${state.settings.moneda || "€"}${nf.format(Math.abs(n))}`;
  }

  /* ========================================================================
     DOM helpers
     ======================================================================== */
  const $ = sel => document.querySelector(sel);
  const $$ = sel => document.querySelectorAll(sel);

  function setVal(sel, v) { const el = $(sel); if (el) el.value = v; }
  function show(el) { if (el) el.classList.remove("hidden"); }
  function hide(el) { if (el) el.classList.add("hidden"); }

  function toast(msg, type) {
    const el = $("#toast");
    el.textContent = msg;
    el.className = "toast" + (type ? " " + type : "");
    requestAnimationFrame(() => el.classList.remove("hidden"));
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  /* ========================================================================
     Confirm modal
     ======================================================================== */
  function confirmModal(message, onOk) {
    const backdrop = $("#confirmModal");
    $("#confirmMsg").textContent = message;
    show(backdrop);
    const okBtn = $("#confirmOk");
    const cancelBtn = $("#confirmCancel");
    const closeAll = () => {
      hide(backdrop);
      okBtn.removeEventListener("click", onOkClick);
      cancelBtn.removeEventListener("click", onCancel);
      backdrop.removeEventListener("click", onBackdrop);
    };
    const onOkClick = () => { closeAll(); onOk && onOk(); };
    const onCancel = () => closeAll();
    const onBackdrop = (e) => { if (e.target === backdrop) closeAll(); };
    okBtn.addEventListener("click", onOkClick);
    cancelBtn.addEventListener("click", onCancel);
    backdrop.addEventListener("click", onBackdrop);
  }

  /* ========================================================================
     Rendering
     ======================================================================== */

  function render() {
    applyI18n();
    renderSettings();
    const filtered = filterByRange(state.bets, currentRange);
    const metrics = computeMetrics(filtered);
    renderKpis(metrics);
    renderMiniStats(metrics);
    renderChart(metrics);
    renderAlert(filtered);
    renderBetsTable();
    renderBreakdowns(filtered);
    populateSportFilter();
  }

  function renderSettings() {
    setVal("#bancaInicial", state.settings.bancaInicial);
    setVal("#moneda", state.settings.moneda);
  }

  function renderKpis(m) {
    const bancaEl = $("#kpiBanca");
    bancaEl.textContent = money(m.banca);
    bancaEl.classList.toggle("up", m.banca > state.settings.bancaInicial);
    bancaEl.classList.toggle("down", m.banca < state.settings.bancaInicial);

    const bancaDelta = state.settings.bancaInicial > 0
      ? (m.banca - state.settings.bancaInicial) / state.settings.bancaInicial
      : 0;
    const deltaEl = $("#kpiBancaDelta");
    deltaEl.textContent = signedPct(bancaDelta);
    deltaEl.classList.toggle("up", bancaDelta > 0);
    deltaEl.classList.toggle("down", bancaDelta < 0);

    const roiEl = $("#kpiRoi");
    roiEl.textContent = signedPct(m.roi);
    roiEl.classList.toggle("up", m.roi > 0);
    roiEl.classList.toggle("down", m.roi < 0);

    const yieldEl = $("#kpiYield");
    yieldEl.textContent = signedPct(m.yieldRatio);
    yieldEl.classList.toggle("up", m.yieldRatio > 0);
    yieldEl.classList.toggle("down", m.yieldRatio < 0);

    $("#kpiWinrate").textContent = pctFmt(m.winRate);
    $("#kpiWinrateSub").textContent = `${m.wins} / ${m.wins + m.losses}`;
  }

  function renderMiniStats(m) {
    $("#statTotalBets").textContent = nfInt.format(m.totalBets);
    $("#statAvgStake").textContent = money(m.avgStake);
    $("#statAvgOdds").textContent = m.avgOdds ? m.avgOdds.toFixed(2) : "0.00";
    const cs = m.streaks.current;
    $("#statCurrentStreak").textContent = cs === 0 ? "0" : (cs > 0 ? `+${cs}` : `${cs}`);
    $("#statBestStreak").textContent = `+${m.streaks.best}`;
    $("#statWorstStreak").textContent = `-${m.streaks.worst}`;
    $("#statMaxDD").textContent = (m.maxDD * 100).toFixed(2) + "%";
    const prof = $("#statProfit");
    prof.textContent = signedMoney(m.totalProfit);
  }

  function renderChart(m) {
    const canvas = $("#equityChart");
    const empty = $("#chartEmpty");

    const pts = m.equity;
    const hasData = pts.length > 1;

    empty.classList.toggle("hidden", hasData);
    canvas.style.visibility = hasData ? "visible" : "hidden";
    if (!hasData) {
      if (equityChart) { equityChart.destroy(); equityChart = null; }
      return;
    }

    const labels = pts.map((p, i) => i === 0 ? "" : p.x);
    const data = pts.map(p => p.y);

    let peak = -Infinity, peakIdx = 0;
    let ddVal = 0, ddIdx = 0;
    data.forEach((v, i) => {
      if (v > peak) { peak = v; peakIdx = i; }
      if (peak > 0) {
        const dd = v / peak - 1;
        if (dd < ddVal) { ddVal = dd; ddIdx = i; }
      }
    });

    const pointBgColors = data.map((_, i) => {
      if (i === peakIdx && peakIdx > 0) return "#21d07a";
      if (i === ddIdx && ddVal < 0) return "#ff5b5b";
      return "rgba(124, 92, 255, 0)";
    });
    const pointRadii = data.map((_, i) => {
      if (i === peakIdx && peakIdx > 0) return 5;
      if (i === ddIdx && ddVal < 0) return 5;
      return 0;
    });

    if (equityChart) equityChart.destroy();

    const ctx = canvas.getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height || 300);
    gradient.addColorStop(0, "rgba(124, 92, 255, 0.4)");
    gradient.addColorStop(1, "rgba(124, 92, 255, 0)");

    equityChart = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [{
          label: "Banca",
          data,
          borderColor: "#7c5cff",
          backgroundColor: gradient,
          fill: true,
          tension: 0.3,
          borderWidth: 2,
          pointBackgroundColor: pointBgColors,
          pointBorderColor: pointBgColors,
          pointRadius: pointRadii,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#12121b",
            borderColor: "rgba(255,255,255,0.1)",
            borderWidth: 1,
            titleColor: "#f4f4fb",
            bodyColor: "#9a9aac",
            padding: 12,
            titleFont: { family: "Inter", size: 12 },
            bodyFont: { family: "JetBrains Mono", size: 12 },
            callbacks: {
              label: (ctx) => ` ${money(ctx.parsed.y)}`
            }
          }
        },
        scales: {
          x: {
            grid: { color: "rgba(255,255,255,0.04)" },
            ticks: { color: "#6f6f7e", font: { family: "JetBrains Mono", size: 10 }, maxRotation: 0, autoSkipPadding: 20 }
          },
          y: {
            grid: { color: "rgba(255,255,255,0.05)" },
            ticks: {
              color: "#6f6f7e",
              font: { family: "JetBrains Mono", size: 10 },
              callback: (v) => money(v)
            }
          }
        }
      }
    });
  }

  function renderAlert(bets) {
    const banner = $("#alertBanner");
    if (lastFiveLosses(bets)) {
      banner.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i><span>${t("alert.losingStreak")}</span>`;
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  /* ========================================================================
     Bets table
     ======================================================================== */

  function renderBetsTable() {
    const tbody = $("#betsTbody");
    const empty = $("#tableEmpty");
    const sportFilter = $("#filterSport").value;
    const outcomeFilter = $("#filterOutcome").value;
    const fromFilter = $("#filterFrom").value;
    const toFilter = $("#filterTo").value;

    let rows = [...state.bets];
    if (sportFilter) rows = rows.filter(b => b.sport === sportFilter);
    if (outcomeFilter) rows = rows.filter(b => b.outcome === outcomeFilter);
    if (fromFilter) rows = rows.filter(b => b.date >= fromFilter);
    if (toFilter) rows = rows.filter(b => b.date <= toFilter);

    rows.sort((a, b) => {
      const k = currentSort.key;
      let va = a[k], vb = b[k];
      if (k === "profit") { va = profitOf(a); vb = profitOf(b); }
      if (k === "ev") { va = evPerUnit(a.odds, a.prob) ?? -Infinity; vb = evPerUnit(b.odds, b.prob) ?? -Infinity; }
      if (typeof va === "string") { va = va.toLowerCase(); vb = (vb || "").toLowerCase(); }
      if (va == null) va = -Infinity;
      if (vb == null) vb = -Infinity;
      if (va < vb) return currentSort.dir === "asc" ? -1 : 1;
      if (va > vb) return currentSort.dir === "asc" ? 1 : -1;
      return 0;
    });

    tbody.innerHTML = "";
    empty.classList.toggle("hidden", rows.length > 0);

    rows.forEach(b => {
      const tr = document.createElement("tr");
      tr.dataset.id = b.id;
      tr.classList.add("row-" + b.outcome.toLowerCase());
      const ev = evPerUnit(b.odds, b.prob);
      if (ev !== null && ev < 0 && b.outcome !== "Pending") tr.classList.add("row-negev");

      const profit = profitOf(b);
      const profitCls = profit > 0 ? "profit-up" : profit < 0 ? "profit-down" : "profit-neutral";

      const evCellText = ev === null ? "," : (ev >= 0 ? "+" : "") + (ev * 100).toFixed(1) + "%";
      const evCellCls = ev === null ? "profit-neutral" : ev >= 0 ? "profit-up" : "profit-down";

      const probCell = b.prob === null || b.prob === undefined ? "," : b.prob.toFixed(1) + "%";

      tr.innerHTML = `
        <td class="mono">${escapeHtml(b.date)}</td>
        <td>${escapeHtml(b.sport)}</td>
        <td title="${escapeHtml(b.event)}">${escapeHtml(truncate(b.event, 28))}</td>
        <td title="${escapeHtml(b.market)}">${escapeHtml(truncate(b.market, 18))}</td>
        <td title="${escapeHtml(b.selection)}">${escapeHtml(truncate(b.selection, 22))}</td>
        <td class="mono">${b.odds.toFixed(2)}</td>
        <td class="mono">${money(b.stake)}</td>
        <td class="mono">${probCell}</td>
        <td class="mono ${evCellCls}">${evCellText}</td>
        <td><span class="outcome-pill ${b.outcome}">${t("outcome." + b.outcome.toLowerCase())}</span></td>
        <td class="mono ${profitCls}">${signedMoney(profit)}</td>
        <td>
          <div class="row-actions">
            <button type="button" class="icon-btn" data-act="edit" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="icon-btn danger" data-act="delete" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });

    $$('#betsTable thead th[data-sort]').forEach(th => {
      const i = th.querySelector("i");
      if (!i) return;
      if (th.dataset.sort === currentSort.key) {
        i.className = currentSort.dir === "asc" ? "fa-solid fa-arrow-up" : "fa-solid fa-arrow-down";
      } else {
        i.className = "fa-solid fa-sort";
      }
    });
  }

  function truncate(s, max) {
    s = s || "";
    return s.length > max ? s.slice(0, max - 1) + "…" : s;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function populateSportFilter() {
    const sel = $("#filterSport");
    const current = sel.value;
    const sports = Array.from(new Set(state.bets.map(b => b.sport))).filter(Boolean).sort();
    sel.innerHTML = `<option value="">${t("filter.all")}</option>` +
      sports.map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");
    if (sports.includes(current)) sel.value = current;
  }

  /* ========================================================================
     Breakdowns
     ======================================================================== */

  function renderBreakdowns(bets) {
    const sportsBody = $("#breakdownSportBody");
    const oddsBody = $("#breakdownOddsBody");

    const bySport = groupBy(bets, "sport");
    sportsBody.innerHTML = Object.entries(bySport)
      .map(([sport, arr]) => rowStatsHtml(sport, arr))
      .join("") || `<tr><td colspan="5" style="text-align:center;color:var(--text-dim);padding:20px;">,</td></tr>`;

    const ranges = [
      { label: "1.01 → 1.50", min: 1.01, max: 1.5 },
      { label: "1.50 → 2.00", min: 1.5, max: 2.0 },
      { label: "2.00 → 3.00", min: 2.0, max: 3.0 },
      { label: "3.00+", min: 3.0, max: Infinity }
    ];
    oddsBody.innerHTML = ranges.map(r => {
      const arr = bets.filter(b => b.odds >= r.min && b.odds < r.max);
      return rowStatsHtml(r.label, arr);
    }).join("");
  }

  function groupBy(arr, key) {
    return arr.reduce((acc, x) => {
      const k = x[key] || "?";
      (acc[k] = acc[k] || []).push(x);
      return acc;
    }, {});
  }

  function rowStatsHtml(label, arr) {
    if (!arr.length) {
      return `<tr><td>${escapeHtml(label)}</td><td class="mono">0</td><td class="mono profit-neutral">,</td><td class="mono profit-neutral">,</td><td class="mono profit-neutral">,</td></tr>`;
    }
    const resolved = arr.filter(b => b.outcome === "Win" || b.outcome === "Loss");
    const stake = resolved.reduce((s, b) => s + b.stake, 0);
    const profit = resolved.reduce((s, b) => s + profitOf(b), 0);
    const roi = stake > 0 ? profit / stake : 0;
    const yld = resolved.length > 0 ? profit / resolved.length : 0;
    const wr = resolved.length > 0 ? resolved.filter(b => b.outcome === "Win").length / resolved.length : 0;
    const cls = v => v > 0 ? "profit-up" : v < 0 ? "profit-down" : "profit-neutral";
    return `
      <tr>
        <td>${escapeHtml(label)}</td>
        <td class="mono">${arr.length}</td>
        <td class="mono ${cls(roi)}">${signedPct(roi)}</td>
        <td class="mono ${cls(yld)}" title="Profit / número apuestas">${signedMoney(yld)}</td>
        <td class="mono">${(wr * 100).toFixed(1)}%</td>
      </tr>
    `;
  }

  /* ========================================================================
     Form handling
     ======================================================================== */

  function openBetForm(bet) {
    const form = $("#betForm");
    show(form);
    editingBetId = bet ? bet.id : null;
    if (bet) {
      setVal("#betDate", bet.date);
      setVal("#betSport", bet.sport);
      setVal("#betEvent", bet.event);
      setVal("#betMarket", bet.market);
      setVal("#betSelection", bet.selection);
      setVal("#betOdds", bet.odds);
      setVal("#betStake", bet.stake);
      setVal("#betProb", bet.prob ?? "");
      setVal("#betOutcome", bet.outcome);
      setVal("#betNotes", bet.notes || "");
    } else {
      $("#betForm").reset();
      setVal("#betDate", new Date().toISOString().slice(0, 10));
      setVal("#betOutcome", "Pending");
    }
    updateFormWarnings();
    $("#betForm").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function closeBetForm() {
    editingBetId = null;
    $("#betForm").reset();
    hide($("#betForm"));
    $("#formWarnings").innerHTML = "";
  }

  function updateFormWarnings() {
    const warnings = [];
    const stake = num($("#betStake").value);
    const odds = num($("#betOdds").value);
    const prob = $("#betProb").value === "" ? null : num($("#betProb").value);
    const banca = currentBankroll();

    if (stake > 0 && banca > 0 && stake / banca > 0.05) {
      warnings.push({ level: "warn", icon: "triangle-exclamation", msg: t("warn.stake5") });
    }
    if (prob !== null && odds > 1) {
      const ev = evPerUnit(odds, prob);
      if (ev !== null && ev < 0) {
        warnings.push({ level: "danger", icon: "circle-xmark", msg: t("warn.negEv") });
      }
    }

    const box = $("#formWarnings");
    box.innerHTML = warnings.map(w =>
      `<div class="form-warning ${w.level}"><i class="fa-solid fa-${w.icon}"></i>${w.msg}</div>`
    ).join("");
  }

  function currentBankroll() {
    const m = computeMetrics(state.bets);
    return m.banca;
  }

  function handleBetSubmit(ev) {
    ev.preventDefault();
    const data = {
      id: editingBetId || cryptoId(),
      date: $("#betDate").value,
      sport: $("#betSport").value,
      event: $("#betEvent").value.trim(),
      market: $("#betMarket").value.trim(),
      selection: $("#betSelection").value.trim(),
      odds: num($("#betOdds").value),
      stake: num($("#betStake").value),
      prob: $("#betProb").value === "" ? null : num($("#betProb").value),
      outcome: $("#betOutcome").value,
      notes: $("#betNotes").value.trim(),
      createdAt: Date.now()
    };
    if (!data.date || data.odds < 1.01 || data.stake <= 0) {
      toast(currentLang === "es" ? "Revisa los campos" : "Check the fields", "error");
      return;
    }
    if (editingBetId) {
      const idx = state.bets.findIndex(b => b.id === editingBetId);
      if (idx >= 0) {
        data.createdAt = state.bets[idx].createdAt;
        state.bets[idx] = normalizeBet(data);
      }
      toast(t("toast.betUpdated"), "success");
    } else {
      state.bets.push(normalizeBet(data));
      toast(t("toast.betSaved"), "success");
    }
    saveState();
    closeBetForm();
    render();
  }

  function deleteBet(id) {
    confirmModal(t("confirm.deleteBet"), () => {
      state.bets = state.bets.filter(b => b.id !== id);
      saveState();
      toast(t("toast.betDeleted"), "success");
      render();
    });
  }

  /* ========================================================================
     EV + Kelly widget
     ======================================================================== */

  function renderEvKelly() {
    const odds = num($("#evOdds").value);
    const prob = $("#evProb").value === "" ? null : num($("#evProb").value);
    const banca = num($("#evBanca").value);

    const fmtPct = (v) => v === null || !Number.isFinite(v) ? "," : signedPct(v);
    const fmtPctAbs = (v) => v === null || !Number.isFinite(v) ? "," : (v * 100).toFixed(2) + "%";
    const fmtAmt = (v) => v === null || !Number.isFinite(v) ? "," : signedMoney(v);

    if (odds < 1.01) {
      $("#evkProbImp").textContent = ",";
      $("#evkEdge").textContent = ",";
      $("#evkEvUnit").textContent = ",";
      $("#evkKelly").textContent = ",";
      $("#evkKellyHalf").textContent = ",";
      $("#evkKellyQuarter").textContent = ",";
      return;
    }

    const ip = impliedProb(odds);
    $("#evkProbImp").textContent = (ip * 100).toFixed(2) + "%";

    if (prob === null) {
      $("#evkEdge").textContent = ",";
      $("#evkEvUnit").textContent = ",";
      $("#evkKelly").textContent = ",";
      $("#evkKellyHalf").textContent = ",";
      $("#evkKellyQuarter").textContent = ",";
      return;
    }

    const p = prob / 100;
    const edge = p - ip;
    const ev = evPerUnit(odds, prob);
    const k = kellyFraction(odds, prob);
    const kClamped = Math.max(0, k);

    $("#evkEdge").textContent = fmtPct(edge);
    $("#evkEvUnit").textContent = ev === null ? "," : (ev >= 0 ? "+" : "") + ev.toFixed(4);

    const kTxt = k === null ? "," : (k * 100).toFixed(2) + "%";
    const kHalfTxt = k === null ? "," : (kClamped * 50).toFixed(2) + "%";
    const kQuarterTxt = k === null ? "," : (kClamped * 25).toFixed(2) + "%";
    const b = banca > 0 ? banca : 0;
    $("#evkKelly").textContent = k < 0
      ? `${kTxt} (no bet)`
      : (b > 0 ? `${kTxt} · ${money(kClamped * b)}` : kTxt);
    $("#evkKellyHalf").textContent = k < 0
      ? "0.00% (no bet)"
      : (b > 0 ? `${kHalfTxt} · ${money(kClamped * 0.5 * b)}` : kHalfTxt);
    $("#evkKellyQuarter").textContent = k < 0
      ? "0.00% (no bet)"
      : (b > 0 ? `${kQuarterTxt} · ${money(kClamped * 0.25 * b)}` : kQuarterTxt);
  }

  /* ========================================================================
     Odds converter
     ======================================================================== */

  function decimalToAmerican(dec) {
    if (dec <= 1) return 0;
    return dec >= 2 ? Math.round((dec - 1) * 100) : Math.round(-100 / (dec - 1));
  }
  function americanToDecimal(am) {
    if (am === 0) return 0;
    return am > 0 ? 1 + am / 100 : 1 + 100 / Math.abs(am);
  }
  function decimalToFractional(dec) {
    if (dec <= 1) return "0/1";
    let num = dec - 1;
    const precision = 1000;
    let n = Math.round(num * precision);
    let d = precision;
    const g = gcd(n, d);
    return `${n / g}/${d / g}`;
  }
  function fractionalToDecimal(str) {
    if (!str || !str.includes("/")) return 0;
    const [a, b] = str.split("/").map(Number);
    if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return 0;
    return 1 + a / b;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; }

  function updateOddsFromDec(dec) {
    if (!dec || dec <= 1) {
      $("#oddAm").value = "";
      $("#oddFrac").value = "";
      $("#oddProb").value = "";
      return;
    }
    $("#oddAm").value = decimalToAmerican(dec);
    $("#oddFrac").value = decimalToFractional(dec);
    $("#oddProb").value = (100 / dec).toFixed(2);
  }

  function setupOddsConverter() {
    const dec = $("#oddDec");
    const am = $("#oddAm");
    const frac = $("#oddFrac");
    const prob = $("#oddProb");

    dec.addEventListener("input", () => { const d = num(dec.value); updateOddsFromDec(d); });
    am.addEventListener("input", () => {
      const a = num(am.value);
      if (!a) return;
      const d = americanToDecimal(a);
      dec.value = d ? d.toFixed(2) : "";
      if (d) { frac.value = decimalToFractional(d); prob.value = (100 / d).toFixed(2); }
    });
    frac.addEventListener("input", () => {
      const d = fractionalToDecimal(frac.value);
      if (d <= 1) return;
      dec.value = d.toFixed(2);
      am.value = decimalToAmerican(d);
      prob.value = (100 / d).toFixed(2);
    });
    prob.addEventListener("input", () => {
      const p = num(prob.value);
      if (p <= 0 || p >= 100) return;
      const d = 100 / p;
      dec.value = d.toFixed(2);
      am.value = decimalToAmerican(d);
      frac.value = decimalToFractional(d);
    });
  }

  /* ========================================================================
     Probability estimator: devig + AI prompt
     ======================================================================== */

  function setupEstimator() {
    const tabBtns = $$('#estimatorWidget .tab-btn');
    const panels = $$('#estimatorWidget .tab-panel');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
        panels.forEach(p => { p.classList.remove('active'); p.hidden = true; });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const target = $(`#estimatorWidget .tab-panel[data-panel="${btn.dataset.tab}"]`);
        if (target) { target.classList.add('active'); target.hidden = false; }
        if (btn.dataset.tab === 'ai') renderAiPrompt();
      });
    });

    const modeRadios = $$('input[name="devigMode"]');
    modeRadios.forEach(r => r.addEventListener('change', () => {
      const mode = document.querySelector('input[name="devigMode"]:checked').value;
      $("#devigFieldC").style.display = mode === "3" ? "" : "none";
      renderDevig();
    }));
    $("#devigFieldC").style.display = "none";

    ["#devigA", "#devigB", "#devigC"].forEach(sel => {
      $(sel).addEventListener("input", renderDevig);
    });

    ["#aiEvent", "#aiMarket", "#aiSelection", "#aiDate"].forEach(sel => {
      $(sel).addEventListener("input", renderAiPrompt);
    });

    $("#aiCopyBtn").addEventListener("click", copyAiPrompt);
    $("#aiFillFromForm").addEventListener("click", fillAiFromBetForm);

    $("#openEstimator").addEventListener("click", () => {
      const w = $("#estimatorWidget");
      w.scrollIntoView({ behavior: "smooth", block: "start" });
      w.style.boxShadow = "0 0 0 2px var(--violet)";
      setTimeout(() => { w.style.boxShadow = ""; }, 1400);
    });

    renderDevig();
    renderAiPrompt();
  }

  function renderDevig() {
    const mode = document.querySelector('input[name="devigMode"]:checked').value;
    const a = num($("#devigA").value);
    const b = num($("#devigB").value);
    const c = mode === "3" ? num($("#devigC").value) : null;
    const box = $("#devigOutputs");

    const validAB = a >= 1.01 && b >= 1.01;
    const valid3 = mode !== "3" || (c !== null && c >= 1.01);

    if (!validAB || !valid3) {
      box.innerHTML = `<div class="devig-empty">${t("est.empty")}</div>`;
      return;
    }

    const inv = [1 / a, 1 / b];
    if (mode === "3") inv.push(1 / c);
    const total = inv.reduce((s, x) => s + x, 0);
    const margin = total - 1;

    const labels = mode === "3" ? ["A", "X", "B"] : ["A", "B"];
    const oddsArr = mode === "3" ? [a, c, b] : [a, b];
    const probOrder = mode === "3" ? [inv[0], inv[2], inv[1]] : inv;

    const rows = labels.map((lbl, i) => {
      const raw = probOrder[i] * 100;
      const fair = (probOrder[i] / total) * 100;
      return `
        <div class="devig-row">
          <span class="devig-row-label">${lbl} <span class="mono" style="color:var(--text-dim)">@${oddsArr[i].toFixed(2)}</span></span>
          <span class="devig-probs">
            <span class="devig-raw mono">${raw.toFixed(2)}%</span>
            <span class="devig-fair mono">${fair.toFixed(2)}%</span>
          </span>
          <button type="button" class="devig-use-btn" data-prob="${fair.toFixed(2)}">${t("est.use")}</button>
        </div>
      `;
    }).join("");

    const marginCls = margin < 0.03 ? "profit-up" : margin > 0.07 ? "profit-down" : "";
    box.innerHTML = `
      <div class="devig-margin">${t("est.margin")} <strong class="${marginCls}">${(margin * 100).toFixed(2)}%</strong></div>
      ${rows}
    `;

    box.querySelectorAll(".devig-use-btn").forEach(btn => {
      btn.addEventListener("click", () => useProb(btn.dataset.prob));
    });
  }

  function useProb(value) {
    if ($("#betForm").classList.contains("hidden")) openBetForm(null);
    const input = $("#betProb");
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    updateFormWarnings();
    toast(t("toast.probUsed"), "success");
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    input.focus();
  }

  function renderAiPrompt() {
    const event = $("#aiEvent").value.trim();
    const market = $("#aiMarket").value.trim();
    const selection = $("#aiSelection").value.trim();
    const date = $("#aiDate").value;
    const isEs = currentLang === "es";

    const esPrompt = `Actúa como analista deportivo profesional. Estima la probabilidad (de 0 a 100) de que ocurra este resultado:

- Evento: ${event || "[sin rellenar]"}
- Mercado: ${market || "[sin rellenar]"}
- Selección: ${selection || "[sin rellenar]"}
- Fecha: ${date || "[sin rellenar]"}

Ten en cuenta: forma reciente de ambos contendientes, head-to-head, lesiones y bajas relevantes, motivación (qué se juegan), localía, descansos y carga de partidos, y cualquier contexto relevante que conozcas.

Responde en este formato exacto, sin añadir nada más:
PROBABILIDAD: [número 0-100]
JUSTIFICACION: [1-2 frases]`;

    const enPrompt = `Act as a professional sports analyst. Estimate the probability (0 to 100) that this outcome occurs:

- Event: ${event || "[empty]"}
- Market: ${market || "[empty]"}
- Selection: ${selection || "[empty]"}
- Date: ${date || "[empty]"}

Consider: recent form of both contenders, head-to-head, injuries and relevant absences, motivation (what's at stake), home advantage, rest and fixture congestion, and any relevant context you know.

Reply in this exact format, nothing else:
PROBABILITY: [0-100 number]
JUSTIFICATION: [1-2 sentences]`;

    $("#aiPrompt").value = isEs ? esPrompt : enPrompt;
  }

  async function copyAiPrompt() {
    const text = $("#aiPrompt").value;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = $("#aiPrompt");
        ta.removeAttribute("readonly");
        ta.select();
        document.execCommand("copy");
        ta.setAttribute("readonly", "");
        window.getSelection().removeAllRanges();
      }
      toast(t("toast.copied"), "success");
    } catch (err) {
      toast(t("toast.copyFail"), "error");
    }
  }

  function fillAiFromBetForm() {
    const event = $("#betEvent").value.trim();
    const market = $("#betMarket").value.trim();
    const selection = $("#betSelection").value.trim();
    const date = $("#betDate").value;
    if (!event && !market && !selection && !date) {
      toast(t("toast.noBetFields"), "error");
      return;
    }
    $("#aiEvent").value = event;
    $("#aiMarket").value = market;
    $("#aiSelection").value = selection;
    $("#aiDate").value = date;
    renderAiPrompt();
  }

  /* ========================================================================
     Import / Export
     ======================================================================== */

  const CSV_HEADERS = ["id","date","sport","event","market","selection","odds","stake","prob","outcome","notes","createdAt"];

  function exportCsv() {
    const rows = [CSV_HEADERS.join(",")];
    state.bets.forEach(b => {
      const row = CSV_HEADERS.map(h => {
        let v = b[h];
        if (v === null || v === undefined) v = "";
        v = String(v).replace(/"/g, '""');
        if (/[,"\n]/.test(v)) v = `"${v}"`;
        return v;
      });
      rows.push(row.join(","));
    });
    downloadFile(rows.join("\n"), "bankroll_bets.csv", "text/csv");
  }

  function exportJson() {
    downloadFile(JSON.stringify(state, null, 2), "bankroll_bets.json", "application/json");
  }

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 200);
  }

  function handleImport(file) {
    const reader = new FileReader();
    const status = $("#importStatus");
    reader.onload = () => {
      try {
        let imported = [];
        if (file.name.toLowerCase().endsWith(".json")) {
          const parsed = JSON.parse(reader.result);
          const bets = Array.isArray(parsed) ? parsed : (parsed.bets || []);
          imported = bets.map(normalizeBet).filter(Boolean);
          if (parsed.settings && typeof parsed.settings === "object") {
            if (typeof parsed.settings.bancaInicial === "number") state.settings.bancaInicial = parsed.settings.bancaInicial;
            if (typeof parsed.settings.moneda === "string") state.settings.moneda = parsed.settings.moneda;
          }
        } else {
          imported = parseCsv(reader.result);
        }
        if (!imported.length) throw new Error("No valid rows");

        const existingIds = new Set(state.bets.map(b => b.id));
        let added = 0;
        imported.forEach(b => {
          if (!existingIds.has(b.id)) { state.bets.push(b); added++; }
        });
        saveState();
        render();
        status.textContent = `+${added}`;
        toast(t("toast.imported"), "success");
      } catch (err) {
        console.error(err);
        status.textContent = "";
        toast(t("toast.importError"), "error");
      }
    };
    reader.readAsText(file);
  }

  function parseCsv(text) {
    const lines = text.split(/\r?\n/).filter(l => l.trim());
    if (lines.length < 2) return [];
    const headers = splitCsvLine(lines[0]).map(h => h.trim());
    const required = ["date", "sport", "event", "odds", "stake", "outcome"];
    for (const r of required) {
      if (!headers.includes(r)) throw new Error(`Missing column: ${r}`);
    }
    const bets = [];
    for (let i = 1; i < lines.length; i++) {
      const cells = splitCsvLine(lines[i]);
      const obj = {};
      headers.forEach((h, idx) => { obj[h] = cells[idx]; });
      if (obj.odds) obj.odds = Number(obj.odds);
      if (obj.stake) obj.stake = Number(obj.stake);
      if (obj.prob === "" || obj.prob === undefined) obj.prob = null;
      else obj.prob = Number(obj.prob);
      if (obj.createdAt) obj.createdAt = Number(obj.createdAt);
      const n = normalizeBet(obj);
      if (n) bets.push(n);
    }
    return bets;
  }

  function splitCsvLine(line) {
    const out = [];
    let cur = "";
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (inQ) {
        if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
        else if (c === '"') { inQ = false; }
        else { cur += c; }
      } else {
        if (c === ",") { out.push(cur); cur = ""; }
        else if (c === '"') { inQ = true; }
        else { cur += c; }
      }
    }
    out.push(cur);
    return out;
  }

  /* ========================================================================
     Events and wiring
     ======================================================================== */

  function bindEvents() {

    $$(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        currentLang = btn.dataset.lang;
        localStorage.setItem(LANG_KEY, currentLang);
        render();
        renderEvKelly();
        renderDevig();
        renderAiPrompt();
      });
    });

    $$(".range-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        $$(".range-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentRange = btn.dataset.range;
        render();
      });
    });

    $("#saveSettings").addEventListener("click", () => {
      const bi = num($("#bancaInicial").value);
      const mo = $("#moneda").value;
      state.settings.bancaInicial = Math.max(0, bi);
      state.settings.moneda = mo;
      saveState();
      toast(t("toast.saved"), "success");
      render();
    });

    $("#toggleBetForm").addEventListener("click", () => {
      if ($("#betForm").classList.contains("hidden")) openBetForm(null);
      else closeBetForm();
    });
    $("#cancelBet").addEventListener("click", closeBetForm);
    $("#betForm").addEventListener("submit", handleBetSubmit);

    ["#betOdds", "#betStake", "#betProb"].forEach(sel => {
      $(sel).addEventListener("input", updateFormWarnings);
    });

    $("#betsTbody").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-act]");
      if (!btn) return;
      const tr = btn.closest("tr");
      const id = tr.dataset.id;
      const bet = state.bets.find(b => b.id === id);
      if (!bet) return;
      if (btn.dataset.act === "edit") openBetForm(bet);
      if (btn.dataset.act === "delete") deleteBet(id);
    });

    $$('#betsTable thead th[data-sort]').forEach(th => {
      th.addEventListener("click", () => {
        const k = th.dataset.sort;
        if (currentSort.key === k) {
          currentSort.dir = currentSort.dir === "asc" ? "desc" : "asc";
        } else {
          currentSort.key = k;
          currentSort.dir = "desc";
        }
        renderBetsTable();
      });
    });

    ["#filterSport", "#filterOutcome", "#filterFrom", "#filterTo"].forEach(sel => {
      $(sel).addEventListener("change", renderBetsTable);
    });
    $("#clearFilters").addEventListener("click", () => {
      $("#filterSport").value = "";
      $("#filterOutcome").value = "";
      $("#filterFrom").value = "";
      $("#filterTo").value = "";
      renderBetsTable();
    });

    ["#evOdds", "#evProb", "#evBanca"].forEach(sel => {
      $(sel).addEventListener("input", renderEvKelly);
    });

    $("#exportCsv").addEventListener("click", exportCsv);
    $("#exportJson").addEventListener("click", exportJson);
    $("#importFile").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      handleImport(file);
      e.target.value = "";
    });

    $("#resetAll").addEventListener("click", () => {
      confirmModal(t("confirm.resetAll"), () => {
        confirmModal(t("confirm.resetAll"), () => {
          state = structuredClone(DEFAULT_STATE);
          saveState();
          toast(t("toast.reset"), "success");
          render();
        });
      });
    });

    $("#welcomeOk").addEventListener("click", () => {
      localStorage.setItem(WELCOME_KEY, "true");
      hide($("#welcomeModal"));
    });

    $("#welcomeModal").addEventListener("click", (e) => {
      if (e.target === $("#welcomeModal")) {
        localStorage.setItem(WELCOME_KEY, "true");
        hide($("#welcomeModal"));
      }
    });
  }

  /* ========================================================================
     Init
     ======================================================================== */

  function init() {
    if (!localStorage.getItem(WELCOME_KEY)) show($("#welcomeModal"));

    const today = new Date().toISOString().slice(0, 10);
    if ($("#betDate")) $("#betDate").value = today;

    setupOddsConverter();
    setupEstimator();
    bindEvents();
    $("#evBanca").value = state.settings.bancaInicial;
    render();
    renderEvKelly();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
