// grava uma sessão de narração inteira (três filmes) com o fecho dito dentro dela: node avulsa/fecho/gravar.mjs a
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const s = process.argv[2], ESTILO = "Narrador brasileiro de vídeo curto para redes sociais. Português do Brasil, sotaque neutro, nunca de Portugal. Voz masculina grave, segura e próxima, como o dono de uma empresa séria explicando para outro empresário por que aquilo importa. Natural, ritmo vivo, sem tom de propaganda. A sigla VG se fala 'vê gê'. Entre um parágrafo e outro, faça uma pausa clara de um segundo.";
const texto = Object.values(JSON.parse(readFileSync(`avulsa/fecho/${s}.json`, "utf8"))).join("\n\n").replaceAll("Randi", "Rândi");
const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent", { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
  body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: `## Transcript:\n${texto}`, speechMetadata: { style: `Style: ${ESTILO}` } }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Charon" } } } } }) });
const b = await r.json(), p = b.candidates?.[0]?.content?.parts?.find((x) => x.inlineData);
if (!r.ok || !p) { console.log("sem audio:", JSON.stringify(b.error?.message ?? b).slice(0, 400)); process.exit(1); }
writeFileSync("s.pcm", Buffer.from(p.inlineData.data, "base64"));
const f = spawnSync("ffmpeg", ["-y", "-v", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "s.pcm", `avulsa/fecho/${s}.flac`]); console.log("ok", b.candidates[0].finishReason, f.status);
