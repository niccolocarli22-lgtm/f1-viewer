// Giro Secco - widget per Scriptable (iPhone). Pubblicato insieme al sito: per cambiarlo basta ripubblicare.
// Parametro del widget (facoltativo): "conto" | "pilota SAI" | "gara" | "classifica" | "doppio" (solo taglia media).
// Senza parametro: la piu' recente fra la scelta salvata sul server (dal sito, letta a ogni aggiornamento) e quella
// salvata nel telefono (vecchio ripiego via gsimposta); poi file del sito, poi di serie.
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

  // Tipo di widget dal parametro. «doppio» e «pilota» possono portare una sigla.
  function leggiParametro(p) {
    const t = String(p || "").trim().split(/\s+/);
    const k = (t[0] || "conto").toLowerCase();
    if (k === "pilota" || k === "doppio") return { tipo: k, sigla: (t[1] || "").toUpperCase() };
    if (["conto", "gara", "classifica"].includes(k)) return { tipo: k };
    return { tipo: "conto" };
  }

  // Che cosa mostra un widget. Precedenza: 1) parametro scritto nel widget; 2) scelta salvata nel telefono (tel)
  // per quella taglia; 3) file del sito (imp.senzaParametro); 4) di serie. «doppio» vale solo per la media (altrove
  // ricade su «conto»). Sigla del pilota: parametro, poi telefono, poi sito.
  const DI_SERIE = { small: "conto", medium: "doppio", large: "classifica", extraLarge: "classifica" };
  function scegli(p, famiglia, imp, tel) {
    const vuoto = !String(p || "").trim();
    const sito = (imp && imp.senzaParametro) || {};
    const t = tel || {};
    const delTel = t[famiglia] || (famiglia === "extraLarge" ? t.large : "");
    let r = leggiParametro(vuoto ? (delTel || sito[famiglia] || DI_SERIE[famiglia] || "conto") : p);
    if (r.tipo === "doppio" && famiglia !== "medium") r = { tipo: "conto" };
    if ((r.tipo === "pilota" || r.tipo === "doppio") && !r.sigla) {
      r.sigla = String(t.pilota || (imp && imp.pilota) || "").toUpperCase();
    }
    return r;
  }

  // Contenuti ammessi (per validare quello che arriva dal sito); «doppio» solo per la taglia media.
  const CONTENUTI = ["conto", "pilota", "gara", "classifica"];
  const ammesso = (v, taglia) => CONTENUTI.includes(v) || (v === "doppio" && taglia === "medium");

  // Unisce le chiavi ricevute dal sito (small, medium, large, pilota) a quelle gia' salvate nel telefono.
  // Valori sconosciuti ignorati; sigla in maiuscolo (tre lettere). Le chiavi assenti restano com'erano.
  function uniscimpostazioni(esistenti, q) {
    const out = {};
    const e = esistenti && typeof esistenti === "object" ? esistenti : {};
    ["small", "medium", "large"].forEach((k) => { if (ammesso(e[k], k)) out[k] = e[k]; });
    if (/^[A-Z]{3}$/.test(String(e.pilota || ""))) out.pilota = e.pilota;
    const r = q && typeof q === "object" ? q : {};
    ["small", "medium", "large"].forEach((k) => {
      const v = String(r[k] == null ? "" : r[k]).trim().toLowerCase();
      if (ammesso(v, k)) out[k] = v;
    });
    const sg = String(r.pilota == null ? "" : r.pilota).trim().toUpperCase();
    if (/^[A-Z]{3}$/.test(sg)) out.pilota = sg;
    return out;
  }

  // Risposta del server (GET /api/widget/impostazioni): stessa lista bianca di uniscimpostazioni, piu' t (ms).
  function pulisciServer(o) {
    const out = uniscimpostazioni({}, o);
    const t = o && typeof o === "object" ? o.t : 0;
    if (typeof t === "number" && isFinite(t) && t > 0) out.t = t;
    return out;
  }

  // Scelta piu' recente fra server e telefono (campo t; senza t vale 0; a parita' vince il server).
  // Un server senza nessuna voce (mai salvato niente) non e' una scelta: resta quella del telefono.
  function piuRecente(server, tel) {
    const s = server && typeof server === "object" ? server : null;
    const p = tel && typeof tel === "object" ? tel : null;
    const vuoto = (o) => !o || !["small", "medium", "large", "pilota"].some((k) => o[k]);
    if (vuoto(s)) return p || {};
    if (!p) return s;
    const t = (o) => (typeof o.t === "number" && isFinite(o.t) ? o.t : 0);
    return t(p) > t(s) ? p : s;
  }

  // Sessioni del weekend della prossima sessione (non ancora finite), in ordine, al massimo n.
  function sessioniWeekend(calendario, ora, n) {
    const p = prossimaSessione(calendario, ora);
    if (!p) return [];
    return (p.gara.sessions || [])
      .map((s) => ({ key: s.key, inizio: Date.parse(s.date) }))
      .filter((s) => !isNaN(s.inizio) && s.inizio + durata(s.key) > ora)
      .sort((a, b) => a.inizio - b.inizio).slice(0, n || 4);
  }

  // Vicini in classifica: davanti (scarto positivo: quanto ci precede) e dietro (scarto negativo).
  function vicini(camp, sigla) {
    const ord = ((camp && camp.drivers) || []).slice().sort((a, b) => a.pos - b.pos);
    const s = String(sigla || "").trim().toUpperCase();
    const i = ord.findIndex((x) => x.code === s);
    if (i < 0) return { davanti: null, dietro: null };
    const me = ord[i], dav = ord[i - 1], die = ord[i + 1];
    const v = (x) => (x ? { code: x.code, pos: x.pos, scarto: x.points - me.points } : null);
    return { davanti: v(dav), dietro: v(die) };
  }

  // Weekend di gara: da 3 giorni prima a 2 giorni dopo la data della gara.
  function weekendDiGara(calendario, ora) {
    return (calendario || []).some((g) => {
      const t = Date.parse(g.date);
      return !isNaN(t) && ora >= t - 3 * 864e5 && ora <= t + 2 * 864e5;
    });
  }
  // Fra quanto chiedere a iOS il prossimo aggiornamento. E' solo il minimo: il momento vero lo decide iOS. Prima erano
  // 15 minuti nel weekend di gara e 60 negli altri giorni, e una scelta cambiata dal sito arrivava tardi. Ora sempre 1.
  const minutiAggiornamento = () => 1;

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
           weekendDiGara, minutiAggiornamento, oraGiorno, dataBreve, coloreSquadra,
           uniscimpostazioni, sessioniWeekend, vicini, pulisciServer, piuRecente };
})();

