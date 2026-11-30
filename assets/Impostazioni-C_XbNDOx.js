import{r as e}from"./rolldown-runtime-hePW80VL.js";import{n as t}from"./api-CGQJVLIf.js";import{a as n,c as r}from"./react-B1Y1jTNQ.js";import{c as i,l as a,t as o}from"./i18n-eVgr0M6l.js";import{f as s,g as c,l,m as u,n as d,r as f,t as p}from"./index-Oor0D3V2.js";var m=e(r(),1),h=`// Giro Secco - caricatore. Incollalo UNA volta in Scriptable: scarica sempre l'ultima versione dal sito.
const SITI = ["https://niccolocarli22-lgtm.github.io/f1-viewer/giro-secco-widget.js",
              "https://f1-diretta.tail12e02d.ts.net/giro-secco-widget.js"];
const fm = FileManager.local();
const copia = fm.joinPath(fm.documentsDirectory(), "giro-secco-widget.copia.js");
let codice = null;
for (const u of SITI) {
  try {
    const r = new Request(u); r.timeoutInterval = 15;
    const t = await r.loadString();
    if (t && t.includes("GS_DISEGNO")) { codice = t; fm.writeString(copia, t); break; }
  } catch (e) { /* provo il sito di scorta */ }
}
if (!codice && fm.fileExists(copia)) codice = fm.readString(copia);
if (!codice) {
  const w = new ListWidget();
  w.addText("Giro Secco: nessuna rete e nessuna copia");
  Script.setWidget(w);
} else {
  // il codice del sito parte da solo (crea e mostra il widget)
  const AF = Object.getPrototypeOf(async function () {}).constructor;
  await new AF(codice)();
}
`,g=[`conto`,`pilota`,`gara`,`classifica`],_=`scriptable:///run/Giro%20Secco?gsimposta=1`,v=e=>e===`pilota`||e===`doppio`;function y(e,t){if(typeof t==`string`)return g.includes(t)||e===`medium`&&t===`doppio`?t:void 0}function b(e){let t=_;for(let n of[`medium`,`small`,`large`]){let r=y(n,e[n]);r&&(t+=`&${n}=${encodeURIComponent(r)}`)}let n=typeof e.pilota==`string`?e.pilota.trim().toUpperCase():``;return/^[A-Z0-9]{2,4}$/.test(n)&&(t+=`&pilota=${encodeURIComponent(n)}`),t}var x=n(),S=`giro-secco-widget-scelta`,C={small:`conto`,medium:`doppio`,large:`classifica`,pilota:null};function w(){try{let e=JSON.parse(localStorage.getItem(S)??`null`);if(e&&typeof e==`object`)return{...C,...e}}catch{}return C}var T={doppio:`nav.widDoppio`,conto:`nav.widConto`,pilota:`nav.widPilota`,gara:`nav.widGara`,classifica:`nav.widClassifica`},E=typeof navigator<`u`&&/iPhone|iPad|iPod/.test(navigator.userAgent);function D(){let e=a(),[n,r]=i(),[g,_]=d(),[y,C]=c(),D=s(),O=u(D).dati?.drivers??[],[k,A]=(0,m.useState)(w),[j,M]=(0,m.useState)(``),N=k.pilota??y??O[0]?.code??null,P=e=>{let t={...k,...e};A(t);try{localStorage.setItem(S,JSON.stringify(t))}catch{}},F=()=>{location.href=b({...k,pilota:N})},I=()=>{let e=()=>M(`manuale`);try{navigator.clipboard.writeText(h).then(()=>M(`ok`),e)}catch{e()}},L=(t,n)=>(0,x.jsx)(`div`,{className:`pg-wid-scelte`,role:`radiogroup`,"aria-label":e(`nav.widNel`),children:n.map(n=>(0,x.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":k[t]===n,className:`pg-riga`+(k[t]===n?` attiva`:``),onClick:()=>P({[t]:n}),children:(0,x.jsx)(`span`,{className:`pg-riga-corpo`,children:(0,x.jsx)(`span`,{className:`pg-stretto pg-stretto-s`,children:e(T[n])})})},n))}),[R,z]=(0,m.useState)(null);return(0,m.useEffect)(()=>{let e=!0;return t().then(t=>{e&&z(t?.version??null)},()=>void 0),()=>{e=!1}},[]),(0,x.jsxs)(f,{titolo:e(`nav.impostazioni`),children:[(0,x.jsxs)(`section`,{className:`pg-impo-riga`,children:[(0,x.jsx)(`span`,{className:`pg-etichetta`,children:e(`nav.lingua`)}),(0,x.jsx)(`div`,{className:`pg-scelte`,role:`radiogroup`,"aria-label":e(`nav.lingua`),children:o.map(e=>(0,x.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":e===n,className:`pg-scelta`+(e===n?` attiva`:``),onClick:()=>r(e),children:e===`it`?`Italiano`:`English`},e))})]}),(0,x.jsxs)(`section`,{className:`pg-impo-riga`,children:[(0,x.jsx)(`span`,{className:`pg-etichetta`,children:e(`nav.tema`)}),(0,x.jsx)(`div`,{className:`pg-scelte`,role:`radiogroup`,"aria-label":e(`nav.tema`),children:p.map(t=>(0,x.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":t===g,className:`pg-scelta`+(t===g?` attiva`:``),onClick:()=>_(t),children:e(t===`nero`?`nav.temaNero`:`nav.temaCrema`)},t))})]}),(0,x.jsxs)(`section`,{className:`pg-impo-riga`,children:[(0,x.jsx)(`span`,{className:`pg-etichetta`,children:e(`nav.mioPilota`)}),(0,x.jsxs)(`div`,{className:`pg-impo-pilota`,children:[(0,x.jsx)(l,{taglia:52}),(0,x.jsxs)(`select`,{className:`pg-select`,value:y??``,"aria-label":e(`nav.mioPilota`),onChange:e=>C(e.target.value||null),children:[(0,x.jsx)(`option`,{value:``,children:e(`nav.nessuno`)}),y&&!O.some(e=>e.code===y)&&(0,x.jsx)(`option`,{value:y,children:y}),O.map(e=>(0,x.jsxs)(`option`,{value:e.code,children:[e.code,` · `,e.name]},e.code))]})]})]}),(0,x.jsxs)(`section`,{className:`pg-impo-riga`,children:[(0,x.jsx)(`span`,{className:`pg-etichetta`,children:e(`nav.versione`)}),(0,x.jsxs)(`span`,{className:`pg-mono`,children:[`Giro Secco`,R?` · ${R}`:``]})]}),(0,x.jsxs)(`section`,{className:`pg-impo-riga`,children:[(0,x.jsx)(`span`,{className:`pg-etichetta`,children:e(`nav.widget`)}),(0,x.jsx)(`span`,{className:`pg-etichetta pg-etichetta-forte`,children:e(`nav.widNel`)}),L(`medium`,[`doppio`,`conto`,`pilota`,`gara`,`classifica`]),(v(k.medium)||v(k.small)||v(k.large))&&(0,x.jsxs)(`div`,{className:`pg-wid-sub`,children:[(0,x.jsx)(`span`,{className:`pg-etichetta pg-etichetta-forte`,children:e(`nav.widPilota`)}),(0,x.jsxs)(`select`,{className:`pg-select`,value:N??``,"aria-label":e(`nav.widPilota`),onChange:e=>P({pilota:e.target.value||null}),children:[N&&!O.some(e=>e.code===N)&&(0,x.jsx)(`option`,{value:N,children:N}),O.map(e=>(0,x.jsxs)(`option`,{value:e.code,children:[e.code,` · `,e.name]},e.code))]})]}),(0,x.jsx)(`button`,{type:`button`,className:`pg-btn pg-btn-primario pg-btn-largo`,onClick:F,children:e(`nav.widSalva`)}),(0,x.jsx)(`p`,{className:`pg-wid-nota`,children:e(`nav.widSpiega`)}),!E&&(0,x.jsx)(`p`,{className:`pg-wid-nota`,children:e(`nav.widSoloTel`)}),(0,x.jsx)(`p`,{className:`pg-wid-nota`,children:e(`nav.widRicordo`)})]}),(0,x.jsx)(`section`,{className:`pg-impo-riga`,children:(0,x.jsxs)(`details`,{className:`pg-wid-det`,children:[(0,x.jsx)(`summary`,{className:`pg-etichetta`,children:e(`nav.widAltre`)}),(0,x.jsxs)(`div`,{className:`pg-wid-sub`,children:[(0,x.jsx)(`span`,{className:`pg-etichetta pg-etichetta-forte`,children:e(`nav.widPiccolo`)}),L(`small`,[`conto`,`pilota`,`gara`,`classifica`]),(0,x.jsx)(`span`,{className:`pg-etichetta pg-etichetta-forte`,children:e(`nav.widGrande`)}),L(`large`,[`conto`,`pilota`,`gara`,`classifica`])]})]})}),(0,x.jsx)(`section`,{className:`pg-impo-riga`,children:(0,x.jsxs)(`details`,{className:`pg-wid-det`,children:[(0,x.jsx)(`summary`,{className:`pg-etichetta`,children:e(`nav.widPrima`)}),(0,x.jsxs)(`ol`,{className:`pg-wid-passi`,children:[(0,x.jsx)(`li`,{children:(0,x.jsx)(`a`,{href:`https://apps.apple.com/app/scriptable/id1405459188`,target:`_blank`,rel:`noreferrer`,children:e(`nav.widP1`)})}),(0,x.jsx)(`li`,{children:e(`nav.widP2`)}),(0,x.jsx)(`li`,{children:e(`nav.widP3`)}),(0,x.jsx)(`li`,{children:e(`nav.widP4`)})]}),(0,x.jsxs)(`div`,{className:`pg-wid-sub`,children:[(0,x.jsx)(`button`,{type:`button`,className:`pg-btn pg-btn-contornato`,onClick:I,children:e(j===`ok`?`nav.widCopiato`:`nav.widCopia`)}),j===`manuale`&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`p`,{className:`pg-wid-nota`,children:e(`nav.widCopiaManuale`)}),(0,x.jsx)(`textarea`,{className:`pg-wid-codice`,readOnly:!0,value:`// Giro Secco - caricatore. Incollalo UNA volta in Scriptable: scarica sempre l'ultima versione dal sito.
const SITI = ["https://niccolocarli22-lgtm.github.io/f1-viewer/giro-secco-widget.js",
              "https://f1-diretta.tail12e02d.ts.net/giro-secco-widget.js"];
const fm = FileManager.local();
const copia = fm.joinPath(fm.documentsDirectory(), "giro-secco-widget.copia.js");
let codice = null;
for (const u of SITI) {
  try {
    const r = new Request(u); r.timeoutInterval = 15;
    const t = await r.loadString();
    if (t && t.includes("GS_DISEGNO")) { codice = t; fm.writeString(copia, t); break; }
  } catch (e) { /* provo il sito di scorta */ }
}
if (!codice && fm.fileExists(copia)) codice = fm.readString(copia);
if (!codice) {
  const w = new ListWidget();
  w.addText("Giro Secco: nessuna rete e nessuna copia");
  Script.setWidget(w);
} else {
  // il codice del sito parte da solo (crea e mostra il widget)
  const AF = Object.getPrototypeOf(async function () {}).constructor;
  await new AF(codice)();
}
`,onFocus:e=>e.currentTarget.select()})]})]})]})})]})}export{D as default};