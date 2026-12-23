"use strict";
/* Pflege-Kompass – Technik. Inhalte stehen in daten.js */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const klemm=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const eur=(v,k=0)=>v.toLocaleString("de-DE",{minimumFractionDigits:k,maximumFractionDigits:k})+" €";
const zahl=v=>v.toLocaleString("de-DE",{maximumFractionDigits:2});
const zwei0=n=>String(n).padStart(2,"0");
const heute=(d=new Date())=>d.getFullYear()+"-"+zwei0(d.getMonth()+1)+"-"+zwei0(d.getDate());
const uhr=(d=new Date())=>zwei0(d.getHours())+":"+zwei0(d.getMinutes());
const tagName=s=>{const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c).toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long",year:"numeric"})};
const RUHIG=matchMedia("(prefers-reduced-motion:reduce)").matches;
const ARTEFAKT=!!window.claude;                      // im Artefakt sind Drucken und Herunterladen eingeschränkt
const JAHR=()=>new Date().getFullYear()>=2027?2027:2026;

/* ---------- Speicher: alles in EINEM Eintrag, nur auf diesem Gerät ---------- */
const KEY="pflege-kompass-v1";
const LEER=()=>({thema:"auto",gesehen:{},best:null,ant:{},tb:[],tbName:"",entwurf:null,haken:{},eigene:{},pg:2,jahr:null,dienst:null});
let S=LEER(), speicherOk=true;
function sichern(){try{localStorage.setItem(KEY,JSON.stringify(S));speicherOk=true}catch(e){speicherOk=false}}
function pruefe(o){ // nur bekannte Felder mit richtiger Form übernehmen
  const n=LEER();if(!o||typeof o!=="object")return n;
  const obj=v=>v&&typeof v==="object"&&!Array.isArray(v);
  if(["dunkel","hell","auto"].includes(o.thema))n.thema=o.thema;
  for(const k of["gesehen","ant","haken"])if(obj(o[k]))n[k]=o[k];
  if(obj(o.eigene))for(const k in o.eigene)if(Array.isArray(o.eigene[k]))n.eigene[k]=o.eigene[k].filter(x=>x&&x.id&&typeof x.t==="string").map(x=>({id:String(x.id),t:x.t}));
  if(Array.isArray(o.tb))n.tb=o.tb.filter(e=>e&&/^\d{4}-\d\d-\d\d$/.test(e.d)).map(e=>({id:String(e.id),d:e.d,u:/^\d\d:\d\d$/.test(e.u)?e.u:"",b:klemm(+e.b||0,0,TB_BEREICH.length-1),h:klemm(+e.h||0,0,TB_HILFE.length-1),m:klemm(+e.m||0,0,1440),n:String(e.n||"")}));
  if(typeof o.best==="number")n.best=o.best;
  if(typeof o.tbName==="string")n.tbName=o.tbName;
  if(obj(o.entwurf))n.entwurf=o.entwurf;
  if(GRADE.includes(o.pg))n.pg=o.pg;
  if([2026,2027].includes(o.jahr))n.jahr=o.jahr;
  if(typeof o.dienst==="number")n.dienst=o.dienst;
  return n}

/* ---------- Symbole (24er-Raster, Linien) ---------- */
const ICON={
 person:'<circle cx="12" cy="7" r="3.500"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
 hand:'<path d="M3 14l3-2 4 2h4a1.500 1.500 0 0 1 0 3h-4"/><path d="M14 16l5-3a1.600 1.600 0 0 1 2 2.400L15 20H8l-5-1"/><path d="M14 9.500S10.500 7.500 10.500 5.200A1.800 1.800 0 0 1 14 4.500a1.800 1.800 0 0 1 3.500.700C17.500 7.500 14 9.500 14 9.500z"/>',
 bett:'<path d="M3 5v15M3 16h18v4M21 16v-3a3 3 0 0 0-3-3h-8v6"/><circle cx="6.500" cy="12" r="1.700"/>',
 kopf:'<path d="M9 21v-3H7a2 2 0 0 1-2-2v-3l-1.500-1L5 9.500A7 7 0 0 1 19 10c0 3-1.500 4.500-2.500 6v5"/><path d="M10 9.500a2 2 0 1 1 2.800 1.800c-.600.300-.800.700-.800 1.400M12 15v.01"/>',
 herz:'<path d="M12 20.500S3 15 3 9a4.700 4.700 0 0 1 9-2 4.700 4.700 0 0 1 9 2c0 6-9 11.500-9 11.500z"/>',
 haus:'<path d="M3 11l9-8 9 8M5.500 9.500V21h13V9.500"/><path d="M10 21v-6h4v6"/>',
 brief:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7.500l9 6 9-6"/>',
 euro:'<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500A4.500 4.500 0 1 0 15.500 15.500M7 11h6M7 13.500h5"/>',
 kalender:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17.500h2"/>',
 telefon:'<path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
 lupe:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',
 koffer:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V5h8v3M3 13h18"/>',
 tasse:'<path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2.500 2.500 0 0 1 0 5h-2M8 3v3M12 3v3"/>',
 pille:'<rect x="2.500" y="8" width="19" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M9.200 9.200l5.600 5.600"/>',
 treppe:'<path d="M3 20h4v-4h4v-4h4V8h4V4h2"/>',
 stufen:'<path d="M4 20v-4M9 20v-7M14 20V9M19 20V4" stroke-width="3"/>',
 blitz:'<path d="M13 2L5 13.500h6L10 22l9-12.500h-6.500z"/>',
 dusche:'<path d="M5 21V6a3 3 0 0 1 6 0M7 9.500a4 4 0 0 1 8 0zM8.500 13v1.500M11.500 13v1.500M14.500 13v1.500M9 17.500V19M12.500 17.500V19"/>',
 topf:'<path d="M4 10h16v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM2 10h20M9 6.500c0-1.500 1.500-1.500 1.500-3M14 6.500c0-1.500 1.500-1.500 1.500-3"/>',
 korb:'<path d="M3 9h18l-2 11H5zM8 9l3-6M16 9l-3-6M9.500 13v3.500M14.500 13v3.500"/>',
 schild:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9.500C7.500 20 4 17 4 12V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',
 haken:'<circle cx="12" cy="12" r="9"/><path d="M7.500 12.500l3 3 6-7"/>',
 kreuz:'<circle cx="12" cy="12" r="9"/><path d="M8.500 8.500l7 7M15.500 8.500l-7 7"/>',
 minus:'<circle cx="12" cy="12" r="9"/><path d="M7.500 12h9"/>',
 ausruf:'<path d="M12 3L2.500 20h19z"/><path d="M12 10v4.500M12 17.200v.01"/>',
 stift:'<path d="M4 20l1-5L16 4l4 4L9 19zM13.500 6.500l4 4"/>',
 waage:'<path d="M12 3v18M7 21h10M4 7h16M4 7l-2.500 7h5zM20 7l-2.500 7h5z"/>',
 buch:'<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6M9 11.500h4"/>',
 sprech:'<path d="M4 4h16v12h-9l-5 4.500V16H4z"/><path d="M8 8.500h8M8 11.800h5"/>',
 auto:'<path d="M3 17v-4l2-5.500h11L20 12l1.500 1v4zM5 12h14M12 7.500V12"/><circle cx="7" cy="17.500" r="2"/><circle cx="17" cy="17.500" r="2"/>',
 werkzeug:'<path d="M14.500 6.500a4.500 4.500 0 0 1 6-3l-3 3 1 2 2 1 2-3a4.500 4.500 0 0 1-6 5L8 20.500a2 2 0 0 1-3.500-3.500L14 9z"/>',
 tuer:'<path d="M6 21V3h12v18M3 21h18M14.500 12v.01"/>',
 baum:'<path d="M12 21v-8M12 16l3-2M12 3a5 5 0 0 0-4.500 6A3.800 3.800 0 0 0 8 16h8a3.800 3.800 0 0 0 .500-7A5 5 0 0 0 12 3z"/>',
 ort:'<path d="M12 21.500S5 15 5 9.500a7 7 0 0 1 14 0C19 15 12 21.500 12 21.500z"/><circle cx="12" cy="9.500" r="2.500"/>',
 mond:'<path d="M20 14.500A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10.500z"/>',
 hemd:'<path d="M8 3L3 6l2 4 2-1v12h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
 quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 .900-1 1.700M12 16.800v.01"/>',
 spiel:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',pause:'<path d="M7 4h3.500v16H7zM13.500 4H17v16h-3.500z" fill="currentColor"/>',neu:'<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500"/>'
};
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

