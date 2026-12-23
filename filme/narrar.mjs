// Narração de um filme com o Gemini TTS: o roteiro inteiro vai numa chamada só (gasta 1 das 10 do dia) e o áudio é
// cortado nas pausas, uma fala por arquivo, sem o chiado que a voz deixa no fim.
//
//   node filme/narrar.mjs 2027-01-04     -> lê "falas" de posts/ID.json ({ "nome": "texto", ... }) e grava filme/voz/ID/nome.wav
//   node filme/narrar.mjs --proximo      -> o próximo filme da fila que tem falas e ainda não tem voz
//   node filme/narrar.mjs --cortar entrada.wav falas.json pasta   -> só corta um áudio que já existe
//
// O corte bom é o filme/alinhar.py (reconhece as palavras com o faster-whisper e dá o tempo de cada uma). Se ele não
// rodar, o corte daqui vai pelas pausas e estima o tempo das palavras. Precisa de GEMINI_API_KEY, ffmpeg e, de preferência, python.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url)), raiz = path.join(aqui, "..");
const FFMPEG = process.env.FFMPEG || "ffmpeg", R = 24000, J = 480; // janelas de 20 ms
const env = path.join(raiz, ".env");
if (existsSync(env)) for (const l of readFileSync(env, "utf8").split(/\r?\n/)) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2]; }

// como o narrador deve ler: a legenda continua com a grafia certa. Nome que ele errar entra aqui
const FALA = { Randi: "Rândi" }, pronuncia = (t) => Object.entries(FALA).reduce((x, [a, b]) => x.replaceAll(a, b), t);
const ESTILO = "Narrador brasileiro de vídeo curto para redes sociais. Português do Brasil, sotaque neutro, nunca de Portugal. Voz masculina grave, segura e próxima, como o dono de uma empresa séria explicando para outro empresário por que aquilo importa. Natural, ritmo vivo, sem tom de propaganda. A sigla VG se fala 'vê gê'. Entre um parágrafo e outro, faça uma pausa clara de um segundo.";

// o fecho vai na mesma chamada, no fim do roteiro: gravado em outro dia ele parece outra pessoa (o dono reclamou três vezes)
const FECHO = "VG Tecnologia! Sua empresa no próximo nível!";
function separarFecho(pasta) {
  const arq = path.join(pasta, "falas.json"), d = JSON.parse(readFileSync(arq, "utf8")); if (!d.assinatura) return;
  writeFileSync(path.join(pasta, "assinatura.json"), JSON.stringify(d.assinatura, null, 1)); delete d.assinatura; writeFileSync(arq, JSON.stringify(d, null, 1));
}

