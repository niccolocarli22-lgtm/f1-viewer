// Giro Secco - widget per Scriptable (iPhone). Pubblicato insieme al sito: per cambiarlo basta ripubblicare.
// Parametro del widget: "conto" | "pilota SAI" | "gara" | "classifica".
// La logica pura (senza API di Scriptable) sta nel blocco GS_LOGICA e si prova con node.

// ===== LOGICA PURA =====
const GS_LOGICA = (() => {
  const GIORNI = ["DOM", "LUN", "MAR", "MER", "GIO", "VEN", "SAB"];
  const MESI = ["GEN", "FEB", "MAR", "APR", "MAG", "GIU", "LUG", "AGO", "SET", "OTT", "NOV", "DIC"];
  // Colori squadra nostri (non arrivano dai dati del sito); squadra sconosciuta -> null.
  const COLORI = {
    mercedes: "#27f4d2", ferrari: "#e8002d", red_bull: "#3671c6", mclaren: "#ff8000",
    aston_martin: "#229971", alpine: "#ff87bc", williams: "#64c4ff", rb: "#6692ff",
    racing_bulls: "#6692ff", haas: "#b6babd", sauber: "#52e252", audi: "#d9d9d9", cadillac: "#9aa0a6",
  };
  const coloreSquadra = (id) => COLORI[id] || null;

  // Durata presunta di una sessione (ms): per capire se e' "in corso".
  const durata = (k) => (k === "R" ? 2 : 1) * 3600e3;

  // Prossima sessione non ancora finita, su tutto il calendario. {gara, sessione, inizio, inCorso}
  function prossimaSessione(calendario, ora) {
    let best = null;
    for (const g of calendario || []) {
      for (const s of g.sessions || []) {
        const t = Date.parse(s.date);
        if (isNaN(t) || t + durata(s.key) <= ora) continue;
        if (!best || t < best.inizio) best = { gara: g, sessione: s, inizio: t, inCorso: t <= ora };
      }
    }
    return best;
  }

  // Tempo mancante: {valore, unita:"G"|"H"|"M"} oppure null se in corso.
  function mancante(inizio, ora) {
    const d = inizio - ora;
    if (d <= 0) return null;
    if (d >= 864e5) return { valore: Math.floor(d / 864e5), unita: "G" };
    if (d >= 36e5) return { valore: Math.floor(d / 36e5), unita: "H" };
    return { valore: Math.max(1, Math.floor(d / 6e4)), unita: "M" };
  }

  // Ultima gara disputata (l'ultima con risultati) + nome del luogo dal calendario.
  function ultimaGara(camp) {
    const rs = ((camp && camp.races) || []).filter((r) => r.results && r.results.length);
    if (!rs.length) return null;
    const r = rs.reduce((a, b) => (b.round > a.round ? b : a));
    const cal = (camp.calendar || []).find((c) => c.round === r.round);
    return { round: r.round, nome: r.name, luogo: (cal && cal.locality) || r.name, data: r.date, results: r.results };
  }

  function primiTre(gara) {
    if (!gara) return [];
    return gara.results.filter((x) => typeof x.pos === "number").sort((a, b) => a.pos - b.pos).slice(0, 3)
      .map((x) => ({ pos: x.pos, code: x.code, teamId: x.teamId, colore: coloreSquadra(x.teamId) }));
  }

  // Riga del pilota nel mondiale (per sigla), o null.
  function rigaPilota(camp, sigla) {
    const s = String(sigla || "").trim().toUpperCase();
    const d = ((camp && camp.drivers) || []).find((x) => x.code === s);
    if (!d) return null;
    const cognome = d.name.split(" ").slice(1).join(" ") || d.name;
    return { code: d.code, cognome, numero: d.number, pos: d.pos, punti: d.points, vittorie: d.wins,
             teamId: d.teamId, colore: coloreSquadra(d.teamId) };
  }

  const primiN = (camp, n) => ((camp && camp.drivers) || []).slice().sort((a, b) => a.pos - b.pos).slice(0, n);

  // Tipo di widget dal parametro.
  function leggiParametro(p) {
    const t = String(p || "").trim().split(/\s+/);
    const k = (t[0] || "conto").toLowerCase();
    if (k === "pilota") return { tipo: "pilota", sigla: (t[1] || "").toUpperCase() };
    if (["conto", "gara", "classifica"].includes(k)) return { tipo: k };
    return { tipo: "conto" };
  }

  // Che cosa mostra un widget. Il parametro scritto sul telefono vince; se e' VUOTO decide il sito (file
  // giro-secco-widget.json, che si cambia ripubblicando) in base alla DIMENSIONE del widget. «pilota» senza sigla
  // usa il pilota scritto nel file del sito.
  const DI_SERIE = { small: "conto", medium: "gara", large: "classifica", extraLarge: "classifica" };
  function scegli(p, famiglia, imp) {
    const vuoto = !String(p || "").trim();
    const perDimensione = (imp && imp.senzaParametro) || {};
    const r = leggiParametro(vuoto ? (perDimensione[famiglia] || DI_SERIE[famiglia] || "conto") : p);
    if (r.tipo === "pilota" && !r.sigla) r.sigla = String((imp && imp.pilota) || "").toUpperCase();
    return r;
  }

  // Weekend di gara: da 3 giorni prima a 2 giorni dopo la data della gara.
  function weekendDiGara(calendario, ora) {
    return (calendario || []).some((g) => {
      const t = Date.parse(g.date);
      return !isNaN(t) && ora >= t - 3 * 864e5 && ora <= t + 2 * 864e5;
    });
  }
  const minutiAggiornamento = (cal, ora) => (weekendDiGara(cal, ora) ? 15 : 60);

  function oraGiorno(ms) {
    const d = new Date(ms);
    const p = (n) => String(n).padStart(2, "0");
    return p(d.getHours()) + ":" + p(d.getMinutes()) + " " + GIORNI[d.getDay()];
  }
  function dataBreve(iso) {
    const d = new Date(String(iso).slice(0, 10) + "T12:00:00");
    return isNaN(d) ? "" : String(d.getDate()).padStart(2, "0") + " " + MESI[d.getMonth()];
  }
  return { prossimaSessione, mancante, ultimaGara, primiTre, rigaPilota, primiN, leggiParametro, scegli,
           weekendDiGara, minutiAggiornamento, oraGiorno, dataBreve, coloreSquadra };
})();