/* ---------- Szenen zeichnen (SVG, Farben kommen aus dem Design und schalten mit um) ---------- */
const farb=c=>`var(--${c})`;
const PILLE_W=s=>s.length*7.1+26;
function element(e,q){
  const a=klemm(q*1.6), t=e[0], o=a<1?` opacity="${a.toFixed(3)}"`:"";
  if(t==="T")return`<text x="${e[1]}" y="${e[2]}" fill="${farb(e[4])}" font-size="${e[5]}" font-weight="${e[6]}" text-anchor="middle" dominant-baseline="central"${o}>${esc(e[3])}</text>`;
  if(t==="L")return`<text x="${e[1]}" y="${e[2]}" fill="${farb(e[4])}" font-size="${e[5]}" font-weight="600" dominant-baseline="central"${o}>${esc(e[3])}</text>`;
  if(t==="P"){const w=PILLE_W(e[3]),f=farb(e[4]);return`<g${o} class="pille"><rect x="${e[1]-w/2}" y="${e[2]-13}" width="${w}" height="26" rx="13" style="fill:var(--flaeche2);stroke:${f}" stroke-width="1.2"/><text x="${e[1]}" y="${e[2]+.5}" fill="${f}" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">${esc(e[3])}</text></g>`}
  if(t==="I"){const g=e[4]*(.8+.2*a);return`<g${o} transform="translate(${e[1]-g/2} ${e[2]-g/2}) scale(${g/24})" fill="none" stroke="${farb(e[5])}" stroke-width="${e[4]>60?1.2:1.6}" stroke-linecap="round" stroke-linejoin="round" color="${farb(e[5])}">${ICON[e[3]]}</g>`}
  if(t==="A"){const[,x1,y1,x2,y2,c]=e,l=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/l,uy=(y2-y1)/l,zx=x1+(x2-x1)*a,zy=y1+(y2-y1)*a;
    return`<path${o} d="M${x1} ${y1}L${zx} ${zy}M${zx-ux*9-uy*6} ${zy-uy*9+ux*6}L${zx} ${zy}L${zx-ux*9+uy*6} ${zy-uy*9-ux*6}" fill="none" stroke="${farb(c)}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`}
  if(t==="B"){const w=e[3]*klemm(q);return`<rect x="${e[1]}" y="${e[2]}" width="${w}" height="${e[4]}" rx="${Math.min(5,e[4]/2)}" fill="${farb(e[5])}" opacity="${e[6]}"/>`}
  if(t==="K")return`<rect${o} x="${e[1]}" y="${e[2]}" width="${e[3]}" height="${e[4]}" rx="12" fill="none" stroke="${farb(e[5])}" stroke-width="1.6"/>`;
  if(t==="O")return`<circle${o} cx="${e[1]}" cy="${e[2]}" r="${e[3]}" fill="${farb(e[4])}"/>`;
  if(t==="N")return`<text${o} x="${e[1]}" y="${e[2]}" fill="${farb(e[6])}" font-size="${e[7]}" font-weight="700" text-anchor="middle" dominant-baseline="central" style="font-family:var(--mono)">${e[4]}${Math.round(e[3]*klemm(q)).toLocaleString("de-DE")}${e[5]}</text>`;
  return""}
function szene(l,s,p){ // p: Fortschritt im Schritt 0..1; Elemente erscheinen nacheinander
  const b=l.schritte[s].bild,n=b.length;
  return b.map((e,i)=>element(e,(p-(i/n)*.42)/.16)).join("")}
const bildSvg=(l,s,p,id="")=>`<svg class="szene" ${id} viewBox="0 0 360 280" role="img" aria-label="${esc(bildText(l,s))}">${szene(l,s,p)}</svg>`;
const bildText=(l,s)=>"Bild: "+l.schritte[s].bild.filter(e=>"TLP".includes(e[0])).map(e=>e[3]).filter(Boolean).join(", ");

/* ---------- Meldung ---------- */
let mzeit;
function melde(t,knopf,fn){clearTimeout(mzeit);const m=$("#meldung");m.innerHTML=`<div class="meldung"><span>${esc(t)}</span>${knopf?`<button type="button">${esc(knopf)}</button>`:""}</div>`;
  if(knopf)m.querySelector("button").onclick=()=>{m.innerHTML="";fn()};mzeit=setTimeout(()=>m.innerHTML="",knopf?9000:4500)}

/* ---------- Drucken, Speichern, Kopieren ---------- */
const dlBereit=ARTEFAKT&&window.claude.use?Promise.resolve(window.claude.use("downloads")).catch(()=>null):Promise.resolve(null);
const DRUCK_CSS=`.dk{font:11pt/1.45 Arial,sans-serif;color:#000}.dk h1{font-size:18pt;margin:0 0 4pt}.dk h2{font-size:13pt;margin:14pt 0 4pt;break-after:avoid}.dk p{margin:3pt 0}.dk table{width:100%;border-collapse:collapse}.dk th,.dk td{border:1px solid #777;padding:4pt 5pt;font-size:10pt;text-align:left;vertical-align:top;color:#000}.dk tr{break-inside:avoid}.dk .leer td{height:26pt}.dk .kb{list-style:none;padding:0}.dk .kb li{padding:4pt 0}.dk pre{white-space:pre-wrap;font:11pt/1.6 Arial,sans-serif}.dk small{color:#333}`;
async function speichere(name,data,typ){
  if(ARTEFAKT){const d=await dlBereit;if(!d){melde("Speichern geht hier nicht. Nutze „Text kopieren“.");return}
    try{await d.save({filename:name,data});melde("Datei gespeichert.")}catch(e){if(e&&e.code!=="declined")melde("Speichern hat nicht geklappt. Nutze „Text kopieren“.")}return}
  const u=URL.createObjectURL(new Blob([data],{type:typ})),a=document.createElement("a");a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}
function drucke(titel,html,name){
  const inhalt=`<div class="dk">${html}</div>`;
  if(ARTEFAKT){speichere(name+".html",`<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(titel)}</title><style>body{margin:20px}@media print{body{margin:0}}${DRUCK_CSS}</style></head><body>${inhalt}</body></html>`,"text/html");return}
  $("#druck").innerHTML=`<style>${DRUCK_CSS}</style>${inhalt}`;const alt=document.title;document.title=name;
  addEventListener("afterprint",()=>{document.title=alt},{once:true});window.print()}
async function kopiere(t){try{await navigator.clipboard.writeText(t);melde("Text kopiert.")}catch(e){melde("Kopieren hat nicht geklappt.")}}
const DRUCK_WORT=ARTEFAKT?"Zum Drucken speichern":"Drucken oder als PDF";

/* ---------- Rechnen: Pflegegrad ---------- */
const stufe=(summe,g)=>g.filter(x=>summe>=x).length;
function proTag(a){return a&&a.n>0?(a.e==="t"?a.n:a.e==="w"?a.n/7:a.n/30):0}
function modulSumme(m,ant){
  let sum=0,offen=0;
  for(const f of m.fragen||[]){const[id,,,w,art]=f;
    if(art==="ink"&&!ant["i"+id])continue;
    const v=ant[id];if(v===undefined){offen++;continue}
    sum+=(w||m.werte||[0,1,2,3])[v]}
  if(m.extra&&ant[m.extra[0]]!==undefined)sum+=m.extra[4][ant[m.extra[0]]];
  if(m.id===5){
    const tag=g=>m.haeufig.find(x=>x.g===g).f.reduce((s,f)=>s+proTag(ant[f[0]]),0), a=tag("a"), b=tag("b"), E=1e-9;
    sum+=a<1-E?0:a<=3+E?1:a<=8+E?2:3;
    sum+=b*7<1-E?0:b<1-E?1:b<3-E?2:3;
    let c=0;const w={"5.12":[60,8.6,2],"5.13":[0,4.3,1],"5.14":[0,4.3,1],"5.15":[0,8.6,2]};
    for(const k in w){const x=ant[k];if(x&&x.n>0)c+=k==="5.12"&&x.e==="t"?60:x.n*w[k][x.e==="m"?2:1]}
    sum+=c>=60?6:c>=12.9-E?3:c>=8.6-E?2:c>=4.3-E?1:0}
  return{sum,offen}}
function rechne(ant,jahr){
  const st={},pkt={};let offen=0;
  for(const m of MODULE){const r=modulSumme(m,ant);offen+=r.offen;st[m.id]=stufe(r.sum,STUFEN[jahr][m.id])}
  for(const i of[1,4,5,6])pkt[i]=GEWICHT[i]*st[i]/4;
  pkt[2]=GEWICHT[23]*st[2]/4;pkt[3]=GEWICHT[23]*st[3]/4;
  const ges=pkt[1]+Math.max(pkt[2],pkt[3])+pkt[4]+pkt[5]+pkt[6];
  return{ges,pg:stufe(ges,SCHWELLEN[jahr]),pkt,offen}}

