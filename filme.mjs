// Reels de cinema: cada estilo de filme/estilos/*.html é um filme diferente, desenhado em código e gravado quadro a quadro.
//
//   node filme.mjs 2026-12-24                       -> lê posts/ID.json ("filme": estilo, "dados": textos) e grava out/ID/reel.mp4 + 1.jpg (capa)
//   node filme.mjs --teste carregando saida.mp4     -> grava um estilo com os textos padrão
//   node filme.mjs --quadros carregando 0 1.5 3     -> só quadros de conferência em out/quadros/
//   node filme.mjs --capa carregando capa.jpg       -> só a capa
//   node filme.mjs --som video.mp4 sons.json saida.mp4 -> põe trilha, efeitos e voz num vídeo pronto
//
// O som é montado aqui: trilha em ciclo (abaixa quando tem voz), efeitos no quadro exato e falas de filme/voz.
// Sem dependências: Node 22+, ffmpeg e Edge/Chrome (no Linux, BROWSER=google-chrome).
import { spawn, spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { pathToFileURL, fileURLToPath } from "node:url";
import path from "node:path";
import os from "node:os";

const here = path.dirname(fileURLToPath(import.meta.url));
const BROWSER = process.env.BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const FFMPEG = process.env.FFMPEG || "ffmpeg";
const W = 1080, H = 1920, FPS = 30, R = 44100;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const pastaVoz = (estilo, id) => [id && path.join("voz", id), path.join("voz", estilo)].filter(Boolean).find((d) => existsSync(path.join(here, "filme", d, "falas.json"))) || path.join("voz", estilo);

async function abrir(estilo, dados, id) {
  const falas = path.join(here, "filme", pastaVoz(estilo, id), "falas.json"), voz = existsSync(falas) ? JSON.parse(readFileSync(falas, "utf8")) : {};
  // o fecho é o da mesma gravação da narração, para ser a mesma voz; o geral só entra quando o filme não tem o seu
  voz.assinatura = JSON.parse(readFileSync([path.join(here, "filme", pastaVoz(estilo, id), "assinatura.json"), path.join(here, "filme/voz/assinatura.json")].find(existsSync), "utf8"));
  const perfil = path.join(os.tmpdir(), `vg-filme-${process.pid}`), porta = 9400 + (process.pid % 500);
  const proc = spawn(BROWSER, ["--headless=new", "--hide-scrollbars", "--mute-audio", "--allow-file-access-from-files", "--no-first-run",
    ...(process.platform === "linux" ? ["--no-sandbox", "--font-render-hinting=none"] : []),
    `--remote-debugging-port=${porta}`, `--user-data-dir=${perfil}`, "about:blank"], { stdio: "ignore" });
  let alvo;
  for (let i = 0; i < 100 && !alvo; i++) { await sleep(200); try { alvo = (await (await fetch(`http://127.0.0.1:${porta}/json/list`)).json()).find((t) => t.type === "page"); } catch {} }
  if (!alvo) { proc.kill(); throw new Error("o navegador não respondeu"); }
  const ws = new WebSocket(alvo.webSocketDebuggerUrl);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  let n = 0; const fila = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data), p = fila.get(m.id); if (p) { fila.delete(m.id); m.error ? p.no(new Error(m.error.message)) : p.ok(m.result); } };
  ws.onclose = () => { for (const p of fila.values()) p.no(new Error("o navegador fechou no meio da gravação")); fila.clear(); };
  const send = (method, params = {}) => new Promise((ok, no) => { fila.set(++n, { ok, no }); ws.send(JSON.stringify({ id: n, method, params })); });
  const js = async (expression) => { const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const fechar = async () => { await send("Browser.close").catch(() => {}); ws.close(); proc.kill(); await sleep(300); try { rmSync(perfil, { recursive: true, force: true }); } catch {} };
  await send("Page.enable");
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `window.DADOS = ${JSON.stringify(dados ?? {})}; window.VOZ = ${JSON.stringify(voz)};` });
  await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: pathToFileURL(path.join(here, "filme/estilos", `${estilo}.html`)).href });
  for (const fim = Date.now() + 60000; Date.now() < fim; await sleep(150)) {
    const s = await js("window.__err || (window.__ready ? 'ok' : '')").catch(() => "");
    if (s === "ok") return { js, fechar, foto: async (q = 93) => Buffer.from((await send("Page.captureScreenshot", { format: "jpeg", quality: q })).data, "base64") };
    if (s) { await fechar(); throw new Error(`${estilo}: ${s}`); }
  }
  await fechar(); throw new Error(`${estilo}: a página não ficou pronta`);
}

