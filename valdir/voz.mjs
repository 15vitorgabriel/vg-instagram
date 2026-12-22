// Narração do Valdir Resolve: o roteiro INTEIRO numa chamada só do Gemini (gasta 1 crédito).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
const [ent, sai] = process.argv.slice(2);
if (existsSync(sai)) { console.log("voz já existe, não gasta crédito"); process.exit(0); }
const estilo = "Narrador brasileiro de vídeo de humor seco. Português do Brasil, sotaque neutro. Voz masculina calma, séria e natural, " +
  "como quem conta uma fofoca absurda com a maior tranquilidade do mundo, sem rir e sem exagerar. Ritmo ágil de vídeo curto, dicção clara. " +
  "Nas falas do Valdir, simpático e educado demais. Nas falas do vizinho e do tio, com vontade: o tio conta a piada orgulhoso, e implora desesperado. O que está em MAIÚSCULAS é a tia explodindo: GRITE com fúria total, perdendo a paciência, em contraste enorme com a narração calma antes e depois. Pausa curta entre os parágrafos, e frases curtas ditas secas.";
const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.TTS_MODEL || "gemini-3.8-flash-tts"}:generateContent`, {
  method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
  body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: `## Transcript:\n${readFileSync(ent, "utf8")}`, speechMetadata: { style: `Style: ${estilo}` } }] }],
    generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Charon" } } } } }) });
const b = await r.json(); if (!r.ok) throw new Error(JSON.stringify(b.error ?? b));
const p = b.candidates?.[0]?.content?.parts?.find((x) => x.inlineData); if (!p) throw new Error("sem áudio: " + JSON.stringify(b).slice(0, 300));
writeFileSync("/tmp/v.pcm", Buffer.from(p.inlineData.data, "base64"));
const f = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "/tmp/v.pcm", "-c:a", "flac", sai]); if (f.status) throw new Error(String(f.stderr));