function cortar(entrada, falas, pasta) {
  const r = spawnSync(FFMPEG, ["-v", "error", "-i", entrada, "-f", "s16le", "-ac", "1", "-ar", String(R), "-"], { maxBuffer: 1 << 28 });
  if (r.status !== 0) throw new Error(`ffmpeg: ${r.stderr}`);
  const a = new Int16Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + (r.stdout.length & ~1))), n = Math.floor(a.length / J), db = [], pico = [];
  for (let k = 0; k < n; k++) { let s = 0, p = 0; for (let i = k * J; i < (k + 1) * J; i++) { const v = a[i] / 32768; s += v * v; p = Math.max(p, Math.abs(v)); } db.push(10 * Math.log10(s / J + 1e-12)); pico.push(p); }
  // chiado do fim: a partir da primeira batida no teto no último 1,5 s, nada conta como voz
  let fim = n; for (let k = Math.max(0, n - 75); k < n; k++) if (pico[k] >= 0.945) { fim = k - 1; break; }
  const pausas = []; for (let k = 0; k < fim;) { if (db[k] >= -42) { k++; continue; } const i = k; while (k < fim && db[k] < -42) k++; if (k - i >= 8 && i > 0 && k < fim) pausas.push({ i, f: k, d: k - i }); }
  const nomes = Object.keys(falas), tam = nomes.map((x) => falas[x].length), soma = tam.reduce((x, y) => x + y, 0);
  // escolhe as divisões todas juntas: cada fala perto do tamanho que o texto pede, e pausas longas de preferência
  const fala = (i, f) => { let t = 0; for (let k = i; k < f; k++) if (db[k] >= -42) t++; return t; }, porLetra = fala(0, fim) / soma, Q = nomes.length;
  if (pausas.length < Q - 1) throw new Error("achei menos pausas do que falas");
  const ac = [0]; for (let k = 0; k < fim; k++) ac.push(ac[k] + (db[k] >= -42 ? 1 : 0));
  const pts = [{ i: 0, f: 0, d: 0 }, ...pausas, { i: fim, f: fim, d: 0 }], custo = pts.map(() => Array(Q + 1).fill(Infinity)), veio = pts.map(() => Array(Q + 1).fill(0)); custo[0][0] = 0;
  for (let b = 1; b < pts.length; b++) for (let q = 1; q <= Q; q++) for (let c = q - 1; c < b; c++) { if (custo[c][q - 1] === Infinity || (b === pts.length - 1) !== (q === Q)) continue; const quer = porLetra * tam[q - 1], v = custo[c][q - 1] + ((ac[pts[b].i] - ac[pts[c].f] - quer) ** 2) / (quer * 6 + 40) - Math.min(60, pts[b].d) * 0.12; if (v < custo[b][q]) { custo[b][q] = v; veio[b][q] = c; } }
  const divs = []; for (let b = pts.length - 1, q = Q; q > 1; q--) { b = veio[b][q]; divs.unshift(pts[b]); }
  mkdirSync(pasta, { recursive: true }); const saida = {};
  nomes.forEach((nome, q) => {
    let i = q ? divs[q - 1].f : 0, f = q < divs.length ? divs[q].i : fim; while (i < f && db[i] < -45) i++; while (f > i && db[f - 1] < -45) f--;
    const x = Float32Array.from(a.subarray(Math.max(0, i - 2) * J, Math.min(n, f + 2) * J), (v) => v / 32768), e = R * 0.012, s = R * 0.05; let p = 0;
    for (let k = 0; k < x.length; k++) { x[k] *= Math.min(1, k / e, (x.length - k) / s); p = Math.max(p, Math.abs(x[k])); }
    const w = Buffer.alloc(44 + x.length * 2); w.write("RIFF", 0); w.writeUInt32LE(36 + x.length * 2, 4); w.write("WAVEfmt ", 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(R, 24); w.writeUInt32LE(R * 2, 28); w.writeUInt16LE(2, 32); w.writeUInt16LE(16, 34); w.write("data", 36); w.writeUInt32LE(x.length * 2, 40);
    x.forEach((v, k) => w.writeInt16LE(Math.round((v / p) * 0.9 * 32767), 44 + k * 2)); writeFileSync(path.join(pasta, `${nome}.wav`), w);
    const pal = falas[nome].split(/\s+/), peso = pal.map((t) => t.length + 1.7 + (/[.,:?!]$/.test(t) ? 4 : 0)), total = peso.reduce((u, v) => u + v, 0), d = x.length / R; let ac = 0;
    saida[nome] = { texto: falas[nome], d, palavras: pal.map((t, k) => { const t0 = (ac / total) * d; ac += peso[k]; return [t, t0, (ac / total) * d]; }) };
    console.log(`${nome}: ${((Math.max(0, i - 2) * J) / R).toFixed(2)} a ${((f + 2) * J / R).toFixed(2)} s`);
  });
  writeFileSync(path.join(pasta, "falas.json"), JSON.stringify(saida, null, 1));
}

let [id, ...a] = process.argv.slice(2);
if (id === "--cortar") cortar(a[0], JSON.parse(readFileSync(a[1], "utf8")), a[2]);
else {
  const ler = (x) => JSON.parse(readFileSync(path.join(raiz, "posts", `${x}.json`), "utf8")), falta = (x) => { const p = ler(x); return p.filme && p.falas && Object.keys(p.falas).some((k) => !existsSync(path.join(aqui, "voz", x, `${k}.wav`))); };
  if (id === "--proximo") { const hoje = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" }); id = readdirSync(path.join(raiz, "posts")).map((f) => f.slice(0, -5)).sort().find((p) => p.slice(0, 10) >= hoje && falta(p)); if (!id) { console.log("nenhum filme na fila esperando voz"); process.exit(0); } }
  if (!process.env.GEMINI_API_KEY) throw new Error("falta GEMINI_API_KEY");
  const post = ler(id), falas = { ...post.falas, assinatura: FECHO }, pasta = path.join(aqui, "voz", id), pcm = path.join(raiz, `voz-${process.pid}.pcm`), wav = `${pcm}.wav`;
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.TTS_MODEL || "gemini-3.8-flash-tts"}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
    body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: `## Transcript:\n${pronuncia(Object.values(falas).join("\n\n"))}`, speechMetadata: { style: `Style: ${post.direcao || ESTILO}` } }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: post.locutor || "Charon" } } } } }) });
  const b = await r.json(), p = b.candidates?.[0]?.content?.parts?.find((x) => x.inlineData);
  if (!r.ok || !p) throw new Error(`sem áudio: ${JSON.stringify(b.error?.message ?? b).slice(0, 300)}`);
  writeFileSync(pcm, Buffer.from(p.inlineData.data, "base64"));
  spawnSync(FFMPEG, ["-y", "-v", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", pcm, wav]);
  const roteiro = `${pcm}.json`; writeFileSync(roteiro, JSON.stringify(falas));
  const py = (a) => ["python3", "python"].some((c) => spawnSync(c, a, { stdio: "inherit" }).status === 0);
  if (process.platform === "linux") py(["-m", "pip", "install", "-q", "--break-system-packages", "faster-whisper", "numpy"]);
  try { if (!py([path.join(aqui, "alinhar.py"), wav, roteiro, pasta])) cortar(wav, falas, pasta); separarFecho(pasta); rmSync(roteiro, { force: true }); } finally { rmSync(pcm, { force: true }); rmSync(wav, { force: true }); }
}
