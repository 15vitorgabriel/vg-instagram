# Corta a narração de um filme palavra por palavra: acha cada fala no áudio inteiro, tira o chiado do fim, encurta as
# pausas longas, acelera um pouco e grava filme/voz/ID/nome.wav + falas.json (texto, duração e o tempo de cada palavra,
# que o kit usa para a legenda e para casar a cena com a voz).
#
#   python filme/alinhar.py audio.wav falas.json pasta [--transcricao t.json] [--inicio nome] [--ritmo 1.06]
#
# Sem --transcricao usa o faster-whisper (pip install faster-whisper). falas.json: { "nome": "texto", ... } na ordem falada.
import difflib, json, os, re, subprocess, sys, unicodedata
import numpy as np

R = 24000
a = sys.argv[1:]
op = {a[i][2:]: a[i + 1] for i in range(len(a) - 1) if a[i].startswith("--")}
audio, falas_arq, pasta = [x for i, x in enumerate(a) if not x.startswith("--") and (i == 0 or not a[i - 1].startswith("--"))][:3]
falas, ritmo = json.load(open(falas_arq, encoding="utf-8")), float(op.get("ritmo", 1.06))

def pcm(cmd_in, taxa=R):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", *cmd_in, "-f", "f32le", "-ac", "1", "-ar", str(taxa), "-"], capture_output=True, check=True).stdout, dtype=np.float32).copy()

x = pcm(["-i", audio])
if "transcricao" in op:
    ouvidas = [w for s in json.load(open(op["transcricao"], encoding="utf-8")) for w in s["w"]]
else:
    from faster_whisper import WhisperModel
    segs, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(pcm(["-i", audio], 16000), language="pt", word_timestamps=True, beam_size=5, condition_on_previous_text=False, initial_prompt=" ".join(falas.values())[:180])
    ouvidas = [[w.word.strip(), w.start, w.end] for s in segs for w in s.words]

def limpo(p):
    p = unicodedata.normalize("NFD", p.lower()); p = "".join(c for c in p if c.isalnum())
    return {"ta": "esta", "pra": "para", "pro": "para", "cinquenta": "50", "tres": "3", "sete": "7", "cem": "100", "nove": "99"}.get(p, p)

# palavras do roteiro, na ordem, casadas com as ouvidas (o que o reconhecedor errou fica entre as vizinhas certas)
rot = [(n, p) for n, t in falas.items() for p in t.split()]
A, B = [limpo(p) for _, p in rot], [limpo(w[0]) for w in ouvidas]
tempo = [None] * len(rot)
for i, j, k in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks():
    for q in range(k): tempo[i + q] = (float(ouvidas[j + q][1]), float(ouvidas[j + q][2]))
i = 0
while i < len(tempo):
    if tempo[i]: i += 1; continue
    f = i
    while f < len(tempo) and not tempo[f]: f += 1
    t0 = tempo[i - 1][1] if i else 0.0; t1 = tempo[f][0] if f < len(tempo) else len(x) / R
    if t1 - t0 < 0.06 * (f - i) and f < len(tempo): t1 = tempo[f][1]; f += 1
    peso = [len(A[q]) + 1 for q in range(i, f)]; ac = 0
    for q in range(i, f): tempo[q] = (t0 + (t1 - t0) * ac / sum(peso), t0 + (t1 - t0) * (ac + peso[q - i]) / sum(peso)); ac += peso[q - i]
    i = f

J = 240  # 10 ms
n = len(x) // J
db = 10 * np.log10((x[: n * J].reshape(n, J) ** 2).mean(1) + 1e-12)
mudo = db < -44
nomes = list(falas); faixa = {}
for q, (nome, _) in enumerate(rot): faixa.setdefault(nome, [q, q])[1] = q

