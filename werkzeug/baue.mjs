// Nach jeder Änderung starten: neue Version für sw.js und artefakt.html (alles in einer Datei, wird nicht hochgeladen)
import fs from"node:fs";import path from"node:path";
const W=path.resolve(import.meta.dirname,".."),l=f=>fs.readFileSync(path.join(W,f),"utf8"),ver=new Date().toISOString().slice(0,16).replace(/\D/g,"");
fs.writeFileSync(path.join(W,"sw.js"),l("sw.js").replace(/VERSION="[^"]*"/,`VERSION="pflege-${ver}"`));
const css=l("stil.css").replace(/url\((fonts\/[^)]+)\)/g,(_,f)=>`url(data:font/woff2;base64,${fs.readFileSync(path.join(W,f)).toString("base64")})`);
const js=f=>`<script>\n${l(f).replace(/<\/script/g,"<\\/script")}\n</script>`;
fs.writeFileSync(path.join(W,"artefakt.html"),l("index.html").replace(/<!--NUR-WEBSEITE-->[\s\S]*?<!--\/NUR-WEBSEITE-->\n/,"").replace("</title>\n",()=>"</title>\n"+l("werkzeug/suchtext.html"))
 .replace('<link rel="stylesheet" href="stil.css">',()=>`<style>\n${css}</style>`).replace('<script src="daten.js"></script>',()=>js("daten.js")).replace('<script src="app.js"></script>',()=>js("app.js")));
console.log("fertig",ver);