// ===== DISEGNO (solo dentro Scriptable) =====
async function GS_DISEGNO() {
  const SITI = ["https://niccolocarli22-lgtm.github.io/f1-viewer", "https://f1-diretta.tail12e02d.ts.net"];
  const SITO_APERTURA = SITI[0] + "/";
  const L = GS_LOGICA;
  const fm = FileManager.local();
  const cartella = fm.joinPath(fm.documentsDirectory(), "giro-secco-cache");
  if (!fm.fileExists(cartella)) fm.createDirectory(cartella);

  // JSON dal primo sito che risponde; altrimenti l'ultima copia salvata (segnalato con "vecchio").
  async function json(percorso) {
    const copia = fm.joinPath(cartella, percorso.replace(/[^a-z0-9]/gi, "_") + ".json");
    for (const s of SITI) {
      try {
        const r = new Request(s + percorso);
        r.timeoutInterval = 15;
        const dati = await r.loadJSON();
        if (dati && typeof dati === "object") { fm.writeString(copia, JSON.stringify(dati)); return { dati, vecchio: false }; }
      } catch (e) { /* provo il sito di scorta */ }
    }
    if (fm.fileExists(copia)) return { dati: JSON.parse(fm.readString(copia)), vecchio: true };
    return null;
  }

  // impostazioni decise dal sito: che cosa mostra ogni dimensione quando il parametro e' vuoto, e quale pilota
  let impostazioni = null;
  try { const i = await json("/giro-secco-widget.json"); if (i) impostazioni = i.dati; } catch (e) { /* valgono quelle di serie */ }
  const param = L.scegli(args.widgetParameter, config.widgetFamily, impostazioni);
  const ora = Date.now();
  const w = new ListWidget();
  w.url = SITO_APERTURA;
  w.setPadding(14, 14, 14, 14);
  const scuro = Device.isUsingDarkAppearance();
  const C = scuro
    ? { fondo: "#0b0b0b", testo: "#f2efe9", sec: "#8f8b84" }
    : { fondo: "#efeae0", testo: "#111111", sec: "#5e584d" };
  const ACCENTO = "#e1251b";
  w.backgroundColor = new Color(C.fondo);

  const titolo = (st, t, size, col) => { const x = st.addText(String(t).toUpperCase()); x.font = new Font("DINCondensed-Bold", size); x.textColor = new Color(col || C.testo); x.minimumScaleFactor = 0.5; x.lineLimit = 1; return x; };
  const mono = (st, t, size, col) => { const x = st.addText(String(t).toUpperCase()); x.font = new Font("Menlo", size || 10); x.textColor = new Color(col || C.sec); x.lineLimit = 1; x.minimumScaleFactor = 0.6; return x; };

  let calendario = null, camp = null, vecchio = false;
  const anno = new Date().getFullYear();
  try {
    const s = await json("/data/schedule-" + anno + ".json");
    if (s) { calendario = s.dati; vecchio = vecchio || s.vecchio; }
    if (param.tipo !== "conto") {
      const c = await json("/data/championship-" + anno + ".json");
      if (c) { camp = c.dati; vecchio = vecchio || c.vecchio; }
    }
  } catch (e) { /* gestito sotto */ }

  function manca(msg) {
    mono(w, "GIRO SECCO", 10, ACCENTO);
    w.addSpacer();
    titolo(w, msg, 20);
    w.addSpacer();
  }

  if (param.tipo === "conto") {
    const p = calendario && L.prossimaSessione(calendario, ora);
    if (!p) manca(calendario ? "Stagione finita" : "Dati non disponibili");
    else {
      const m = L.mancante(p.inizio, ora);
      mono(w, p.sessione.key + (p.inCorso ? "" : " TRA"), 12, ACCENTO);
      mono(w, p.gara.location, 9);
      w.addSpacer();
      if (m) { titolo(w, m.valore, 78); mono(w, m.unita === "G" ? "GIORNI" : m.unita === "H" ? "ORE" : "MINUTI", 11); }
      else titolo(w, "IN CORSO", 40, ACCENTO);
      w.addSpacer();
      mono(w, L.oraGiorno(p.inizio), 12, C.testo);
    }
  } else if (param.tipo === "pilota") {
    const r = camp && L.rigaPilota(camp, param.sigla);
    if (!r) manca(camp ? "Pilota " + (param.sigla || "?") + " non trovato" : "Dati non disponibili");
    else {
      w.backgroundColor = new Color(r.colore || ACCENTO);
      const bianco = "#ffffff";
      mono(w, r.code, 11, bianco);
      titolo(w, r.cognome, 26, bianco);
      const n = titolo(w, r.numero, 64, bianco); n.minimumScaleFactor = 0.4;
      w.addSpacer();
      const riga = w.addStack();
      titolo(riga, "P" + r.pos, 28, bianco);
      riga.addSpacer();
      mono(riga, r.punti + " PT", 13, bianco);
    }
  } else if (param.tipo === "gara") {
    const g = camp && L.ultimaGara(camp);
    if (!g) manca(camp ? "Nessuna gara disputata" : "Dati non disponibili");
    else {
      const riga = w.addStack();
      const sx = riga.addStack(); sx.layoutVertically();
      mono(sx, "ROUND " + g.round + " · " + L.dataBreve(g.data), 10, ACCENTO);
      const t = titolo(sx, g.luogo, 34); t.lineLimit = 2;
      sx.addSpacer();
      mono(sx, "ULTIMA GARA", 9);
      riga.addSpacer(12);
      const dx = riga.addStack(); dx.layoutVertically(); dx.size = new Size(110, 0);
      L.primiTre(g).forEach((x, i) => {
        const rr = dx.addStack(); rr.centerAlignContent();
        mono(rr, x.pos, 12, C.sec); rr.addSpacer(6);
        const b = rr.addStack(); b.size = new Size(4, 18); b.backgroundColor = new Color(x.colore || ACCENTO); rr.addSpacer(6);
        titolo(rr, x.code, 22);
        if (i === 0) { rr.addSpacer(4); mono(rr, "VINCITORE", 7, ACCENTO); }
        dx.addSpacer(4);
      });
    }
  } else {
    const top = camp ? L.primiN(camp, 8) : [];
    if (!top.length) manca("Dati non disponibili");
    else {
      mono(w, "MONDIALE PILOTI · DOPO R" + camp.afterRound, 9, ACCENTO);
      w.addSpacer(4);
      top.forEach((d) => {
        const rr = w.addStack(); rr.centerAlignContent();
        mono(rr, d.pos, 11, C.sec); rr.addSpacer(8);
        const b = rr.addStack(); b.size = new Size(3, 14); b.backgroundColor = new Color(L.coloreSquadra(d.teamId) || ACCENTO); rr.addSpacer(8);
        titolo(rr, d.code, 18); rr.addSpacer();
        mono(rr, d.points, 12, C.testo);
        w.addSpacer(2);
      });
    }
  }

  if (vecchio) { const x = w.addText("dati salvati, senza rete"); x.font = new Font("Menlo", 8); x.textColor = new Color(C.sec); }
  const min = calendario ? L.minutiAggiornamento(calendario, ora) : 15;
  w.refreshAfterDate = new Date(ora + min * 60000);
  return w;
}

// ===== AVVIO =====
if (typeof ListWidget === "undefined") {
  // fuori da Scriptable (test con node): esporto solo la logica
  if (typeof module !== "undefined") module.exports = GS_LOGICA;
} else {
  (async () => {
    const w = await GS_DISEGNO();
    if (config.runsInWidget) Script.setWidget(w);
    else await w.presentMedium();
  })();
}