def meio_da_pausa(t0, t1):  # o trecho mudo mais longo entre o meio de uma palavra e o meio da outra
    i, f = max(0, int(t0 * 100)), min(n, int(t1 * 100)); melhor = (0, (i + f) // 2); k = i
    while k < f:
        if not mudo[k]: k += 1; continue
        g = k
        while g < f and mudo[g]: g += 1
        if g - k > melhor[0]: melhor = (g - k, (g + k) // 2)
        k = g
    return melhor[1], melhor[0]

os.makedirs(pasta, exist_ok=True); saida = {}; cortes = [0]
for p, q in zip(nomes, nomes[1:]):
    u, v = tempo[faixa[p][1]], tempo[faixa[q][0]]; c, tam = meio_da_pausa((u[0] + u[1]) / 2, max((v[0] + v[1]) / 2, u[1] + 0.4))
    if tam < 12: print(f"atenção: pausa curta ({tam * 10} ms) entre {p} e {q}")
    cortes.append(c)
teto = min(n, int((tempo[-1][1] + 0.5) * 100))  # o estouro do fim bate no volume máximo: o áudio acaba antes dele
for k in range(int((tempo[-1][1] - 0.05) * 100), teto):
    if np.abs(x[k * J : (k + 1) * J]).max() >= 0.94: teto = k - 1; break
cortes.append(teto)
for k, nome in enumerate(nomes):
    i, f = cortes[k], cortes[k + 1]; q0, q1 = faixa[nome]
    while i < f and db[i] < -44: i += 1
    g = min(f, max(int(tempo[q1][0] * 100) + 8, int(tempo[q1][1] * 100) - 35))  # a fala acaba no primeiro silêncio depois da última palavra:
    while g < f and not mudo[g : g + (5 if k == len(nomes) - 1 else 9)].all(): g += 1  # o que vem depois é respiro ou o chiado do fim
    f = g
    while f > i and mudo[f - 1]: f -= 1
    i = max(cortes[k], i - 3); f = min(cortes[k + 1], f + 4)
    # pausas de dentro da fala: no máximo 300 ms
    tira = []; s = i
    while s < f:
        if db[s] >= -44: s += 1; continue
        e = s
        while e < f and db[e] < -44: e += 1
        if e - s > 30 and s > i + 5 and e < f - 5: tira.append((s + 15, e - 15))
        s = e
    pedacos, ini = [], i
    for s, e in tira: pedacos.append((ini, s)); ini = e
    pedacos.append((ini, f))
    pedacos = [(s, e) for s, e in pedacos if e > s] or [(i, max(f, i + 5))]
    fade = np.linspace(0, 1, 96, dtype=np.float32); partes = []
    for s, e in pedacos: y = x[s * J : e * J].copy(); y[:96] *= fade; y[-96:] *= fade[::-1]; partes.append(y)
    y = np.concatenate(partes)
    if abs(ritmo - 1) > 0.001:
        y = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(R), "-ac", "1", "-i", "-", "-af", f"atempo={ritmo}", "-f", "f32le", "-"], input=y.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, dtype=np.float32).copy()
    y[: int(R * 0.01)] *= np.linspace(0, 1, int(R * 0.01)); y[-int(R * 0.05) :] *= np.linspace(1, 0, int(R * 0.05))
    voz = np.abs(y) > 0.02; y *= min(0.92 / np.abs(y).max(), 0.16 / np.sqrt((y[voz] ** 2).mean()))
    def novo(t):  # tempo do áudio inteiro -> tempo dentro da fala cortada
        c = t * 100; ac = 0
        for s, e in pedacos:
            if c <= s: break
            ac += min(c, e) - s
        return round(max(0, ac / 100 / ritmo), 3)
    pal = [[rot[q][1], novo(tempo[q][0]), novo(tempo[q][1])] for q in range(q0, q1 + 1)]
    import wave
    with wave.open(os.path.join(pasta, f"{nome}.wav"), "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(y, -1, 1) * 32767).astype("<i2").tobytes())
    saida[nome] = {"texto": falas[nome], "d": round(len(y) / R, 3), "palavras": pal}
    print(f"{nome}: {i / 100:.2f} a {f / 100:.2f} s -> {len(y) / R:.2f} s, {len(tira)} pausas encurtadas")
json.dump(saida, open(os.path.join(pasta, "falas.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
