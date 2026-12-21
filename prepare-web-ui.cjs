const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");

const source = path.join(__dirname, "node_modules", "dcx-ui", "dist");
const staging = path.join(__dirname, "node_modules", ".duinodcx-web");
const presets = path.join(__dirname, "presets");
const read = file => fs.readFileSync(file, "utf8");
const revision = contents => createHash("sha256").update(contents).digest("hex").slice(0, 12);
fs.cpSync(source, staging, { recursive: true });

const jsDirectory = path.join(staging, "static", "js");
for (const [directory, obsolete] of [
  [staging, /^(?:internal-presets\.html|(?:internal-presets|parse-preset-bank)(?:\.[0-9a-f]{12})?\.js)$/],
  [jsDirectory, /^main\.presets\.[0-9a-f]{12}\.js$/],
]) {
  for (const file of fs.readdirSync(directory)) {
    if (obsolete.test(file)) {
      fs.unlinkSync(path.join(directory, file));
    }
  }
}

const index = path.join(staging, "index.html");
const html = read(index);
const entry = html.match(/static\/js\/main\.[0-9a-f]+\.chunk\.js/);
const menuItem = 'i.a.createElement(v.a.Item,{eventKey:"settings",onSelect:()=>this.handleShowModal("settings")},"Settings")';
if (!entry || !html.includes("</body>")) {
  throw new Error("Cannot locate the DuinoDCX controller entry");
}
const bundlePath = path.join(staging, entry[0]);
const bundle = read(bundlePath);
if (bundle.split(menuItem).length !== 2) {
  throw new Error("Cannot locate the preset insertion point in the DuinoDCX menu");
}
const presetMenu = 'i.a.createElement(v.a.Item,{eventKey:"presets",onSelect:()=>{const d=document.getElementById("preset-dialog");d.showModal();d.dispatchEvent(new Event("preset-open"))}},((()=>{try{const s=localStorage.getItem("duinodcx.lang");if(s==="it"||s==="en")return s==="it"}catch(e){}return((navigator.languages||[navigator.language||""]).find(l=>/^(it|en)/i.test(l))||"").toLowerCase().startsWith("it")})())?"Preset interni":"Internal presets")';
const middleOutputs = 'i.a.createElement(y.a.Item,null,i.a.createElement(y.a.Link,{active:"outputs"===r,eventKey:"outputs"},"Outputs"))';
const middleExtra = middleOutputs +
  ',i.a.createElement(y.a.Item,null,i.a.createElement(y.a.Link,{active:"routing"===r,eventKey:"routing"},"Routing"))' +
  ',i.a.createElement(y.a.Item,null,i.a.createElement(y.a.Link,{onClick:e=>{e.preventDefault();const d=document.getElementById("preset-dialog");d.showModal();d.dispatchEvent(new Event("preset-open"))}},"Presets"))';
