// Narração do Valdir Resolve: o roteiro INTEIRO numa chamada só do Gemini (gasta 1 crédito).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
const [ent, sai] = process.argv.slice(2);
if (existsSync(sai)) { console.log("voz já existe, não gasta crédito"); process.exit(0); }
const estilo = "Narrador brasileiro de vídeo de humor seco. Português do Brasil, sotaque neutro. Voz masculina calma, séria e natural, " +
  "como quem conta uma fofoca absurda com a maior tranquilidade do mundo, sem rir e sem exagerar. Ritmo ágil de vídeo curto, dicção clara. " +
  "Nas falas do Valdir, simpático e educado demais. Nas falas do vizinho e do tio, com vontade: o tio conta a piada orgulhoso, e implora desesperado. Pausa curta entre os parágrafos, e frases curtas ditas secas.";
let r, b;
for (let i = 1; ; i++) {
  r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.TTS_MODEL || "gemini-3.8-flash-tts"}:generateContent`, {
  method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
  body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: `## Transcript:\n${readFileSync(ent, "utf8")}`, speechMetadata: { style: `Style: ${estilo}` } }] }],
    generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Charon" } } } } }) });
b = await r.json().catch(() => ({}));
  if (r.ok) break;
  // Servidor lotado não gera voz nem gasta crédito: espera e tenta de novo. Outro erro para na hora
  if (![429, 500, 503].includes(r.status) || i === 12) throw new Error(JSON.stringify(b.error ?? r.status));
  console.log(`${ent}: ${r.status}, tentando de novo em 40 s`); await new Promise((f) => setTimeout(f, 40000));
}
const p = b.candidates?.[0]?.content?.parts?.find((x) => x.inlineData); if (!p) throw new Error("sem áudio: " + JSON.stringify(b).slice(0, 300));
writeFileSync("/tmp/v.pcm", Buffer.from(p.inlineData.data, "base64"));
const f = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "/tmp/v.pcm", "-c:a", "flac", sai]); if (f.status) throw new Error(String(f.stderr));
