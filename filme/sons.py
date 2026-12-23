"""Efeitos sonoros e trilhas dos reels, sintetizados aqui (sem banco de som, sem licença de terceiros).
Uso: python3 filme/sons.py   -> grava filme/sons/*.wav (44,1 kHz mono)"""
import numpy as np, wave, os
R = 44100
AQ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sons")
rng = np.random.default_rng(7)
t = lambda d: np.arange(int(R * d)) / R
def env(n, a=.003, d=.2, p=2.0):
    x = np.arange(n) / R; return np.minimum(1, x / a) * np.exp(-(x / d) ** 1 * p)
def salva(nome, x, pico=.89):
    x = np.asarray(x, float); x = x / (np.abs(x).max() + 1e-9) * pico
    f = min(len(x), int(.004 * R)); x[-f:] *= np.linspace(1, 0, f)
    with wave.open(f"{AQ}/{nome}.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x * 32767).astype("<i2").tobytes())
def lp(x, c):  # passa-baixa de 1 polo, c pode variar no tempo
    c = np.broadcast_to(c, x.shape); a = 1 - np.exp(-2 * np.pi * c / R); y = np.empty_like(x); s = 0.
    for i in range(len(x)): s += a[i] * (x[i] - s); y[i] = s
    return y
def bp(x, lo, hi): return lp(x, hi) - lp(x, lo)
seno = lambda f, d: np.sin(2 * np.pi * np.cumsum(np.broadcast_to(f, t(d).shape)) / R)
ruido = lambda d: rng.standard_normal(len(t(d)))

# --- toques de interface
d=.05; salva("clique", (bp(ruido(d), 1800, 7000) * env(len(t(d)), .0005, .012) + .5 * seno(1900, d) * env(len(t(d)), .0005, .01)))
d=.09; salva("tecla", bp(ruido(d), 900, 5200) * env(len(t(d)), .0008, .018) + .6 * seno(210, d) * env(len(t(d)), .001, .03))
d=.16; x=t(d); salva("pop", seno(420 + 900 * np.exp(-x / .018), d) * env(len(x), .001, .06))
d=.12; x=t(d); salva("bipe", (seno(1180, d) + .25 * seno(2360, d)) * np.minimum(1, np.minimum(x / .004, (d - x) / .02)))
d=.9; x=t(d); salva("plim", (seno(1318.5, d) * env(len(x), .001, .35) + np.concatenate([np.zeros(int(.09 * R)), (seno(1975.5, d) * env(len(x), .001, .5))])[:len(x)] * 1.1))
d=1.0; x=t(d); salva("trim", np.sign(np.sin(2 * np.pi * 21 * x)) * .5 * (seno(1480, d) + seno(1870, d)) * (np.sin(2 * np.pi * 21 * x) > 0) * np.minimum(1, (d - x) / .08))
d=.34; x=t(d); g=lambda: (seno(150 * np.exp(-x / .5), d) * env(len(x), .001, .06) + .7 * bp(ruido(d), 200, 1600) * env(len(x), .0008, .02)); a=g(); b=np.concatenate([np.zeros(int(.17 * R)), g()])[:len(a)]; salva("toctoc", a + b)
d=.55; x=t(d); salva("boing", seno(180 + 150 * np.exp(-x / .25) * np.cos(2 * np.pi * 11 * x) , d) * env(len(x), .003, .3))
d=.7; x=t(d); salva("caixa", bp(ruido(d), 2500, 9000) * env(len(x), .001, .05) + np.concatenate([np.zeros(int(.1 * R)), (seno(2093, d) + .8 * seno(2637, d) + .5 * seno(4186, d)) * env(len(x), .001, .3)])[:len(x)] * .9)
# --- corpo e passagem
d=.55; x=t(d); salva("baque", seno(48 + 120 * np.exp(-x / .035), d) * env(len(x), .001, .22) + .25 * bp(ruido(d), 100, 900) * env(len(x), .001, .03))
d=.38; x=t(d); e=np.sin(np.pi * np.minimum(1, x / d)) ** 2; salva("vup", bp(ruido(d), 300 + 2600 * (x / d), 1400 + 6500 * (x / d)) * e)
d=.6; x=t(d); e=np.minimum(1, x / .36) ** 3 * np.minimum(1, (d - x) / .2); salva("vuush", bp(ruido(d), 200 + 1500 * (x / d), 900 + 5000 * (x / d)) * e)
d=1.4; x=t(d); salva("sobe", (bp(ruido(d), 300 + 5000 * (x / d) ** 2, 900 + 9000 * (x / d) ** 2) + .4 * seno(110 + 660 * (x / d) ** 2, d)) * (x / d) ** 2.2)
d=.5; x=t(d); salva("erro", (np.sign(seno(155, d)) * .5 + np.sign(seno(147, d)) * .5) * np.minimum(1, (d - x) / .1) * np.where(x % .25 < .17, 1, 0))
d=.62; x=t(d); g=np.zeros(len(x))
for k in range(3):
    i=int((.02 + k * .062) * R); m=int(.045 * R); y=np.arange(m) / R; g[i:i+m] += np.sin(2 * np.pi * (4300 + 300 * k) * y) * np.sin(np.pi * y / .045)
salva("grilo", g, .5)
d=.5; x=t(d); salva("pin", seno(300 + 500 * np.exp(-x / .02), d) * env(len(x), .001, .08) + np.concatenate([np.zeros(int(.02 * R)), seno(880, d) * env(len(x), .001, .16)])[:len(x)] * .5)

# --- trilhas curtas em ciclo (batida, baixo e notas)
def trilha(nome, bpm, compassos, kick, snare, hat, baixo, notas, onda="tri", sw=0.):
    b=60 / bpm; st=b / 4; n=int(compassos * 16 * st * R); y=np.zeros(n + R)
    def poe(k, s, v):
        i=int((k * st + (sw * st if k % 2 else 0)) * R); m=min(len(s), len(y) - i); y[i:i+m] += s[:m] * v
    x=t(.28); K=np.sin(2 * np.pi * np.cumsum(46 + 110 * np.exp(-x / .03)) / R) * np.exp(-x / .1)
    x=t(.17); S=bp(rng.standard_normal(len(x)), 900, 7000) * np.exp(-x / .05); S/=np.abs(S).max()
    x=t(.05); Hh=bp(rng.standard_normal(len(x)), 6000, 15000) * np.exp(-x / .012); Hh/=np.abs(Hh).max()
    hz=lambda m: 440 * 2 ** ((m - 69) / 12)
    for c in range(compassos):
        for k in range(16):
            g=c * 16 + k
            if kick[k % len(kick)] == "x": poe(g, K, .8)
            if snare[k % len(snare)] == "x": poe(g, S, .32)
            if hat[k % len(hat)] == "x": poe(g, Hh, .13 if k % 4 else .2)
            m=baixo[(g // 2) % len(baixo)]
            if m and k % 2 == 0:
                x=t(st * 1.8); poe(g, np.tanh(1.8 * np.sin(2 * np.pi * hz(m) * x)) * np.exp(-x / .2) * np.minimum(1, x / .004), .3)
            m=notas[g % len(notas)]
            if m:
                x=t(.42); f=hz(m)
                w=np.sin(2 * np.pi * f * x) + .35 * np.sin(4 * np.pi * f * x) * np.exp(-x / .06) + .12 * np.sin(8 * np.pi * f * x) * np.exp(-x / .03) if onda == "marimba" else (2 * np.abs(2 * ((f * x) % 1) - 1) - 1)
                poe(g, w * np.exp(-x / (.13 if onda == "marimba" else .16)) * np.minimum(1, x / .003), .2)
    y[:R] += y[n:n + R] * 0; salva(nome, y[:n], .8)
o=0
trilha("trilha-marimba", 112, 8, "x...x...x...x...", "....x.......x...", "..x...x...x...x.", [45,0,45,0,48,0,45,0,41,0,41,0,43,0,43,0], [69,o,o,72,o,o,76,o,o,72,o,o,74,o,72,o, 65,o,o,69,o,o,72,o,67,o,o,71,o,o,74,o], "marimba")
trilha("trilha-tensa", 96, 8, "x.......x.......", "................", "x.x.x.x.x.x.x.x.", [33,0,0,33,0,0,33,0], [57,o,o,o,o,o,60,o,o,o,o,o,56,o,o,o], "tri")
trilha("trilha-casa", 124, 8, "x...x...x...x...", "....x.......x...", "..x...x...x...x.", [0,38,0,38,0,38,38,0,0,36,0,36,0,41,43,0], [o,o,62,o,o,65,o,o,69,o,o,65,o,o,72,o, o,o,60,o,o,64,o,o,67,o,o,65,o,o,64,o], "tri")
trilha("trilha-leve", 104, 8, "x.....x...x.....", "....x.......x...", "x.xxx.xxx.xxx.xx", [43,0,0,50,43,0,48,0,41,0,0,48,41,0,45,0], [67,o,71,o,o,74,o,o,71,o,o,67,o,o,69,o, 65,o,69,o,o,72,o,o,69,o,o,65,o,o,67,o], "marimba", .16)
trilha("trilha-motor", 128, 8, "x...x...x...x...", "....x.......x...", "..x...x...x..xx.", [36,36,0,36,0,36,39,0,34,34,0,34,0,34,31,0], [60,o,o,63,o,o,67,o,o,63,o,o,70,o,67,o, 58,o,o,62,o,o,65,o,o,62,o,o,55,o,58,o], "tri")
print(sorted(os.listdir(AQ)))