/* ---------- Bausteine ---------- */
const farbe=f=>`style="--akz:var(--${f})"`;
const titel=(k,h,p)=>`<div class="titelblock"><span class="klein" style="color:var(--akz)">${k}</span><h1>${h}</h1>${p?`<p>${p}</p>`:""}</div>`;
const zurueck=(h,t)=>`<a class="zurueck" href="#${h}">← ${t}</a>`;
const quellen=(q,offen)=>`<div class="quellen"><b>Quellen</b> (geprüft am ${STAND_DATUM})<ul>${q.map(k=>QUELLEN[k]).map(x=>`<li><a href="${x.u}" target="_blank" rel="noopener">${esc(x.n)}</a>, ${esc(x.s)}</li>`).join("")}</ul></div>`;
const WERKZEUGE=[
 ["einschaetzung","Pflegegrad einschätzen","Alle Fragen der sechs Bereiche durchgehen. Mit Ergebnis für 2026 und 2027. Unverbindlich.","stufen","blau"],
 ["tagebuch","Pflegetagebuch","Aufschreiben, wobei du hilfst. Zum Ausdrucken für den Besuch des Medizinischen Dienstes.","buch","gruen"],
 ["listen","Checklisten & Briefe","Abhaken, nichts vergessen. Mit Musterbriefen für Antrag und Widerspruch.","haken","violett"],
 ["geld","Geld-Übersicht","Pflegegrad wählen und sehen, was dir zusteht. Mit Rechner für die Kombination.","euro","gold"],
 ["hilfe","Hilfe & Quellen","Kostenlose Beratung, wichtige Telefonnummern und alle Quellen.","telefon","rot"]];
const bereich=l=>BEREICHE.find(b=>b.id===l.b);
const gesehen=b=>LEKTIONEN.filter(l=>l.b===b&&S.gesehen[l.nr]).length;

/* ---------- Seiten ---------- */
function reformHinweis(){
  const d=heute();
  if(d<="2026-12-31")return`<div class="hinweis" ${farbe("gold")}><b>Wichtig bis zum 31. Dezember 2026</b><p>Ab 2027 braucht man für die Pflegegrade 1 bis 3 mehr Punkte. Entscheidend ist der Tag des Antrags. Wer noch 2026 einen Antrag stellt, wird nach den bisherigen Grenzen eingestuft. Ein kurzer Satz an die Pflegekasse reicht.</p><p><a href="#listen">Zum Musterbrief</a> · <a href="#l3">Neue Grenzen ansehen</a></p></div>`;
  return`<div class="hinweis" ${farbe("gold")}><b>Seit 1. Januar 2027 gelten neue Regeln</b><p>Neue Punktgrenzen, Entlastungsbetrag pro Vierteljahr, weniger Verbrauchsmittel. Bestehende Pflegegrade sind geschützt.</p><p><a href="#l13">Die Reform in fünf Schritten</a></p></div>`}
function sStart(){
  return`${titel("Für pflegende Angehörige","Du pflegst. Wir erklären.","Pflegegrad, Antrag, Geld und Entlastung in einfacher Sprache. Dazu Werkzeuge, die dir Arbeit abnehmen.")}
  ${reformHinweis()}
  <h2 class="zw">Werkzeuge</h2><div class="bento">${WERKZEUGE.map(([h,n,t,i,f],k)=>`<a class="kachel${k===4?" breit":""}" href="#${h}" ${farbe(f)}>${icon(i)}<h3>${esc(n)}</h3><p>${esc(t)}</p></a>`).join("")}</div>
  <h2 class="zw">Lernen</h2><div class="bento drei">${BEREICHE.map(b=>{const n=LEKTIONEN.filter(l=>l.b===b.id).length,g=gesehen(b.id);return`<a class="kachel" href="#b${b.id}" ${farbe(b.farbe)}>${icon(b.icon)}<h3>${esc(b.name)}</h3><p>${esc(b.kurz)}</p><span class="balken"><i><b style="width:${100*g/n}%"></b></i>${g}/${n}</span></a>`}).join("")}
  <a class="kachel breit" href="#quiz" ${farbe("gold")}>${icon("quiz")}<h3>Quiz</h3><p>Zehn Fragen, jedes Mal neu gemischt. Mit Bildern und kleinen Rechenaufgaben.</p><span class="balken">${S.best===null?"noch nicht gespielt":"Bestwert: "+S.best+" von 10"}</span></a></div>`}
function sBereich(id){const b=BEREICHE.find(x=>x.id===id);
  return`${zurueck("start","Startseite")}${titel("Bereich "+id,esc(b.name),esc(b.kurz))}<div class="karten">${LEKTIONEN.filter(l=>l.b===id).map(l=>`<a class="karte" href="#l${l.nr}"><span class="klein"><span>Lektion ${l.nr}</span>${S.gesehen[l.nr]?'<span class="haken">✓ gesehen</span>':""}</span><b>${esc(l.titel)}</b></a>`).join("")}</div>`}

/* Lektion mit Steuerung wie bei einem Video */
let spieler=null;
function sLektion(nr){const l=LEKTIONEN[nr-1],b=bereich(l),v=LEKTIONEN[nr-2],n=LEKTIONEN[nr];
  return`<div class="lektion">${zurueck("b"+b.id,esc(b.name))}${titel("Lektion "+nr,esc(l.titel))}
  <div class="buehne"><div id="szene"></div></div>
  <div class="steuer"><div class="reihe"><button class="rund haupt" id="spiel" type="button"></button><button class="rund" id="neustart" type="button" aria-label="Von vorn">${icon("neu")}</button><input type="range" id="zeit" min="0" max="1000" value="0" aria-label="Spulen"></div>
  <div class="reihe">${l.schritte.map((s,i)=>`<button class="chip" type="button" data-schritt="${i}" aria-label="Schritt ${i+1}">${i+1}</button>`).join("")}<span class="tempo">${[[.5,"½×"],[1,"1×"],[2,"2×"]].map(([t,s])=>`<button class="chip" type="button" data-tempo="${t}" aria-label="Geschwindigkeit ${s}">${s}</button>`).join("")}</span></div></div>
  <div class="block erkl"><span class="klein" id="snr"></span><h2 id="stitel"></h2><p id="stext"></p></div>
  <div class="block merk"><span class="klein">Merksatz</span><p>${esc(l.merksatz)}</p></div>
  <div class="boxen">${[["was","Was ist das?","blau"],["so","So geht’s","gruen"],["bedeutet","Was bedeutet es?","gold"],["tipp","Tipp","rot"]].map(([k,t,f])=>`<div class="box" style="--f:var(--${f})"><span class="klein">${t}</span><p>${esc(l.boxen[k])}</p></div>`).join("")}</div>
  ${quellen(l.q)}
  <div class="weiter">${v?`<a href="#l${v.nr}">← ${esc(v.titel)}</a>`:'<a href="#start">← Startseite</a>'}${n?`<a href="#l${n.nr}">${esc(n.titel)} →</a>`:'<a href="#quiz">Zum Quiz →</a>'}</div></div>`}