// ===== DISEGNO (solo dentro Scriptable) =====
const GS_FILE_IMPOSTAZIONI = "giro-secco-impostazioni.json";
// Scelte salvate nel telefono (cartella dei documenti di Scriptable): { small, medium, large, pilota }.
function GS_LEGGI_TEL() {
  try {
    const fm = FileManager.local();
    const f = fm.joinPath(fm.documentsDirectory(), GS_FILE_IMPOSTAZIONI);
    if (fm.fileExists(f)) { const o = JSON.parse(fm.readString(f)); if (o && typeof o === "object") return o; }
  } catch (e) { /* file illeggibile: come se non ci fosse */ }
  return {};
}
function GS_SALVA_TEL(o) {
  const fm = FileManager.local();
  fm.writeString(fm.joinPath(fm.documentsDirectory(), GS_FILE_IMPOSTAZIONI), JSON.stringify(o));
}

// Scelta salvata sul server dal sito (senza chiave: sono solo quattro voci pubbliche). Un tentativo solo,
// 5 s al massimo; la risposta buona si ricorda nel telefono e si usa quando il server non risponde.
const GS_SERVER_WIDGET = ["https://f1-diretta.tail12e02d.ts.net"];
const GS_FILE_SERVER = "giro-secco-server.json";
async function GS_SCELTA_SERVER() {
  const fm = FileManager.local();
  const f = fm.joinPath(fm.documentsDirectory(), GS_FILE_SERVER);
  for (const s of GS_SERVER_WIDGET) {
    try {
      const r = new Request(s + "/api/widget/impostazioni");
      r.timeoutInterval = 5;
      const d = await r.loadJSON();
      const ok = r.response && r.response.statusCode === 200;
      if (ok && d && typeof d === "object" && !Array.isArray(d)) {
        const p = GS_LOGICA.pulisciServer(d);
        try { fm.writeString(f, JSON.stringify(p)); } catch (e) { /* vale comunque per questo giro */ }
        return p;
      }
    } catch (e) { /* provo il server dopo */ }
  }
  try { if (fm.fileExists(f)) return GS_LOGICA.pulisciServer(JSON.parse(fm.readString(f))); } catch (e) { /* niente */ }
  return null;
}

