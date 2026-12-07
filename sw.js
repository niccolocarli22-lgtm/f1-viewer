(function() {
	//#region src/pwa/regole.ts
	/** Nomi delle cache. Il guscio ha la versione nel nome; le altre restano fra un aggiornamento e l'altro. */
	const PREFISSO_GUSCIO = "f1v-guscio-";
	const CACHE_MEDIA = "f1v-media-1";
	const CACHE_REPLAY = "f1v-replay-1";
	const CACHE_DATI = "f1v-dati-1";
	const GIORNO = 864e5;
	/** Tetto e scadenza di ogni cache «al primo uso». */
	const LIMITI = {
		[CACHE_MEDIA]: {
			byte: 15e7,
			eta: 60 * GIORNO
		},
		[CACHE_REPLAY]: {
			byte: 2e8,
			eta: 60 * GIORNO
		},
		[CACHE_DATI]: {
			byte: 2e7,
			eta: 60 * GIORNO
		}
	};
	/** Cache dove va salvata una risposta di questo tipo (null = non si salva). */
	function cacheDi(tipo, versione) {
		switch (tipo) {
			case "guscio": return PREFISSO_GUSCIO + versione;
			case "media": return CACHE_MEDIA;
			case "replay": return CACHE_REPLAY;
			case "dati": return CACHE_DATI;
			default: return null;
		}
	}
	/** L'indirizzo contiene la chiave del link (`?k=` o `#k=`): non va mai salvato. */
	function haChiave(url) {
		return url.searchParams.has("k") || new URLSearchParams(url.hash.replace(/^#/, "")).has("k");
	}
	/**
	* Che cosa fare di una richiesta. `scope` è la cartella dell'app (es. https://x.github.io/f1-viewer/ oppure
	* https://pc:8443/): i percorsi si guardano relativi a quella, così vale con base "/" e con la base del sito online.
	*/
	function tipoRichiesta(url, scope, metodo, navigazione) {
		if (metodo !== "GET") return "ignora";
		if (url.origin !== scope.origin) return "ignora";
		if (!url.pathname.startsWith(scope.pathname)) return "ignora";
		const p = url.pathname.slice(scope.pathname.length);
		if (p.startsWith("api/") || p === "api" || p.startsWith("ws/")) return "rete";
		if (navigazione) return "navigazione";
		if (haChiave(url)) return "rete";
		if (p === "sw.js") return "rete";
		if (p.startsWith("assets/")) return "guscio";
		if (p.startsWith("models/") || p.endsWith(".glb") || p.startsWith("cities/")) return "media";
		if (p.startsWith("replays/") && p.endsWith(".json.gz")) return "replay";
		if (p.startsWith("data/") && p.endsWith(".json")) return "dati";
		if (/^(index\.html|manifest\.webmanifest|icona[\w-]*\.(png|svg)|favicon-32\.png|apple-touch-icon\.png)$/.test(p)) return "guscio";
		return "rete";
	}
	/** Cache dei gusci di versioni precedenti, da cancellare all'attivazione della versione `attuale`. */
	function gusciVecchi(nomi, attuale) {
		return nomi.filter((n) => n.startsWith("f1v-guscio-") && n !== "f1v-guscio-" + attuale);
	}
	/**
	* Copie da buttare quando si salva `nuova`: gli stessi file (stesso percorso) salvati con un'altra versione
	* nell'indirizzo (`?v=…`) o senza. Vale solo se `nuova` ha la versione: così a ogni pubblicazione dei modelli le copie
	* vecchie spariscono appena arriva quella nuova, senza aspettare i 60 giorni.
	*/
	function versioniVecchie(nuova, salvate) {
		let n;
		try {
			n = new URL(nuova);
		} catch {
			return [];
		}
		if (!n.searchParams.has("v")) return [];
		return salvate.filter((s) => {
			try {
				const u = new URL(s);
				return u.origin === n.origin && u.pathname === n.pathname && u.search !== n.search;
			} catch {
				return false;
			}
		});
	}
	/**
	* Voci da togliere da una cache «al primo uso»: prima quelle scadute (più vecchie di `eta` ms), poi le meno recenti
	* finché il totale non sta sotto `limiteByte`. Le voci arrivano nell'ordine in cui sono state salvate.
	*/
	function daPotare(voci, ora, limiteByte, eta) {
		const via = voci.filter((v) => ora - v.quando > eta).map((v) => v.url);
		const restano = voci.filter((v) => ora - v.quando <= eta).sort((a, b) => a.quando - b.quando);
		let totale = restano.reduce((s, v) => s + v.byte, 0);
		for (const v of restano) {
			if (totale <= limiteByte) break;
			via.push(v.url);
			totale -= v.byte;
		}
		return via;
	}
	/** Messaggio per ciò che non è in cache quando manca la rete (risposta 503 in JSON col campo `detail`, come il server). */
	const SENZA_RETE = "Sei senza rete: questo contenuto non è ancora salvato sul dispositivo. Le gare già aperte una volta si riaprono anche offline; la diretta e il resto tornano con la connessione.";
	//#endregion
	//#region src/pwa/sw.ts
	/**
	* Service worker dell'app installabile. Scritto a mano, senza librerie. vite.config.ts (pwaServiceWorker) lo compila
	* a ogni build in `sw.js` accanto a index.html, mettendo al posto dei due segnaposto la versione della build e
	* l'elenco dei file del guscio. In sviluppo (vite dev) non esiste e non si registra (vedi registra.ts).
	* Le regole (cosa salvare, cosa mai, quanto spazio) sono in regole.ts.
	*/
	const sw = self;
	/** Versione della build e file del guscio: li scrive vite.config.ts. */
	const VERSIONE = "1335a151568f";
	const GUSCIO = "apple-touch-icon.png|assets/CalendarGlobe-BQ9jVKQi.js|assets/GLTFLoader-DXWbZz5a.js|assets/HelpPanel-M7e1SJIF.js|assets/Impostazioni-uBUWUVmk.js|assets/LapChartPanel-D3PaIbgd.js|assets/Mattoni-DejuXNQX.js|assets/PaddockPanel-CaQP22fc.js|assets/SeasonPanel-CdKaTne7.js|assets/TyrePanel-DyRUaemy.js|assets/api-CGQJVLIf.js|assets/archivo-latin-ext-wdth-normal-7khWdh9v.woff2|assets/archivo-latin-wdth-normal-DY7AcnAa.woff2|assets/archivo-vietnamese-wdth-normal-rJmnGBSt.woff2|assets/championship-COjIpQZR.js|assets/classifica-7q8Osnp-.js|assets/classifica-CuzeU0gh.css|assets/colori-s95uNzik.js|assets/drei-_Drr_nL4.js|assets/effettoVelocita-BLBrsHoy.js|assets/gara-37jzBcTY.js|assets/gara-BruzsfW6.css|assets/headshot-BtjQcPQm.js|assets/home-BYaTBc1f.css|assets/home-wyDo8UQ_.js|assets/i18n-DXqbTc_D.js|assets/index-78hHhz80.css|assets/index-B1PfiHoI.js|assets/jetbrains-mono-cyrillic-400-normal-BEIGL1Tu.woff2|assets/jetbrains-mono-cyrillic-400-normal-ugxPyKxw.woff|assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff|assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2|assets/jetbrains-mono-cyrillic-700-normal-BWTpRfYl.woff2|assets/jetbrains-mono-cyrillic-700-normal-CEoEElIJ.woff|assets/jetbrains-mono-greek-400-normal-B9oWc5Lo.woff|assets/jetbrains-mono-greek-400-normal-C190GLew.woff2|assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff|assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2|assets/jetbrains-mono-greek-700-normal-C6CZE3T8.woff2|assets/jetbrains-mono-greek-700-normal-DEigVDxa.woff|assets/jetbrains-mono-latin-400-normal-6-qcROiO.woff|assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2|assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2|assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff|assets/jetbrains-mono-latin-700-normal-BYuf6tUa.woff2|assets/jetbrains-mono-latin-700-normal-D3wTyLJW.woff|assets/jetbrains-mono-latin-ext-400-normal-Bc8Ftmh3.woff2|assets/jetbrains-mono-latin-ext-400-normal-fXTG6kC5.woff|assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2|assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff|assets/jetbrains-mono-latin-ext-700-normal-CZipNAKV.woff2|assets/jetbrains-mono-latin-ext-700-normal-CxPITLHs.woff|assets/jetbrains-mono-vietnamese-400-normal-CqNFfHCs.woff|assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff|assets/jetbrains-mono-vietnamese-700-normal-BDLVIk2r.woff|assets/pilota-BqiDbEE_.js|assets/pilota-CfaP8u4S.css|assets/postprocessing-loXTfHfs.js|assets/react-B1Y1jTNQ.js|assets/rolldown-runtime-hePW80VL.js|assets/sessionNames-uWz39T-B.js|assets/stagione-BY8M9PB0.js|assets/stagione-CMb9VCZQ.css|assets/store-B5-iUieR.js|assets/three-DCrACQgN.js|assets/three-core-DtjtRha-.js|assets/titillium-web-latin-400-normal--_2x2_rV.woff|assets/titillium-web-latin-400-normal-BmGsO8Gb.woff2|assets/titillium-web-latin-600-normal-DAj26wWp.woff|assets/titillium-web-latin-600-normal-DBtSc4_g.woff2|assets/titillium-web-latin-700-normal-D73cfq1_.woff|assets/titillium-web-latin-700-normal-YDdGQjzo.woff2|assets/titillium-web-latin-ext-400-normal-Bot9mzhf.woff2|assets/titillium-web-latin-ext-400-normal-dam1wzvV.woff|assets/titillium-web-latin-ext-600-normal-CrXBuK16.woff|assets/titillium-web-latin-ext-600-normal-u1udDzIn.woff2|assets/titillium-web-latin-ext-700-normal-CX1-8Oys.woff|assets/titillium-web-latin-ext-700-normal-DeLo1m_T.woff2|favicon-32.png|icona-192.png|icona-512.png|icona-maskable-192.png|icona-maskable-512.png|icona-maskable.svg|icona-piena.svg|icona.svg|index.html|manifest.webmanifest".split("|").filter(Boolean);
	const SCOPE = new URL(sw.registration.scope);
	const CACHE_GUSCIO = cacheDi("guscio", VERSIONE);
	const PAGINA = new URL("index.html", SCOPE).href;
	/** Oltre questo tempo senza risposta dalla rete si usa la copia salvata (rete lenta o assente). */
	const ATTESA_RETE_MS = 6e3;
	const QUANDO = "x-f1v-salvato";
	const BYTE = "x-f1v-byte";
	sw.addEventListener("install", (e) => {
		e.waitUntil(caches.open(CACHE_GUSCIO).then((c) => c.addAll(GUSCIO.map((f) => new Request(new URL(f, SCOPE).href, { cache: "reload" })))));
	});
	sw.addEventListener("activate", (e) => {
		e.waitUntil((async () => {
			const vecchie = gusciVecchi(await caches.keys(), VERSIONE);
			await Promise.all(vecchie.map((n) => caches.delete(n)));
			await sw.clients.claim();
		})());
	});
	sw.addEventListener("message", (e) => {
		const d = e.data;
		if (d && d.tipo === "SALTA_ATTESA") sw.skipWaiting();
	});
	sw.addEventListener("fetch", (e) => {
		const req = e.request;
		const tipo = tipoRichiesta(new URL(req.url), SCOPE, req.method, req.mode === "navigate");
		if (tipo === "ignora") return;
		if (req.headers.has("range")) return;
		switch (tipo) {
			case "navigazione":
				e.respondWith(navigazione(req));
				break;
			case "guscio":
				e.respondWith(primaCache(req, tipo, e));
				break;
			case "media":
				e.respondWith(primaCache(req, tipo, e));
				break;
			case "replay":
			case "dati":
				e.respondWith(primaRete(req, tipo, e));
				break;
			default: e.respondWith(soloRete(req));
		}
	});
	function senzaRete() {
		return new Response(JSON.stringify({ detail: SENZA_RETE }), {
			status: 503,
			statusText: "Offline",
			headers: {
				"Content-Type": "application/json; charset=utf-8",
				"Cache-Control": "no-store"
			}
		});
	}
	/** /api, /ws, indirizzi con la chiave: sempre dalla rete, mai salvati; senza rete un messaggio chiaro. */
	async function soloRete(req) {
		try {
			return await fetch(req);
		} catch {
			return senzaRete();
		}
	}
	/** Una risposta o `null` se la rete non risponde entro `ms` (la richiesta continua comunque). */
	function entro(p, ms) {
		return new Promise((ok) => {
			const t = setTimeout(() => ok(null), ms);
			p.then((v) => {
				clearTimeout(t);
				ok(v);
			}, () => {
				clearTimeout(t);
				ok(null);
			});
		});
	}
	/**
	* Pagina: prima la rete (così una versione nuova pubblicata si vede subito), la pagina salvata nel guscio se la rete
	* non c'è o è troppo lenta. La pagina della rete non si salva qui (l'indirizzo può avere la chiave): il guscio ha
	* index.html scaricato all'installazione.
	*/
	async function navigazione(req) {
		const rete = fetch(req);
		const prima = await entro(rete, ATTESA_RETE_MS);
		if (prima) return prima;
		const salvata = await caches.match(PAGINA);
		if (salvata) return salvata;
		try {
			return await rete;
		} catch {
			return new Response("<!doctype html><meta charset=utf-8><meta name=viewport content=\"width=device-width,initial-scale=1\"><title>F1 Viewer 3D</title><body style=\"font:16px system-ui;background:#05070b;color:#f4f6fb;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;padding:24px;text-align:center\"><p style=\"max-width:420px;line-height:1.4\">Sei senza rete e l'app non è ancora salvata su questo dispositivo: aprila una volta con la connessione.</p>", {
				status: 503,
				headers: {
					"Content-Type": "text/html; charset=utf-8",
					"Cache-Control": "no-store"
				}
			});
		}
	}
	/** Si può salvare: risposta completa e riuscita, dello stesso sito, senza chiave nell'indirizzo finale. */
	function salvabile(res) {
		if (res.status !== 200 || res.type === "opaque") return false;
		if ((res.headers.get("content-type") || "").includes("text/html")) return false;
		try {
			return !new URL(res.url).searchParams.has("k");
		} catch {
			return true;
		}
	}
	/** Salva una copia della risposta con data e dimensione (per scadenza e tetto), poi pota la cache. */
	async function salva(nome, req, res) {
		try {
			const corpo = await res.blob();
			const h = new Headers(res.headers);
			h.set(QUANDO, String(Date.now()));
			h.set(BYTE, String(corpo.size));
			const cache = await caches.open(nome);
			await cache.put(req, new Response(corpo, {
				status: res.status,
				statusText: res.statusText,
				headers: h
			}));
			const chiavi = (await cache.keys()).map((r) => r.url);
			await Promise.all(versioniVecchie(req.url, chiavi).map((u) => cache.delete(u)));
			if (LIMITI[nome]) await pota(nome);
		} catch {}
	}
	async function pota(nome) {
		const { byte, eta } = LIMITI[nome];
		const cache = await caches.open(nome);
		const voci = [];
		for (const req of await cache.keys()) {
			const r = await cache.match(req);
			voci.push({
				url: req.url,
				byte: Number(r?.headers.get(BYTE)) || 0,
				quando: Number(r?.headers.get(QUANDO)) || 0
			});
		}
		await Promise.all(daPotare(voci, Date.now(), byte, eta).map((u) => cache.delete(u)));
	}
	function scaduta(nome, res) {
		const lim = LIMITI[nome];
		const quando = Number(res.headers.get(QUANDO));
		return !!lim && quando > 0 && Date.now() - quando > lim.eta;
	}
	/** Guscio, modelli 3D, mappe: dalla cache se c'è (e non è scaduta), altrimenti dalla rete salvandone una copia. */
	async function primaCache(req, tipo, e) {
		const nome = cacheDi(tipo, VERSIONE);
		const salvata = tipo === "guscio" ? await caches.match(req) : await (await caches.open(nome)).match(req);
		if (salvata && !scaduta(nome, salvata)) return salvata;
		try {
			const res = await fetch(req);
			if (salvabile(res)) e.waitUntil(salva(nome, req, res.clone()));
			return res;
		} catch {
			return salvata ?? senzaRete();
		}
	}
	/** Replay e dati del sito online: prima la rete (versione aggiornata), la copia salvata se la rete non c'è. */
	async function primaRete(req, tipo, e) {
		const nome = cacheDi(tipo, VERSIONE);
		const rete = fetch(req).then((res) => {
			if (salvabile(res)) e.waitUntil(salva(nome, req, res.clone()));
			return res;
		});
		const prima = await entro(rete, ATTESA_RETE_MS);
		if (prima) return prima;
		const salvata = await (await caches.open(nome)).match(req);
		if (salvata) return salvata;
		try {
			return await rete;
		} catch {
			return senzaRete();
		}
	}
	//#endregion
})();