function starteLektion(nr){
  const l=LEKTIONEN[nr-1],D=l.schritte.map(s=>Math.max(6,s.text.split(" ").length*.4)),G=D.reduce((a,b)=>a+b,0),ab=D.map((_,i)=>D.slice(0,i).reduce((a,b)=>a+b,0));
  let t=0,laeuft=!RUHIG,tempo=1,letzt=0,alt=-1,raf;
  const wo=()=>{let i=D.length-1;while(i>0&&t<ab[i]-1e-6)i--;return i};
  function mal(){const s=wo(),p=klemm((t-ab[s])/D[s]);
    if(s!==alt||p<.62||mal.voll!==s){$("#szene").innerHTML=bildSvg(l,s,RUHIG?1:p);mal.voll=p>=.62?s:-1}
    if(s!==alt){alt=s;$("#snr").textContent=`Schritt ${s+1} / ${D.length}`;$("#stitel").textContent=l.schritte[s].titel;$("#stext").textContent=l.schritte[s].text;$$("[data-schritt]").forEach((b,i)=>b.setAttribute("aria-pressed",i===s));
      if(s===D.length-1&&!S.gesehen[nr]){S.gesehen[nr]=1;sichern();leiste()}}
    $("#zeit").value=1000*t/G}
  const knopf=()=>{const b=$("#spiel");b.innerHTML=icon(laeuft?"pause":"spiel");b.setAttribute("aria-label",laeuft?"Pause":"Abspielen")};
  function takt(z){if(!$("#szene"))return;const d=letzt?Math.min(.1,(z-letzt)/1000):0;letzt=z;
    if(laeuft){t=Math.min(G,t+d*tempo);mal();if(t>=G){laeuft=false;knopf()}}raf=requestAnimationFrame(takt)}
  $("#spiel").onclick=()=>{if(t>=G)t=0;laeuft=!laeuft;knopf();mal()};
  $("#neustart").onclick=()=>{t=0;alt=-1;laeuft=true;knopf();mal()};
  $("#zeit").oninput=e=>{t=G*e.target.value/1000;mal.voll=-1;mal()};
  $$("[data-schritt]").forEach((b,i)=>b.onclick=()=>{t=ab[i]+(RUHIG||!laeuft?D[i]*.7:0);mal.voll=-1;mal()});
  const tp=()=>$$("[data-tempo]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.tempo===tempo));
  $$("[data-tempo]").forEach(b=>b.onclick=()=>{tempo=+b.dataset.tempo;tp()});
  tp();knopf();mal();raf=requestAnimationFrame(takt);
  spieler={stopp:()=>cancelAnimationFrame(raf),zeige:(i,p=1)=>{laeuft=false;t=ab[i]+D[i]*Math.min(p,.999);mal.voll=-1;mal()}}}

/* Einschätzung */
let mod=0;
const beantwortet=m=>{const{offen}=modulSumme(m,S.ant);return offen===0};
function fWahl(id,t,h,opt,klasse=""){return`<fieldset class="frage"><legend>${esc(t)}${h?`<small>${esc(h)}</small>`:""}</legend><div class="wahl ${klasse}">${opt.map((o,i)=>`<label><input type="radio" name="f${id}" data-f="${id}" value="${i}" ${S.ant[id]===i?"checked":""}>${esc(o)}</label>`).join("")}</div></fieldset>`}
function sEinsch(){
  const m=MODULE[mod],kopfz=`${zurueck("start","Startseite")}${titel("Werkzeug","Pflegegrad einschätzen","Grobe Orientierung für Erwachsene. Das Ergebnis ist unverbindlich.")}
  <div class="hinweis" ${farbe("rot")}><b>Unverbindlich</b><p>Diese Einschätzung ersetzt kein Gutachten. Nur der Medizinische Dienst begutachtet und nur die Pflegekasse entscheidet. Deine Antworten bleiben auf diesem Gerät.</p></div>
  <div class="module" role="group" aria-label="Bereiche">${MODULE.map((x,i)=>`<button type="button" class="chip ${beantwortet(x)&&x.id!==5?"fertig":""}" data-mod="${i}" aria-pressed="${i===mod}">${x.id} ${esc(x.name)}${beantwortet(x)?" ✓":""}</button>`).join("")}<button type="button" class="chip" data-mod="6" aria-pressed="${mod===6}">Ergebnis</button></div>`;
  if(mod===6)return kopfz+ergebnis();
  let h=`<h2 class="zw" style="margin-top:8px">${m.id}. ${esc(m.name)}</h2><p class="grau" style="margin-bottom:14px">${esc(m.hilfe)}</p>`;
  if(m.haeufig)for(const g of m.haeufig)for(const[id,t,hi]of g.f){const a=S.ant[id]||{n:0,e:g.g==="a"?"t":g.g==="b"?"w":"m"},e=g.g==="c"&&id!=="5.12"?[["w","mal pro Woche"],["m","mal im Monat"]]:[["t","mal am Tag"],["w","mal pro Woche"],["m","mal im Monat"]];
    h+=`<fieldset class="frage"><legend>${esc(t)}${hi?`<small>${esc(hi)}</small>`:""}</legend><div class="menge"><input type="number" id="n${id}" inputmode="numeric" min="0" max="50" value="${+a.n||0}" data-n="${id}" aria-label="Wie oft ist Hilfe nötig?"><select id="e${id}" data-e="${id}" aria-label="Zeitraum">${e.map(([k,s])=>`<option value="${k}" ${a.e===k?"selected":""}>${s}</option>`).join("")}</select></div></fieldset>`}
  for(const[id,t,hi,,art]of m.fragen){
    if(art==="ink"){h+=`<label class="ja"><input type="checkbox" data-ink="${id}" ${S.ant["i"+id]?"checked":""}><span>${id==="4.11"?"Überwiegend oder ganz urin-inkontinent, oder Katheter / Urostoma":"Überwiegend oder ganz stuhl-inkontinent, oder Stoma"}</span></label>`;if(!S.ant["i"+id])continue}
    h+=fWahl(id,t,hi,m.opt)}
  if(m.extra)h+=fWahl(m.extra[0],m.extra[1],m.extra[2],m.extra[3],"drei");
  h+=`<div class="weiter"><button type="button" data-mod="${Math.max(0,mod-1)}" ${mod?"":"disabled"}>← Zurück</button><button type="button" class="haupt" data-mod="${mod+1}">${mod<5?"Weiter: "+esc(MODULE[mod+1].name):"Zum Ergebnis"} →</button></div>`;
  return kopfz+h}
function ergebnis(){
  const r={2026:rechne(S.ant,2026),2027:rechne(S.ant,2027)},offen=r[2026].offen;
  if(!Object.keys(S.ant).length)return`<div class="block"><h2>Noch keine Antworten</h2><p>Gehe zuerst die sechs Bereiche durch. Das dauert etwa zehn Minuten.</p><div class="knoepfe"><button type="button" class="knopf" data-mod="0">Mit Bereich 1 beginnen</button></div></div>`;
  const karte=j=>{const x=r[j],S_=SCHWELLEN[j],nx=S_[x.pg];return`<div class="erg" ${farbe(j===JAHR()?"gruen":"gold")}><span class="klein">${j===2026?"Antrag bis 31.12.2026":"Antrag ab 1.1.2027"}</span><strong>${x.pg?"eher Pflegegrad "+x.pg:"eher kein Pflegegrad"}</strong><span>${zahl(x.ges)} von 100 Punkten</span>
    <div class="skala"><b style="width:${x.ges}%"></b>${S_.map(v=>`<i style="left:${v}%"></i><span style="left:${v}%">${zahl(v)}</span>`).join("")}</div>
    <span class="grau">${x.pg===5?"Höchster Pflegegrad.":`Bis Pflegegrad ${x.pg+1} fehlen ${zahl(nx-x.ges)} Punkte.`}</span></div>`};
  const p=r[JAHR()].pkt;
  return`<h2 class="zw" style="margin-top:8px">Deine grobe Einschätzung</h2>${offen?`<div class="hinweis" ${farbe("gold")}><b>${offen} ${offen===1?"Frage ist":"Fragen sind"} noch offen</b><p>Offene Fragen zählen hier als „selbstständig“. Das Ergebnis kann deshalb zu niedrig sein.</p></div>`:""}
  <div class="ergebnis">${[2026,2027].map(karte).join("")}</div>
  <div class="block"><h2>So setzen sich die Punkte zusammen</h2><p class="grau">Rechnung nach den Regeln für ${JAHR()}.</p>${[[1,"Mobilität",10],[2,"Denken und Verstehen",15],[3,"Verhalten und Psyche",15],[4,"Selbstversorgung",40],[5,"Krankheit und Behandlung",20],[6,"Alltag und Kontakte",15]].map(([i,n,mx])=>{const aus=(i===2&&p[2]<p[3])||(i===3&&p[3]<=p[2]);return`<div><div style="display:flex;justify-content:space-between;gap:10px"><span>${n}${aus?' <small class="grau">(zählt nicht mit)</small>':""}</span><b class="mono" style="flex:none">${zahl(p[i])} / ${mx}</b></div><span class="balken"><i><b style="width:${100*p[i]/mx}%;${aus?"opacity:.3":""}"></b></i></span></div>`}).join("")}<p class="grau">Bei „Denken“ und „Verhalten“ zählt nur der höhere Wert.</p></div>
  <div class="block"><h2>Gut zu wissen</h2><ul style="margin:0;padding-left:20px"><li>Knapp darunter? Dann lohnt sich ein Antrag oft trotzdem. Die Fachkraft kann anders bewerten als du.</li><li>Wer schon einen Pflegegrad hat, verliert ihn nicht allein wegen der neuen Grenzen.</li><li>Sind beide Arme und beide Beine nicht mehr zu gebrauchen, ist Pflegegrad 5 auch mit weniger Punkten möglich.</li><li>Für Kinder gelten eigene Regeln. Dieses Werkzeug passt dafür nicht.</li><li>Lass dich kostenlos beraten: <a href="#hilfe">Pflegestützpunkt und Telefonnummern</a>.</li></ul></div>
  <div class="knoepfe"><button type="button" class="knopf" id="eDruck">${DRUCK_WORT}</button><a class="knopf leise" href="#tagebuch">Zum Pflegetagebuch</a><button type="button" class="knopf rot" id="eLoesch">Antworten löschen</button></div>${quellen(["punkte","pnog","ratgeber"])}`}
function druckEinsch(){
  const ant=S.ant,z=[];
  for(const m of MODULE){z.push(`<h2>${m.id}. ${esc(m.name)}</h2><table>`);
    if(m.haeufig)for(const g of m.haeufig)for(const[id,t]of g.f){const a=ant[id];if(a&&a.n>0)z.push(`<tr><td>${esc(t)}</td><td>${a.n}-mal ${({t:"am Tag",w:"pro Woche",m:"im Monat"})[a.e]}</td></tr>`)}
    for(const[id,t,,,art]of m.fragen){if(art==="ink"&&!ant["i"+id])continue;z.push(`<tr><td style="width:55%">${esc(t)}</td><td>${ant[id]===undefined?"offen":esc(m.opt[ant[id]])}</td></tr>`)}
    if(m.extra&&ant[m.extra[0]])z.push(`<tr><td>${m.extra[1]}</td><td>${m.extra[3][ant[m.extra[0]]]}</td></tr>`);z.push("</table>")}
  const f=j=>{const r=rechne(ant,j);return`${r.pg?"eher Pflegegrad "+r.pg:"eher kein Pflegegrad"} (${zahl(r.ges)} Punkte)`};
  drucke("Einschätzung Pflegegrad",`<h1>Eigene Einschätzung zum Pflegegrad</h1><p><b>Unverbindlich.</b> Ersetzt kein Gutachten. Erstellt am ${new Date().toLocaleDateString("de-DE")} mit dem Pflege-Kompass.</p><p>Antrag bis 31.12.2026: ${f(2026)}<br>Antrag ab 1.1.2027: ${f(2027)}</p>${z.join("")}`,"Pflegegrad-Einschaetzung")}

/* Tagebuch */
let bearbeite=null;
const tbSort=()=>[...S.tb].sort((a,b)=>(a.d+a.u).localeCompare(b.d+b.u));
function sTagebuch(){
  const e=S.entwurf||{},tage={};for(const x of tbSort().reverse())(tage[x.d]??=[]).push(x);
  const n=Object.keys(tage).length,nacht=S.tb.filter(x=>x.b===8||(x.u&&(x.u>="22:00"||x.u<"06:00"))).length;
  return`${zurueck("start","Startseite")}${titel("Werkzeug","Pflegetagebuch","Schreibe ein bis zwei Wochen lang auf, wobei du hilfst. Zum Besuch des Medizinischen Dienstes druckst du es aus.")}
  <form class="block" id="tbForm"><h2>${bearbeite?"Eintrag ändern":"Neuer Eintrag"}</h2><span>Wobei hast du geholfen?</span>
  <div class="schnell">${TB_BEREICH.map(([t,i],k)=>`<button type="button" data-tb="${k}" aria-pressed="${e.b===k}">${icon(i)}<span>${esc(t)}</span></button>`).join("")}</div>
  <div class="felder"><label class="feld">Wie hast du geholfen?<select id="tbH">${TB_HILFE.map((t,i)=>`<option value="${i}" ${(e.h??2)===i?"selected":""}>${esc(t)}</option>`).join("")}</select></label>
  <label class="feld">Dauer in Minuten<input id="tbM" type="number" inputmode="numeric" min="0" max="1440" placeholder="zum Beispiel 15" value="${esc(e.m||"")}"></label>
  <label class="feld">Tag <small>leer = heute</small><input id="tbD" type="date" value="${esc(e.d||"")}"></label>
  <label class="feld">Uhrzeit <small>leer = jetzt</small><input id="tbU" type="time" value="${esc(e.u||"")}"></label>
  <label class="feld ganz">Was genau? Was war schwierig?<textarea id="tbN" placeholder="Zum Beispiel: Knöpfe gehen nicht. Musste zweimal erinnern.">${esc(e.n||"")}</textarea></label></div>
  <div class="knoepfe" style="margin-top:4px"><button class="knopf" type="submit">${bearbeite?"Änderung speichern":"Eintrag speichern"}</button>${bearbeite?'<button class="knopf leise" type="button" id="tbAbbr">Abbrechen</button>':""}</div></form>
  <h2 class="zw">Deine Einträge</h2>${S.tb.length?`<p class="grau">${S.tb.length} ${S.tb.length===1?"Eintrag":"Einträge"} an ${n} ${n===1?"Tag":"Tagen"}, davon ${nacht} in der Nacht (22 bis 6 Uhr).</p>`:'<p class="grau">Noch nichts eingetragen. Tippe oben auf einen Bereich und speichere den ersten Eintrag.</p>'}
  ${Object.entries(tage).map(([d,x])=>`<div class="block"><h2 style="font-size:17px">${esc(tagName(d))}</h2>${x.map(z=>`<div class="eintrag"><time>${esc(z.u||"–")}</time><div><b>${esc(TB_BEREICH[z.b][0])}</b><p class="grau">${esc(TB_HILFE[z.h])}${z.m?`, ${z.m} Min.`:""}</p>${z.n?`<p>${esc(z.n)}</p>`:""}</div><div class="kn"><button type="button" class="mini" data-aend="${esc(z.id)}">Ändern</button><button type="button" class="mini" data-loe="${esc(z.id)}">Löschen</button></div></div>`).join("")}</div>`).join("")}
  <div class="block"><h2>Ausdrucken</h2><label class="feld">Name für den Ausdruck <small>freiwillig</small><input id="tbName" type="text" autocomplete="off" value="${esc(S.tbName)}"></label>
  <div class="knoepfe" style="margin-top:4px"><button type="button" class="knopf" id="tbDruck" ${S.tb.length?"":"disabled style=opacity:.5"}>${DRUCK_WORT}</button><button type="button" class="knopf leise" id="tbLeer">Leere Vorlage</button><button type="button" class="knopf leise" id="tbKopie" ${S.tb.length?"":"disabled style=opacity:.5"}>Text kopieren</button></div>
  ${ARTEFAKT?'<p class="grau">Es wird eine Datei gespeichert. Öffne sie und drucke sie von dort.</p>':""}</div>
  ${datenBlock()}`}
function tbEntwurf(){const e=S.entwurf||{};S.entwurf={...e,h:+$("#tbH").value,m:$("#tbM").value,d:$("#tbD").value,u:$("#tbU").value,n:$("#tbN").value};sichern()}
function tbSpeichern(ev){ev.preventDefault();tbEntwurf();const e=S.entwurf;
  if(e.b===undefined){melde("Bitte zuerst einen Bereich antippen.");$(".schnell button").focus();return}
  const x={id:bearbeite||Date.now().toString(36)+Math.random().toString(36).slice(2,6),d:e.d||heute(),u:e.u||(e.d&&e.d!==heute()?"":uhr()),b:e.b,h:e.h,m:klemm(Math.round(+e.m||0),0,1440),n:e.n.trim()};
  if(bearbeite)S.tb=S.tb.map(y=>y.id===bearbeite?x:y);else S.tb.push(x);
  bearbeite=null;S.entwurf=null;sichern();zeichne(false);melde(speicherOk?"Eintrag gespeichert.":"Achtung: Dieser Browser speichert nicht. Bitte ausdrucken oder kopieren.")}
const tbKopf=()=>`<h1>Pflegetagebuch</h1><p>Name: ${S.tbName?esc(S.tbName):"______________________________"}</p>`;
function druckTagebuch(){let d="";const t={};for(const x of tbSort())(t[x.d]??=[]).push(x);
  for(const k in t)d+=`<h2>${esc(tagName(k))}</h2><table><tr><th style="width:12%">Uhrzeit</th><th style="width:24%">Bereich</th><th style="width:20%">Art der Hilfe</th><th style="width:10%">Minuten</th><th>Was genau?</th></tr>${t[k].map(x=>`<tr><td>${esc(x.u)}</td><td>${esc(TB_BEREICH[x.b][0])}</td><td>${esc(TB_HILFE[x.h])}</td><td>${x.m||""}</td><td>${esc(x.n)}</td></tr>`).join("")}</table>`;
  drucke("Pflegetagebuch",tbKopf()+d+`<p><small>Erstellt mit dem Pflege-Kompass am ${new Date().toLocaleDateString("de-DE")}</small></p>`,"Pflegetagebuch")}
function druckLeer(){drucke("Pflegetagebuch leer",tbKopf()+`<p>Datum: ____________________</p><p><small>Art der Hilfe: E = erinnert, D = dabei geblieben, T = teilweise geholfen, G = ganz übernommen</small></p><table><tr><th style="width:13%">Uhrzeit</th><th style="width:25%">Bereich</th><th style="width:9%">Hilfe</th><th style="width:11%">Minuten</th><th>Was genau? Was war schwierig?</th></tr>${Array(18).fill('<tr class="leer"><td></td><td></td><td></td><td></td><td></td></tr>').join("")}</table>`,"Pflegetagebuch-Vorlage")}
const tbText=()=>"Pflegetagebuch"+(S.tbName?" von "+S.tbName:"")+"\n"+tbSort().map(x=>`${x.d.split("-").reverse().join(".")} ${x.u} | ${TB_BEREICH[x.b][0]} | ${TB_HILFE[x.h]}${x.m?" | "+x.m+" Min.":""}${x.n?" | "+x.n:""}`).join("\n");

/* Eigene Daten: sichern, laden, löschen */
const datenBlock=()=>`<details><summary>Meine Daten sichern oder löschen</summary><p>Alles, was du hier einträgst, bleibt nur in diesem Browser auf diesem Gerät. Niemand sonst kann es sehen, auch wir nicht. Löschst du die Browserdaten, ist es weg. Mach darum ab und zu eine Sicherung. Auf einem gemeinsamen Gerät können andere deine Einträge sehen.</p>
  <div class="knoepfe"><button type="button" class="knopf leise" id="dSich">Sicherung speichern</button><button type="button" class="knopf leise" id="dLad">Sicherung laden</button><button type="button" class="knopf rot" id="dLoe">Alles löschen</button></div><input type="file" id="dDatei" accept=".json,application/json" hidden></details>`;
function bindeDaten(){if(!$("#dSich"))return;
  $("#dSich").onclick=()=>speichere("Pflege-Kompass-Sicherung-"+heute()+".json",JSON.stringify({app:"pflege-kompass",daten:S},null,1),"application/json");
  $("#dLad").onclick=()=>$("#dDatei").click();
  $("#dDatei").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const o=JSON.parse(await f.text());if(o.app!=="pflege-kompass")throw 0;const alt=S;S=pruefe(o.daten);sichern();setzeThema(S.thema);zeichne(false);melde("Sicherung geladen.","Rückgängig",()=>{S=alt;sichern();setzeThema(S.thema);zeichne(false)})}catch(x){melde("Das ist keine Sicherung vom Pflege-Kompass.")}};
  $("#dLoe").onclick=()=>{const alt=S,th=S.thema;S=LEER();S.thema=th;bearbeite=null;sichern();zeichne(false);melde("Alles gelöscht.","Rückgängig",()=>{S=alt;sichern();zeichne(false)})}}

