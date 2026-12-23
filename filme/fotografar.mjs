// Fotografa os sites de clientes no ar, no computador e no celular, para usar nos filmes (filme/fotos).
//   node filme/fotografar.mjs <pasta> nome=https://site.com.br [nome2=https://...]
// Rodar de novo antes de reaproveitar um site num reel: a tela mostrada tem que ser a de hoje.
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path"; import os from "node:os";
const EDGE=process.env.BROWSER||"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", PORT=9377, out=process.argv[2];
mkdirSync(out,{recursive:true});
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const proc=spawn(EDGE,["--headless=new","--hide-scrollbars","--mute-audio",`--remote-debugging-port=${PORT}`,`--user-data-dir=${path.join(os.tmpdir(),"vgshots-profile")}`,"about:blank"],{stdio:"ignore"});
let target; for(let i=0;i<75&&!target;i++){await sleep(200);try{target=(await(await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find(t=>t.type==="page")}catch{}}
const ws=new WebSocket(target.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
let id=0; const p=new Map(); ws.onmessage=e=>{const m=JSON.parse(e.data); if(p.has(m.id)){p.get(m.id)(m.result||{err:m.error});p.delete(m.id)}};
const send=(method,params={})=>new Promise(r=>{p.set(++id,r);ws.send(JSON.stringify({id,method,params}))});
const ev=async x=>(await send("Runtime.evaluate",{expression:x,awaitPromise:true,returnByValue:true})).result?.value;
const sites=process.argv.slice(3).map(x=>[x.slice(0,x.indexOf("=")),x.slice(x.indexOf("=")+1)]);
for(const [n,u] of sites){
  for(const [k,w,h,s,m] of [["d",1600,1000,1.5,false],["m",390,844,2.5,true]]){
    await send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:s,mobile:m});
    await send("Page.navigate",{url:u}); await sleep(9000);
    const H=await ev("document.documentElement.scrollHeight"); console.log(n,k,H,await ev("location.href+' | '+document.title"));
    for(let i=0;i<5;i++){ const y=Math.round(i*h*0.95); if(y>H-h&&i>0)break;
      await ev(`window.scrollTo({top:${y},behavior:'instant'})`); await sleep(1800);
      const r=await send("Page.captureScreenshot",{format:"jpeg",quality:88}); if(r.data)writeFileSync(path.join(out,`${n}-${k}${i}.jpg`),Buffer.from(r.data,"base64")); }
  }
}
await send("Browser.close"); setTimeout(()=>process.exit(0),500);