// ---------- Som ----------
const wavs = new Map();
function wav(arq) {
  if (!wavs.has(arq)) {
    const r = spawnSync(FFMPEG, ["-v", "error", "-i", arq, "-f", "f32le", "-ac", "1", "-ar", String(R), "-"], { maxBuffer: 1 << 28 });
    if (r.status !== 0) throw new Error(`som ${arq}: ${r.stderr}`);
    wavs.set(arq, new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.length)));
  }
  return wavs.get(arq);
}
export function mixar({ duracao, sons, trilha }, saida, pasta = "voz") {
  const N = Math.ceil(duracao * R), efeitos = new Float32Array(N), voz = new Float32Array(N), musica = new Float32Array(N);
  for (const s of sons) {
    // fala: primeiro a deste filme (filme/voz/ID ou filme/voz/estilo), depois as que servem para todos (assinatura)
    const arq = (s.voz ? [pasta, "voz"] : ["sons"]).map((d) => path.join(here, "filme", d, `${s.nome}.wav`)).find(existsSync);
    if (!arq) { console.warn(`som "${s.nome}" não existe: o filme sai sem ele`); continue; }
    const x = wav(arq), i0 = Math.round(s.t * R), alvo = s.voz ? voz : efeitos, passo = s.tom || 1;
    for (let k = 0, p = 0; p < x.length - 1 && i0 + k < N; k++, p += passo) { const a = p | 0; if (i0 + k >= 0) alvo[i0 + k] += (x[a] + (x[a + 1] - x[a]) * (p - a)) * s.v; }
  }
  if (trilha) {
    const x = wav(path.join(here, "filme/sons", `trilha-${trilha.nome}.wav`)), de = Math.round(trilha.de * R), ate = Math.min(N, Math.round(trilha.ate * R));
    for (let i = de; i < ate; i++) musica[i] = x[(i - de) % x.length] * trilha.v * Math.min(1, (i - de) / (0.02 * R)) * Math.min(1, (ate - i) / ((N / R - trilha.ate < 1 ? 0.8 : 0.25) * R));
  }
  // a música abaixa enquanto alguém fala e volta devagar
  let g = 1, nivel = 0; const y = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    nivel = Math.max(Math.abs(voz[i + 0.24 * R | 0] || 0), nivel * 0.99994); // olha 0,24 s adiante: o começo da palavra já sai limpo
    const alvo = nivel > 0.03 ? 0.28 : 1; g += (alvo - g) * (alvo < g ? 0.0012 : 0.00006);
    y[i] = Math.tanh((musica[i] * g + efeitos[i] * (0.18 + 0.82 * g) + voz[i] * 1.2) * 0.95); // efeito nunca cobre palavra
  }
  // o fim tem que ser silêncio: som alto nos últimos 0,35 s é o estouro que o Gemini deixa na voz (já passou uma vez)
  { let e = 0, m = 0; const q = Math.round(0.02 * R); for (let i = Math.max(0, N - Math.round(0.35 * R)); i + q < N; i += q) { e = 0; for (let k = i; k < i + q; k++) e += y[k] * y[k]; m = Math.max(m, e / q); } if (10 * Math.log10(m + 1e-12) > -26) throw new Error("chiado no fim do filme: confira as falas com python filme/conferir.py"); }
  const fim = Math.min(N, Math.round(0.12 * R)); for (let i = 0; i < fim; i++) y[N - 1 - i] *= i / fim;
  const cru = `${saida}.f32`; writeFileSync(cru, Buffer.from(y.buffer));
  // -14 LUFS é o volume em que o Instagram toca. O corte acima de 16 kHz evita estalo na conversão para AAC
  const r = spawnSync(FFMPEG, ["-y", "-v", "error", "-f", "f32le", "-ar", String(R), "-ac", "1", "-i", cru, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,firequalizer=gain_entry='entry(0,0);entry(15000,0);entry(17000,-60)',alimiter=limit=0.7:attack=2:release=60:level=false", "-ar", "48000", "-ac", "2", saida]);
  rmSync(cru); if (r.status !== 0) throw new Error(`mix: ${r.stderr}`);
}

const juntar = (video, som, saida) => {
  const r = spawnSync(FFMPEG, ["-y", "-v", "error", "-i", video, "-i", som, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart", saida]);
  if (r.status !== 0) throw new Error(`juntar: ${r.stderr}`);
};

// capa: sem a legenda da narração. Dois passos no mesmo instante para tudo que depende do quadro anterior assentar
async function tirarCapa(b, t, saida) {
  await b.js(`window.__seek(${t})`); await b.js(`window.__seek(${t})`); await b.js(`document.querySelector("#lg0")?.style.setProperty("visibility", "hidden", "important")`); await b.js("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))");
  writeFileSync(saida, await b.foto(92));
}

async function gravar(estilo, dados, saida, capa, id) {
  mkdirSync(path.dirname(path.resolve(saida)), { recursive: true });
  const b = await abrir(estilo, dados, id), mudo = `${saida}.mudo.mp4`, som = `${saida}.wav`;
  const ff = spawn(FFMPEG, ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-vf", "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p", "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-c:v", "libx264", "-profile:v", "high", "-crf", "17", "-preset", "medium", "-g", "60", mudo], { stdio: ["pipe", "inherit", "inherit"] });
  const fim = new Promise((ok, no) => ff.on("close", (c) => (c === 0 ? ok() : no(new Error(`ffmpeg saiu com ${c}`)))));
  let info;
  try {
    info = await b.js("({ duracao: window.__duration, sons: window.__sons, trilha: window.__trilha, capa: window.__capa })");
    const total = Math.round(info.duracao * FPS);
    for (let q = 0; q < total; q++) {
      await b.js(`window.__seek(${q / FPS})`);
      if (!ff.stdin.write(await b.foto())) await new Promise((r) => ff.stdin.once("drain", r));
    }
    if (capa) await tirarCapa(b, dados?.capa ?? info.capa ?? 1, capa);
  } finally { ff.stdin.end(); await b.fechar(); }
  await fim;
  mixar(info, som, pastaVoz(estilo, id)); juntar(mudo, som, saida); rmSync(mudo); rmSync(som);
  console.log(`${estilo} -> ${saida} (${info.duracao} s)`);
}

const [cmd, ...a] = process.argv.slice(2);
if (cmd === "--quadros") {
  const dir = path.join(here, "out/quadros"); mkdirSync(dir, { recursive: true });
  const b = await abrir(a[0], {});
  for (const t of a.slice(1)) { await b.js(`window.__seek(${Number(t)})`); writeFileSync(path.join(dir, `${a[0]}_${t}.jpg`), await b.foto(90)); }
  await b.fechar();
} else if (cmd === "--capa") { // node filme.mjs --capa estilo capa.jpg : só a capa
  const b = await abrir(a[0], {}); await tirarCapa(b, a[2] ?? (await b.js("window.__capa")) ?? 1, a[1]); await b.fechar();
} else if (cmd === "--teste") await gravar(a[0], {}, a[1], a[1].replace(/\.mp4$/, "-capa.jpg"));
else if (cmd === "--refazer-som") { // node filme.mjs --refazer-som estilo video.mp4 saida.mp4 : troca só o som de um filme já gravado
  const b = await abrir(a[0], {}), info = await b.js("({ duracao: window.__duration, sons: window.__sons, trilha: window.__trilha })"); await b.fechar();
  mixar(info, `${a[2]}.wav`, pastaVoz(a[0])); juntar(a[1], `${a[2]}.wav`, a[2]); rmSync(`${a[2]}.wav`);
} else if (cmd === "--som") { const s = `${a[2]}.wav`; mixar(JSON.parse(readFileSync(a[1], "utf8")), s); juntar(a[0], s, a[2]); rmSync(s); console.log(a[2]); }
else if (cmd) {
  const arq = path.join(here, "posts", `${cmd}.json`);
  if (!existsSync(arq)) throw new Error(`não achei ${arq}`);
  const post = JSON.parse(readFileSync(arq, "utf8")), out = path.join(here, "out", cmd), voz = path.join(here, "filme/voz", cmd, "falas.json");
  // filme não sai sem narração: grava a voz agora se ainda não existir
  if (post.falas && !existsSync(voz)) spawnSync(process.execPath, [path.join(here, "filme/narrar.mjs"), cmd], { stdio: "inherit" });
  if (post.falas && !existsSync(voz)) throw new Error(`${cmd}: a narração não foi gravada, o post fica para a próxima tentativa`);
  await gravar(post.filme, post.dados, path.join(out, "reel.mp4"), path.join(out, "1.jpg"), cmd);
}