/* Checklisten */
const punkte=l=>[...l.p.map((t,i)=>({id:l.id+i,t})),...(S.eigene[l.id]||[]).map(x=>({...x,eigen:1}))];
let offen=null;
function sListen(){
  return`${zurueck("start","Startseite")}${titel("Werkzeug","Checklisten & Briefe","Tippe auf eine Liste. Deine Haken bleiben gespeichert. Du kannst eigene Punkte hinzufügen.")}
  ${LISTEN.map(l=>{const p=punkte(l),n=p.filter(x=>S.haken[x.id]).length;return`<details data-liste="${l.id}" ${offen===l.id?"open":""} ${farbe(l.farbe)}><summary><span style="flex:1">${esc(l.name)}</span><span class="klein">${n}/${p.length}</span></summary><div class="liste">${p.map(x=>`<div class="z"><label><input type="checkbox" data-h="${esc(x.id)}" ${S.haken[x.id]?"checked":""}><span>${esc(x.t)}</span></label>${x.eigen?`<button type="button" class="mini" data-weg="${esc(x.id)}" aria-label="Punkt löschen: ${esc(x.t)}">Löschen</button>`:""}</div>`).join("")}</div>${l.hinweis?`<p style="margin-top:12px">${esc(l.hinweis)}</p>`:""}
  <form data-neu="${l.id}" style="display:flex;gap:8px;margin-top:12px"><input type="text" id="neu-${l.id}" placeholder="Eigener Punkt" aria-label="Eigener Punkt"><button class="knopf" type="submit">Hinzufügen</button></form>
  <div class="knoepfe"><button type="button" class="knopf leise" data-ldruck="${l.id}">${DRUCK_WORT}</button><button type="button" class="knopf leise" data-lweg="${l.id}">Haken entfernen</button></div></details>`}).join("")}
  <h2 class="zw">Musterbriefe</h2>${BRIEFE.map(b=>`<details ${farbe("gruen")}><summary>${esc(b.name)}</summary><pre class="brief">${esc(b.text)}</pre><div class="knoepfe"><button type="button" class="knopf" data-bdruck="${b.id}">${DRUCK_WORT}</button><button type="button" class="knopf leise" data-bkopie="${b.id}">Text kopieren</button></div></details>`).join("")}
  <p class="grau" style="margin-top:14px">Die Briefe sind allgemeine Muster und keine Rechtsberatung. Den Widerspruch bitte unterschreiben und per Einschreiben oder Fax schicken.</p>${datenBlock()}`}