// famigliaForzata: taglia da disegnare quando non c'e' un widget (es. "medium").
async function GS_DISEGNO(famigliaForzata) {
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
  // prima la scelta salvata sul server dal sito (o l'ultima ricordata), poi il file del sito
  let server = null;
  try { server = await GS_SCELTA_SERVER(); } catch (e) { /* resta quella del telefono */ }
  let impostazioni = null;
  try { const i = await json("/giro-secco-widget.json"); if (i) impostazioni = i.dati; } catch (e) { /* valgono quelle di serie */ }
  // taglia: quella del widget; lanciato dall'app (senza widget) si disegna la media, come l'anteprima
  const fam = famigliaForzata || config.widgetFamily || "medium";
  const medio = fam === "medium";
  const scelta = L.piuRecente(server, GS_LEGGI_TEL());
  const param = L.scegli(famigliaForzata ? "" : args.widgetParameter, fam, impostazioni, scelta);
  const ora = Date.now();
  const w = new ListWidget();
  w.url = SITO_APERTURA;
  if (medio) w.setPadding(12, 14, 12, 14); else w.setPadding(14, 14, 14, 14);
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
    if (param.tipo !== "conto") { // anche «doppio» (serve il pilota)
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

  // ---- TAGLIA MEDIA (rettangolo circa 2:1): conto, pilota, classifica, doppio; «gara» usa il disegno sotto ----
  const UNITA = { G: "GIORNI", H: "ORE", M: "MINUTI" };
  const BIANCO = "#ffffff";
  const colonna = (st, larg) => { const c = st.addStack(); c.layoutVertically(); if (larg) c.size = new Size(larg, 0); return c; };
  const messaggio = (st, t, col) => { const x = mono(st, t, 10, col); x.lineLimit = 2; return x; };

  // Conto alla rovescia grande: sessione, luogo (facoltativo), numero, unita'; con ora e giorno se richiesto.
  function contoGrande(st, p, conLuogo, conOra) {
    const m = L.mancante(p.inizio, ora);
    mono(st, p.sessione.key + (p.inCorso ? "" : " TRA"), 12, ACCENTO);
    if (conLuogo) mono(st, p.gara.location, 9);
    st.addSpacer();
    if (m) { titolo(st, m.valore, 60); mono(st, UNITA[m.unita], 10); }
    else titolo(st, "IN CORSO", 30, ACCENTO);
    st.addSpacer();
    if (conOra) mono(st, L.oraGiorno(p.inizio), 11, C.testo);
  }

  // Pilota in riquadro: cognome, numero grande, posizione e punti (testo bianco, su fondo gia' impostato).
  function pilotaRiquadro(st, r) {
    mono(st, r.code, 10, BIANCO);
    titolo(st, r.cognome, 20, BIANCO);
    const n = titolo(st, r.numero, 40, BIANCO); n.minimumScaleFactor = 0.4;
    st.addSpacer();
    const riga = st.addStack(); riga.centerAlignContent();
    titolo(riga, "P" + r.pos, 22, BIANCO);
    riga.addSpacer();
    mono(riga, r.punti + " PT", 11, BIANCO);
  }

  function disegnaMedio() {
    if (!calendario && !camp) { manca("Dati non disponibili"); return; }
    const riga = w.addStack();
    if (param.tipo === "doppio") {
      const sx = colonna(riga, 125);
      const p = calendario && L.prossimaSessione(calendario, ora);
      if (p) contoGrande(sx, p, false, true); else messaggio(sx, calendario ? "Stagione finita" : "Dati non disponibili");
      riga.addSpacer(10);
      const linea = riga.addStack(); linea.size = new Size(1, 96); linea.backgroundColor = new Color(C.sec);
      riga.addSpacer(10);
      const dx = colonna(riga);
      const r = camp && L.rigaPilota(camp, param.sigla);
      if (r) {
        dx.backgroundColor = new Color(r.colore || ACCENTO); dx.cornerRadius = 10; dx.setPadding(8, 10, 8, 10);
        pilotaRiquadro(dx, r);
      } else messaggio(dx, camp ? "Pilota " + (param.sigla || "?") + " non trovato" : "Pilota: dati non disponibili");
    } else if (param.tipo === "conto") {
      const sx = colonna(riga, 130);
      const p = calendario && L.prossimaSessione(calendario, ora);
      if (!p) { messaggio(sx, calendario ? "Stagione finita" : "Dati non disponibili"); return; }
      contoGrande(sx, p, true, false);
      riga.addSpacer(12);
      const dx = colonna(riga);
      mono(dx, "SESSIONI DEL WEEKEND", 8, ACCENTO);
      dx.addSpacer(6);
      L.sessioniWeekend(calendario, ora, 4).forEach((s, i) => {
        const rr = dx.addStack(); rr.centerAlignContent();
        const k = rr.addStack(); k.size = new Size(34, 0);
        mono(k, s.key, 13, i === 0 ? ACCENTO : C.testo);
        rr.addSpacer();
        mono(rr, L.oraGiorno(s.inizio), 11, i === 0 ? C.testo : C.sec);
        dx.addSpacer(8);
      });
    } else if (param.tipo === "pilota") {
      const r = camp && L.rigaPilota(camp, param.sigla);
      if (!r) { messaggio(w, camp ? "Pilota " + (param.sigla || "?") + " non trovato" : "Dati non disponibili"); return; }
      w.backgroundColor = new Color(r.colore || ACCENTO);
      const sx = colonna(riga, 130);
      mono(sx, r.code, 11, BIANCO);
      titolo(sx, r.cognome, 30, BIANCO);
      sx.addSpacer();
      const n = titolo(sx, r.numero, 64, BIANCO); n.minimumScaleFactor = 0.4;
      riga.addSpacer(12);
      const dx = colonna(riga);
      const pp = dx.addStack(); pp.centerAlignContent();
      titolo(pp, "P" + r.pos, 40, BIANCO); pp.addSpacer();
      mono(dx, r.punti + " PT · " + (r.vittorie || 0) + " VITT", 11, BIANCO);
      dx.addSpacer();
      const v = L.vicini(camp, r.code);
      [["DAVANTI", v.davanti], ["DIETRO", v.dietro]].forEach(([et, x]) => {
        if (!x) return;
        const rr = dx.addStack(); rr.centerAlignContent();
        mono(rr, et, 8, BIANCO); rr.addSpacer(6);
        titolo(rr, x.code, 16, BIANCO); rr.addSpacer();
        mono(rr, (x.scarto > 0 ? "+" : "") + x.scarto, 11, BIANCO);
        dx.addSpacer(4);
      });
    }
  }

  if (medio && param.tipo === "classifica") {
    const top = camp ? L.primiN(camp, 6) : [];
    if (!top.length) manca("Dati non disponibili");
    else {
      mono(w, "MONDIALE PILOTI · DOPO R" + camp.afterRound, 9, ACCENTO);
      w.addSpacer(8);
      const cols = w.addStack();
      [top.slice(0, 3), top.slice(3, 6)].forEach((gruppo, ci) => {
        if (ci) cols.addSpacer(18);
        const c = colonna(cols);
        gruppo.forEach((d) => {
          const rr = c.addStack(); rr.centerAlignContent();
          mono(rr, d.pos, 11, C.sec); rr.addSpacer(6);
          const b = rr.addStack(); b.size = new Size(3, 18); b.backgroundColor = new Color(L.coloreSquadra(d.teamId) || ACCENTO); rr.addSpacer(6);
          titolo(rr, d.code, 22); rr.addSpacer();
          mono(rr, d.points, 12, C.testo);
          c.addSpacer(8);
        });
      });
    }
  } else if (medio && param.tipo !== "gara") {
    disegnaMedio();
  } else if (param.tipo === "conto") {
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
  const min = L.minutiAggiornamento(calendario, ora);
  w.refreshAfterDate = new Date(ora + min * 60000);
  return w;
}

// ===== AVVIO =====
if (typeof ListWidget === "undefined") {
  // fuori da Scriptable (test con node): esporto solo la logica
  if (typeof module !== "undefined") module.exports = GS_LOGICA;
} else {
  (async () => {
    const q = (args && args.queryParameters) || {};
    if (q.gsimposta) {
      // Ripiego del sito quando il server non risponde (scriptable:///run/Giro%20Secco?gsimposta=1&medium=...):
      // salvo la scelta nel telefono con l'ora (t, per confrontarla con quella del server) e basta: niente anteprima.
      try {
        const nuova = GS_LOGICA.uniscimpostazioni(GS_LEGGI_TEL(), q);
        nuova.t = Date.now();
        GS_SALVA_TEL(nuova);
      } catch (e) { /* file non scrivibile: resta la scelta di prima */ }
      Script.complete();
      return;
    }
    const w = await GS_DISEGNO();
    if (config.runsInWidget) Script.setWidget(w);
    else await w.presentMedium();
  })();
}