const outputsView = 'i.a.createElement("div",{style:s(r,"outputs")},i.a.createElement(Pt,{channels:a.outputs,setup:a.setup,isBlocking:t,onChange:n}))';
const routingView = outputsView + ',(window.__dcxDevice=a,window.__dcxFilter=ue,i.a.createElement("div",{id:"routing-view",style:s(r,"routing")}))';
const xoverPalette = 's=["#307473","#7A82AB","#F0F3BD","#375a7f","#18BC9C","#3498DB","#F39C12","#E74C3C","#95A5A6"]';
const xoverPaletteNew = 's=["#38bdf8","#f472b6","#fbbf24","#a78bfa","#34d399","#fb923c","#facc15","#ef4444","#94a3b8"]';
const xoverArea = 'i.a.createElement(de.a,{key:e,type:"monotone",dataKey:"".concat(a+1,". ").concat(t[e].channelName),strokeWidth:3,stroke:s[a],fill:s[a],fillOpacity:.2,unit:"dB"})';
const xoverAreaNew = 'i.a.createElement(de.a,{key:e,type:"monotone",dataKey:"".concat(a+1,". ").concat(t[e].channelName),strokeWidth:t[e].mute?1.5:3,stroke:s[a],strokeOpacity:t[e].mute?.28:1,strokeDasharray:t[e].mute?"5 5":(Object.keys(t).slice(0,a).some(k=>!t[k].mute&&t[k].highpassFilter===t[e].highpassFilter&&t[k].highpassFrequency===t[e].highpassFrequency&&t[k].lowpassFilter===t[e].lowpassFilter&&t[k].lowpassFrequency===t[e].lowpassFrequency&&(!a||t[k].gain===t[e].gain))?"10 8":void 0),fill:s[a],fillOpacity:t[e].mute?.03:.16,unit:"dB"})';
const eqPalette = 's=["#3498DB","#307473","#7A82AB","#F0F3BD","#375a7f","#F39C12","#E74C3C","#95A5A6","#18BC9C"]';
const eqPaletteNew = 's=["#38bdf8","#f472b6","#fbbf24","#a78bfa","#34d399","#fb923c","#facc15","#ef4444","#94a3b8"]';
const eqLine = 'i.a.createElement(de.c,{key:e,type:"monotone",tickFormatterkey:e,dataKey:t[e].channelName?"".concat(e,". ").concat(t[e].channelName):"Input ".concat(e),dot:!1,strokeWidth:3,stroke:s[a],unit:"dB"})';
const eqLineNew = 'i.a.createElement(de.c,{key:e,type:"monotone",tickFormatterkey:e,dataKey:t[e].channelName?"".concat(e,". ").concat(t[e].channelName):"Input ".concat(e),dot:!1,strokeWidth:t[e].mute?1.5:3,stroke:s[Math.max(0,(Number(e)||a+1)-1)],strokeOpacity:t[e].mute?.3:1,strokeDasharray:t[e].mute?"5 5":void 0,unit:"dB"})';
const eqCardHeader = 'i.a.createElement(ne.a.Header,null,"Equalizer ".concat(p))';
const eqCardHeaderNew = 'i.a.createElement(ne.a.Header,null,"Equalizer ".concat(p),0!==s&&i.a.createElement(C.a,{size:"sm",className:"header-button",variant:"outline-danger",onClick:()=>d({param:"eQGain",group:l,channelId:o,eq:p,value:0})},"Reset (0 dB)"))';
const eqListClass = 'class it extends n.Component{shouldComponentUpdate(e){const t=this.props,a=t.channel,n=t.isBlocking;return!h()(a,e.channel)||n!==e.isBlocking}render(){const e=this.props,t=e.channel,a=e.group,n=e.channelId,r=e.onChange,s=e.isBlocking,p=t.eqs,d=t.isEQOn,l=Object.keys(p).sort(),o=[];let c=!1;for(let i=l.length-1;i>=0;i--){const e=p[l[i]].eQGain;!c&&e&&0!==e&&(p[l[i+1]]&&o.push(Object(F.a)({id:l[i+1]},p[l[i+1]])),c=!0),c&&o.unshift(Object(F.a)({id:l[i]},p[l[i]]))}return c||o.push(Object(F.a)({id:l[0]},p[l[0]])),';
const eqListClassNew = 'class it extends n.Component{constructor(...e){super(...e),this.state={minVisible:1}}shouldComponentUpdate(e,t){const a=this.props,n=a.channel,i=a.isBlocking;return!h()(n,e.channel)||i!==e.isBlocking||t.minVisible!==this.state.minVisible}render(){const e=this.props,t=e.channel,a=e.group,n=e.channelId,r=e.onChange,s=e.isBlocking,p=t.eqs,d=t.isEQOn,l=Object.keys(p).sort(),o=[];let c=!1;for(let i=l.length-1;i>=0;i--){const e=p[l[i]].eQGain;!c&&e&&0!==e&&(p[l[i+1]]&&o.push(Object(F.a)({id:l[i+1]},p[l[i+1]])),c=!0),c&&o.unshift(Object(F.a)({id:l[i]},p[l[i]]))}c||o.push(Object(F.a)({id:l[0]},p[l[0]]));while(o.length<this.state.minVisible&&o.length<l.length){const k=l[o.length];o.push(Object(F.a)({id:k},p[k]))}return ';
const eqListEnd = 'o.map(e=>{const t=e.eQType,s=e.eQFrequency,p=e.eQQ,d=e.eQShelving,l=e.eQGain;return i.a.createElement(nt,{key:a+n+e.id,group:a,eq:e,id:e.id,channelId:n,eQType:t,eQFrequency:s,eQQ:p,eQShelving:d,eQGain:l,onChange:r})})';
const eqListEndNew = eqListEnd + ',i.a.createElement("div",{className:"d-flex align-items-center justify-content-between mt-2 mb-3"},i.a.createElement("span",{className:"small text-muted"},"EQ bands: "+o.length+" / "+l.length),o.length<l.length&&i.a.createElement(C.a,{size:"sm",variant:"primary",onClick:()=>this.setState({minVisible:Math.min(l.length,o.length+1)})},"+ Add EQ band"))';
const releaseApi = 'https://api.github.com/repos/lasselukkari/DuinoDCX/releases';
const releaseApiNew = 'https://api.github.com/repos/simone-desantis/DuinoDCX/releases';
const wifiFailure = 'throw new Error(p.statusText);case 12:return t.next=14,p.json();';
const wifiToast = 'b.b.error("Could not connect to network ".concat(n),e.toastOptions)';
const networkOptions = 't.sort().map(e=>i.a.createElement("option",{key:e},e))';
const connectButton = 'i.a.createElement(C.a,{block:!0,type:"submit"},"Connect")';
if ([wifiFailure, wifiToast, networkOptions, connectButton, middleOutputs, outputsView, xoverPalette, xoverArea, eqPalette, eqLine, eqCardHeader, eqListClass, eqListEnd, releaseApi].some(fragment => bundle.split(fragment).length !== 2)) {
  throw new Error("Cannot locate the DuinoDCX UI hooks");
}
const updated = bundle.replace(menuItem, menuItem + "," + presetMenu)
  .replace(middleOutputs, middleExtra)
  .replace(outputsView, routingView)
  .replace(xoverPalette, xoverPaletteNew)
  .replace(xoverArea, xoverAreaNew)
  .replace(eqPalette, eqPaletteNew)
  .replace(eqLine, eqLineNew)
  .replace(eqCardHeader, eqCardHeaderNew)
  .replace(eqListClass, eqListClassNew)
  .replace(eqListEnd, eqListEndNew)
  .replace(releaseApi, releaseApiNew)
  .replace(wifiFailure, wifiFailure.replace("p.statusText", 'p.headers.get("X-DCX-Wifi-Error")||p.statusText'))
  .replace(wifiToast, wifiToast.replace('concat(n)', 'concat(n,": ",t.t0.message)'))
  .replace(networkOptions, 'i.a.createElement("option",{value:"",disabled:!0},"Choose a network"),'+
    '[...new Set(t)].sort().map(e=>i.a.createElement("option",{key:e,value:e},e))')
  .replace(connectButton, connectButton.replace('type:"submit"', 'type:"submit",disabled:!t.includes(a)'));
const entryName = "main.presets." + revision(updated) + ".js";
fs.writeFileSync(path.join(jsDirectory, entryName), updated);
fs.unlinkSync(bundlePath);

const parser = read(path.join(presets, "parse-bank.mjs"));
const parserName = "parse-preset-bank." + revision(parser) + ".js";
fs.writeFileSync(path.join(staging, parserName), parser);
const page = read(path.join(presets, "page.mjs")).replace("./parse-preset-bank.js", "./" + parserName);
const pageName = "internal-presets." + revision(page) + ".js";
fs.writeFileSync(path.join(staging, pageName), page);

const panel = read(path.join(presets, "panel.html"));
fs.writeFileSync(index, html.replace(entry[0], "static/js/" + entryName).replace("</body>",
  panel + '<script type="module" src="/' + pageName + '"></script></body>'));