/* Geld */
function sGeld(){
  const j=S.jahr||JAHR(),g=S.pg,neu=j===2027,ab2=g>1,z=[];
  const zeile=(n,w,h)=>z.push(`<div class="zeile"><span>${n}<small>${h}</small></span><b>${w}</b></div>`);
  if(ab2)zeile("Pflegegeld",eur(BETRAG.geld[g]),"pro Monat, wenn du oder andere zu Hause pflegen"+(neu?`. Ab 2028: ${eur(BETRAG.geld2028[g])}`:""));
  if(ab2)zeile("Pflegedienst (Sachleistung)","bis "+eur(BETRAG.sach[g]),"pro Monat, statt Pflegegeld oder gemischt");
  if(ab2)zeile("Tages- und Nachtpflege","bis "+eur(BETRAG.tag[g]),"pro Monat, zusätzlich zum Pflegegeld");
  if(!neu)zeile("Entlastungsbetrag","bis "+eur(131),"pro Monat, gegen Rechnung. Reste aus 2026 gelten bis 30.6.2027");
  else if(ab2)zeile("Entlastungsbetrag","bis "+eur(393),"pro Vierteljahr, gegen Rechnung. Rest verfällt am Ende des Vierteljahres. Guthaben aus 2026 gilt noch bis 30.6.2027");
  else zeile("Entlastungsbetrag","bis "+eur(393),"pro Vierteljahr und nur, wenn du schon am 31.12.2026 Pflegegrad 1 hattest (bis 30.6.2028). Sonst: kein Anspruch");
  if(ab2&&!neu){zeile("Verhinderungs- und Kurzzeitpflege","bis "+eur(3539),"pro Jahr, ein gemeinsamer Topf, je bis zu 8 Wochen");zeile("davon Vertretung durch nahe Verwandte","bis "+eur(2*BETRAG.geld[g]),"pro Jahr, plus belegte Fahrkosten und Verdienstausfall")}
  if(ab2&&neu){zeile("Überbrückungsbetrag","bis "+eur(3539),"pro Jahr, für Kurzzeitpflege, Notfälle und Vertretung");zeile("davon Verhinderungspflege","bis "+eur(BETRAG.ersatz2027[g]),"pro Jahr, je bis zu 8 Wochen");zeile("davon Vertretung durch nahe Verwandte","bis "+eur(2*BETRAG.geld[g]),"pro Jahr, plus belegte Kosten, zusammen höchstens der Betrag darüber")}
  zeile("Umbau der Wohnung","bis "+eur(4180),"je Maßnahme, Antrag vor dem Umbau stellen");
  zeile("Pflegehilfsmittel zum Verbrauch","bis "+eur(42),neu?"pro Monat, nur noch bis zum 25. Geburtstag":"pro Monat, zum Beispiel Handschuhe. Ab 2027 nur noch bis zum 25. Geburtstag");
  zeile("Wohngruppen-Zuschlag",eur(224),"pro Monat, in ambulant betreuten Wohngruppen");
  zeile("Digitale Pflege-Anwendungen","bis "+eur(40),"pro Monat, plus bis zu 30 € für Unterstützung dabei");
  if(ab2)zeile("Pflegeheim (dauerhaft)",eur(BETRAG.heim[g]),"pro Monat, dazu Zuschläge zum Eigenanteil von 15 bis 75 Prozent, je nach Dauer");
  if(ab2&&!neu)zeile("Rentenbeitrag für dich","bis "+BETRAG.rente[g]+" €","pro Monat, zahlt die Kasse an die Rentenversicherung (ab 10 Stunden Pflege pro Woche)");
  const max=BETRAG.sach[g],d=klemm(S.dienst??Math.round(max/2),0,max),an=1-d/max;
  return`${zurueck("start","Startseite")}${titel("Werkzeug","Geld-Übersicht","Wähle Pflegegrad und Jahr. Die Beträge sind Höchstbeträge der Pflegekasse.")}
  <div class="reihe" role="group" aria-label="Pflegegrad" style="margin-bottom:10px"><span class="klein" style="flex-basis:100%">Pflegegrad</span>${GRADE.map(x=>`<button type="button" class="chip" data-pg="${x}" aria-pressed="${x===g}">${x}</button>`).join("")}</div>
  <div class="reihe" role="group" aria-label="Jahr"><span class="klein" style="flex-basis:100%">Jahr</span>${[2026,2027].map(x=>`<button type="button" class="chip" data-jahr="${x}" aria-pressed="${x===j}">${x}</button>`).join("")}</div>
  <div class="block"><h2>Pflegegrad ${g} im Jahr ${j}</h2>${g===1?`<p>Pflegegeld, Pflegedienst, Tagespflege und Verhinderungspflege gibt es erst ab Pflegegrad 2.</p>`:""}<div>${z.join("")}</div></div>
  ${ab2?`<div class="block"><h2>Rechner: Pflegedienst und Pflegegeld mischen</h2><label class="feld" for="dZahl">Was kostet der Pflegedienst im Monat?</label><div class="reihe"><input type="range" id="dReg" min="0" max="${max}" value="${d}" aria-label="Kosten des Pflegedienstes"><input type="number" id="dZahl" inputmode="numeric" min="0" max="${max}" value="${d}" style="width:120px"><span>€</span></div>
  <div class="zeile"><span>Verbraucht vom Höchstbetrag<small>${eur(max)}</small></span><b id="kP"></b></div><div class="zeile"><span>Pflegegeld, das übrig bleibt<small>von ${eur(BETRAG.geld[g])}</small></span><b id="kG"></b></div></div>`:""}
  <div class="block"><h2>Alle Pflegegrade im Vergleich</h2><div class="scroll"><table><thead><tr><th>Pro Monat</th>${[2,3,4,5].map(x=>`<th class="z">PG ${x}</th>`).join("")}</tr></thead><tbody>${[["Pflegegeld","geld"],["Dienst","sach"],["Tagespfl.","tag"]].map(([n,k])=>`<tr><td>${n}</td>${[2,3,4,5].map(x=>`<td class="z">${eur(BETRAG[k][x]).replace(" €","")}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="grau">Beträge in Euro. Gleich in 2026 und 2027.</p></div>
  ${quellen(j===2027?["pnog","begr","bmg26"]:["bmg26","ratgeber"])}`}
function kombi(quelle){const g=S.pg,max=BETRAG.sach[g];let d=klemm(+$(quelle||"#dZahl").value||0,0,max);S.dienst=d;sichern();
  if(quelle==="#dReg")$("#dZahl").value=d;else $("#dReg").value=d;
  $("#kP").textContent=zahl(Math.round(1000*d/max)/10)+" %";$("#kG").textContent=eur(BETRAG.geld[g]*(1-d/max),2)}

/* Hilfe */
function sHilfe(){
  return`${zurueck("start","Startseite")}${titel("Werkzeug","Hilfe & Quellen","Du musst das nicht allein schaffen. Beratung ist kostenlos.")}
  <div class="hinweis" ${farbe("gruen")}><b>Kostenlose Pflegeberatung in deiner Nähe</b><p>Pflegestützpunkte beraten dich kostenlos und helfen bei Anträgen. Du findest sie in der Datenbank des Zentrums für Qualität in der Pflege. Oder du fragst deine Pflegekasse: Sie muss dich kostenlos beraten.</p><p><a href="https://bdb.zqp.de/" target="_blank" rel="noopener">Pflegestützpunkt suchen: bdb.zqp.de</a></p></div>
  <h2 class="zw">Wichtige Nummern</h2><div class="karten">${KONTAKTE.map(k=>`<div class="karte" ${farbe(k.farbe)}><b>${esc(k.n)}</b><a class="tel" href="tel:${k.t.replace(/[^\d]/g,"")}">${esc(k.t)}</a><span class="grau">${esc(k.z)}</span></div>`).join("")}</div>
  <h2 class="zw">Weitere Hilfe</h2><div class="block"><ul style="margin:0;padding-left:20px"><li>Widerspruch und Klage: Sozialverbände wie VdK und SoVD, <a href="https://www.verbraucherzentrale.de/" target="_blank" rel="noopener">Verbraucherzentrale</a></li><li>Pflege und Beruf: <a href="https://www.wege-zur-pflege.de/" target="_blank" rel="noopener">wege-zur-pflege.de</a></li><li>Wenn das Geld nicht reicht: „Hilfe zur Pflege“ beim Sozialamt</li></ul></div>
  <h2 class="zw">Quellen und Stand</h2><p class="grau">Alle Beträge und Regeln wurden am ${STAND_DATUM} mit diesen Quellen verglichen. Gesetze ändern sich. Frage vor wichtigen Entscheidungen deine Pflegekasse.</p>
  <div class="block"><ul style="margin:0;padding-left:20px;display:grid;gap:8px">${Object.values(QUELLEN).map(x=>`<li><a href="${x.u}" target="_blank" rel="noopener">${esc(x.n)}</a>, ${esc(x.s)}</li>`).join("")}<li><a href="https://www.gesetze-im-internet.de/sgb_11/" target="_blank" rel="noopener">Gesetzestext zum Nachlesen: SGB XI</a></li></ul></div>
  <h2 class="zw">Deine Daten</h2><div class="block"><p>Diese App hat keine Anmeldung, keine Werbung und kein Tracking. Tagebuch, Antworten und Haken werden nur in deinem Browser gespeichert und nicht verschickt.${ARTEFAKT?"":" Beim Aufruf der Seite verarbeitet der Anbieter GitHub Pages technische Daten wie deine IP-Adresse."}</p></div>${datenBlock()}`}

/* Quiz */
let qz=null;
const mische=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function neuesQuiz(){const mitBild=mische(FRAGEN.filter(f=>f.bild)).slice(0,3),rechnen=mische(FRAGEN.filter(f=>f.f.startsWith("Rechnen"))).slice(0,2),rest=mische(FRAGEN.filter(f=>!f.bild&&!f.f.startsWith("Rechnen")));
  qz={i:0,p:0,falsch:[],f:mische([...mitBild,...rechnen,...rest.slice(0,5)]).map(f=>({...f,o:mische(f.a)})),wahl:null}}
function sQuiz(){
  if(!qz)neuesQuiz();
  if(qz.i>=10)return`${zurueck("start","Startseite")}${titel("Quiz",qz.p+" von 10 richtig",qz.p>=8?"Stark! Du kennst dich aus.":qz.p>=5?"Gut gemacht. Schau dir die Lektionen unten noch einmal an.":"Kein Problem. Schau dir die Lektionen unten in Ruhe an.")}<p>Bestwert: ${S.best} von 10</p>${qz.falsch.length?`<h2 class="zw">Zum Wiederholen</h2><div class="karten">${[...new Set(qz.falsch)].map(n=>`<a class="karte" href="#l${n}"><span class="klein">Lektion ${n}</span><b>${esc(LEKTIONEN[n-1].titel)}</b></a>`).join("")}</div>`:""}<div class="knoepfe"><button type="button" class="knopf" id="qNeu">Neue Runde</button></div>`;
  const f=qz.f[qz.i],w=qz.wahl;
  return`<div class="lektion">${zurueck("start","Startseite")}${titel(`Frage ${qz.i+1} / 10`,esc(f.f))}${f.bild?`<div class="buehne" style="border-radius:16px">${bildSvg(LEKTIONEN[f.bild[0]-1],f.bild[1],1)}</div>`:""}
  <div class="opts">${f.o.map((o,i)=>`<button type="button" class="opt ${w!==null?(o===f.a[0]?"richtig":i===w?"falsch":""):""}" data-o="${i}" ${w!==null?"disabled":""}>${w!==null&&o===f.a[0]?"✓ ":w===i&&o!==f.a[0]?"✗ ":""}${esc(o)}</button>`).join("")}</div>
  ${w!==null?`<div class="block"><h2>${f.o[w]===f.a[0]?"Richtig!":"Leider falsch"}</h2><p>${esc(f.e)}</p><p><a href="#l${f.l}">Zur Lektion: ${esc(LEKTIONEN[f.l-1].titel)}</a></p></div><div class="knoepfe"><button type="button" class="knopf" id="qWeiter">${qz.i<9?"Nächste Frage":"Ergebnis ansehen"} →</button></div>`:""}</div>`}

/* ---------- Seitenleiste, Fußleiste ---------- */
let suche="";
function leiste(){
  const hier=location.hash.slice(1)||"start",q=suche.trim().toLowerCase(),cur=h=>h===hier?' aria-current="page"':"";
  const tr=l=>!q||(l.titel+" "+l.merksatz+" "+l.schritte.map(s=>s.titel+" "+s.text).join(" ")).toLowerCase().includes(q);
  if(!$("#suche")){$("#seite").innerHTML='<input type="search" id="suche" placeholder="Suchen …" aria-label="Lektionen suchen"><div id="treffer"></div>';$("#suche").oninput=e=>{suche=e.target.value;leiste()}}
  const bl=BEREICHE.map(b=>{const x=LEKTIONEN.filter(l=>l.b===b.id&&tr(l));return x.length?`<h3 ${farbe(b.farbe)}>${esc(b.name)}</h3>${x.map(l=>`<a href="#l${l.nr}"${cur("l"+l.nr)}>${esc(l.titel)}${S.gesehen[l.nr]?' <span class="haken">✓</span>':""}</a>`).join("")}`:""}).join("");
  $("#treffer").innerHTML=(q?"":`<h3 ${farbe("tuerkis")}>Werkzeuge</h3><a href="#start"${cur("start")}>Startseite</a>${WERKZEUGE.map(w=>`<a href="#${w[0]}"${cur(w[0])}>${esc(w[1])}</a>`).join("")}<a href="#quiz"${cur("quiz")}>Quiz</a>`)+(bl||'<p class="grau">Nichts gefunden.</p>');
  $("#leiste").innerHTML=[["start","Start","haus"],["einschaetzung","Einschätzen","stufen"],["tagebuch","Tagebuch","buch"],["listen","Listen","haken"],["hilfe","Hilfe","telefon"]].map(([h,n,i])=>`<a href="#${h}"${cur(h)}>${icon(i)}${n}</a>`).join("")}

/* ---------- Seite zeichnen und Knöpfe verbinden ---------- */
const FARBE={einschaetzung:"blau",tagebuch:"gruen",listen:"violett",geld:"gold",hilfe:"gruen",quiz:"gold",start:"tuerkis"};
function zeichne(hoch=true){
  if(spieler){spieler.stopp();spieler=null}
  const h=location.hash.slice(1),m=/^([bl])(\d+)$/.exec(h),I_=$("#inhalt");let f="tuerkis",html;
  if(m&&m[1]==="b"&&BEREICHE[m[2]-1]){f=BEREICHE[m[2]-1].farbe;html=sBereich(+m[2])}
  else if(m&&m[1]==="l"&&LEKTIONEN[m[2]-1]){f=bereich(LEKTIONEN[m[2]-1]).farbe;html=sLektion(+m[2])}
  else{const s={einschaetzung:sEinsch,tagebuch:sTagebuch,listen:sListen,geld:sGeld,hilfe:sHilfe,quiz:sQuiz}[h];f=FARBE[h]||"tuerkis";html=(s||sStart)()}
  I_.style.setProperty("--akz",`var(--${f})`);I_.innerHTML=html;
  if(m&&m[1]==="l"&&$("#szene"))starteLektion(+m[2]);
  binde();leiste();if(hoch){scrollTo(0,0)}}
function binde(){
  bindeDaten();
  const an=(s,ev,fn)=>$$(s).forEach(x=>x.addEventListener(ev,()=>fn(x)));
  /* Einschätzung */
  an("[data-mod]","click",b=>{mod=+b.dataset.mod;zeichne();const c=$('.module [aria-pressed="true"]'),r=c&&c.parentElement;if(r)r.scrollLeft=c.offsetLeft-r.offsetLeft-20;$("#inhalt").focus({preventScroll:true})});
  an("[data-f]","change",b=>{S.ant[b.dataset.f]=+b.value;sichern();modHaken()});
  an("[data-n],[data-e]","input",b=>{const id=b.dataset.n||b.dataset.e;S.ant[id]={n:klemm(+$(`[data-n="${id}"]`).value||0,0,50),e:$(`[data-e="${id}"]`).value};sichern()});
  an("[data-ink]","change",b=>{const id=b.dataset.ink;if(b.checked)S.ant["i"+id]=1;else{delete S.ant["i"+id];delete S.ant[id]}sichern();zeichne(false);$(`[data-ink="${id}"]`).focus({preventScroll:true})});
  if($("#eDruck"))$("#eDruck").onclick=druckEinsch;
  if($("#eLoesch"))$("#eLoesch").onclick=()=>{const alt=S.ant;S.ant={};mod=0;sichern();zeichne();melde("Antworten gelöscht.","Rückgängig",()=>{S.ant=alt;mod=6;sichern();zeichne()})};
  /* Tagebuch */
  if($("#tbForm")){$("#tbForm").onsubmit=tbSpeichern;$("#tbForm").oninput=tbEntwurf;
    an("[data-tb]","click",b=>{tbEntwurf();S.entwurf.b=+b.dataset.tb;sichern();$$("[data-tb]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
    an("[data-aend]","click",b=>{const x=S.tb.find(y=>y.id===b.dataset.aend);bearbeite=x.id;S.entwurf={...x,m:x.m||""};sichern();zeichne()});
    an("[data-loe]","click",b=>{const alt=S.tb;S.tb=S.tb.filter(y=>y.id!==b.dataset.loe);if(bearbeite===b.dataset.loe){bearbeite=null;S.entwurf=null}sichern();zeichne(false);melde("Eintrag gelöscht.","Rückgängig",()=>{S.tb=alt;sichern();zeichne(false)})});
    if($("#tbAbbr"))$("#tbAbbr").onclick=()=>{bearbeite=null;S.entwurf=null;sichern();zeichne()};
    $("#tbName").oninput=e=>{S.tbName=e.target.value;sichern()};
    $("#tbDruck").onclick=druckTagebuch;$("#tbLeer").onclick=druckLeer;$("#tbKopie").onclick=()=>kopiere(tbText())}
  /* Listen */
  an("details[data-liste]","toggle",d=>{if(d.open)offen=d.dataset.liste;else if(offen===d.dataset.liste)offen=null});
  const L=id=>LISTEN.find(l=>l.id===id);
  an("[data-h]","change",b=>{if(b.checked)S.haken[b.dataset.h]=1;else delete S.haken[b.dataset.h];sichern();const d=b.closest("details"),p=punkte(L(d.dataset.liste));d.querySelector("summary .klein").textContent=p.filter(x=>S.haken[x.id]).length+"/"+p.length});
  $$("form[data-neu]").forEach(f=>f.onsubmit=e=>{e.preventDefault();const i=f.querySelector("input"),t=i.value.trim();if(!t)return;const id=f.dataset.neu;(S.eigene[id]??=[]).push({id:"e"+Date.now().toString(36),t});offen=id;sichern();zeichne(false);$("#neu-"+id).focus({preventScroll:true})});
  an("[data-weg]","click",b=>{const id=b.closest("details").dataset.liste;S.eigene[id]=S.eigene[id].filter(x=>x.id!==b.dataset.weg);delete S.haken[b.dataset.weg];sichern();zeichne(false)});
  an("[data-lweg]","click",b=>{const alt={...S.haken};punkte(L(b.dataset.lweg)).forEach(x=>delete S.haken[x.id]);sichern();zeichne(false);melde("Haken entfernt.","Rückgängig",()=>{S.haken=alt;sichern();zeichne(false)})});
  an("[data-ldruck]","click",b=>{const l=L(b.dataset.ldruck);drucke(l.name,`<h1>${esc(l.name)}</h1><ul class="kb">${punkte(l).map(x=>`<li>${S.haken[x.id]?"☑":"☐"} ${esc(x.t)}</li>`).join("")}</ul>`,"Checkliste-"+l.id)});
  const Br=id=>BRIEFE.find(x=>x.id===id);
  an("[data-bdruck]","click",b=>{const x=Br(b.dataset.bdruck);drucke(x.name,`<pre>${esc(x.text)}</pre>`,x.datei)});
  an("[data-bkopie]","click",b=>kopiere(Br(b.dataset.bkopie).text));
  /* Geld */
  an("[data-pg]","click",b=>{S.pg=+b.dataset.pg;S.dienst=null;sichern();zeichne(false)});
  an("[data-jahr]","click",b=>{S.jahr=+b.dataset.jahr;sichern();zeichne(false)});
  if($("#dReg")){$("#dReg").oninput=()=>kombi("#dReg");$("#dZahl").oninput=()=>kombi("#dZahl");const d=S.dienst;kombi();S.dienst=d;sichern()}
  /* Quiz */
  an("[data-o]","click",b=>{const f=qz.f[qz.i];qz.wahl=+b.dataset.o;if(f.o[qz.wahl]===f.a[0])qz.p++;else qz.falsch.push(f.l);zeichne(false);$("#qWeiter").focus({preventScroll:true});$("#qWeiter").scrollIntoView({block:"nearest"})});
  if($("#qWeiter"))$("#qWeiter").onclick=()=>{qz.i++;qz.wahl=null;if(qz.i===10&&(S.best===null||qz.p>S.best)){S.best=qz.p;sichern()}zeichne()};
  if($("#qNeu"))$("#qNeu").onclick=()=>{neuesQuiz();zeichne()}}
function modHaken(){$$(".module [data-mod]").forEach((b,i)=>{const m=MODULE[i];if(!m)return;const f=beantwortet(m);b.classList.toggle("fertig",f);b.textContent=`${m.id} ${m.name}${f?" ✓":""}`})}

/* ---------- Hell / Dunkel ---------- */
function setzeThema(t){S.thema=t;const r=document.documentElement;if(t==="auto")r.removeAttribute("data-theme");else r.dataset.theme=t==="dunkel"?"dark":"light";$$("[data-thema]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.thema===t))}
$$("[data-thema]").forEach(b=>b.onclick=()=>{setzeThema(b.dataset.thema);sichern()});

/* ---------- Nur auf der eigenen Webseite: als App installierbar ---------- */
if(!ARTEFAKT&&isSecureContext&&location.protocol.startsWith("http")&&"serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});

/* ---------- Start ---------- */
function start(d){
  let g=null;try{g=JSON.parse(localStorage.getItem(KEY))}catch(e){speicherOk=false}
  S=pruefe(g||(d&&d.S));if(d){if(d.mod>=0&&d.mod<7)mod=d.mod;if(d.qz)qz=d.qz;if(d.bearbeite)bearbeite=d.bearbeite}
  setzeThema(S.thema);
  $("#fussnote").innerHTML=`<span><b>Stand ${STAND_DATUM}.</b> Allgemeine Informationen, keine Rechts- oder Pflegeberatung. Verbindlich ist nur der Bescheid deiner Pflegekasse.</span><span>Deine Daten bleiben auf diesem Gerät. <a href="#hilfe">Hilfe & Quellen</a>${ARTEFAKT?"":' · <a href="https://start.kompassapps.de/datenschutz/">Datenschutz</a> · <a href="https://start.kompassapps.de/">Alle Kompass-Apps</a>'}</span>`;
  addEventListener("hashchange",()=>{$("#meldung").innerHTML="";if(location.hash!=="#tagebuch"&&bearbeite){bearbeite=null;S.entwurf=null}zeichne()});zeichne()}
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({S,mod,qz,bearbeite}));
if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data);
