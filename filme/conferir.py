# Procura chiado e estouro antes de entregar um vídeo. O Gemini deixa um estouro no fim da gravação, e ele já passou uma vez.
#   python filme/conferir.py                 -> todas as falas de filme/voz (e a assinatura)
#   python filme/conferir.py video.mp4 ...   -> o fim de cada vídeo pronto
# Sai com erro se achar algum. Precisa de ffmpeg e numpy.
import glob, os, subprocess, sys
import numpy as np

aqui = os.path.dirname(os.path.abspath(__file__)); R = 24000; J = 240
ler = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(R), "-"], capture_output=True, check=True).stdout, dtype=np.float32)
def quadros(x):
    n = len(x) // J; X = x[: n * J].reshape(n, J); Z = np.abs(np.fft.rfft(X * np.hanning(J), axis=1)) ** 2
    return 10 * np.log10((X**2).mean(1) + 1e-12), Z[:, 40:].sum(1) / (Z.sum(1) + 1e-15), np.abs(X).max(1)  # volume, parte aguda (> 4 kHz), pico

ruins = 0
def avisa(f, motivo):
    global ruins; ruins += 1; print("CHIADO", os.path.relpath(f), motivo)

if sys.argv[1:]:
    for f in sys.argv[1:]:
        db, ag, _ = quadros(ler(f)); fim = db[-35:]  # os últimos 350 ms têm que ser silêncio
        if fim.max() > -28: avisa(f, f"som a {fim.max():.0f} dB nos últimos 0,35 s")
        else: print("ok", os.path.basename(f), f"(fim a {fim.max():.0f} dB)")
else:
    arqs = sorted(glob.glob(os.path.join(aqui, "voz/**/*.wav"), recursive=True))
    for f in arqs:
        db, ag, pk = quadros(ler(f)); n = len(db)
        if db[-4:].max() > -26: avisa(f, f"acaba a {db[-4:].max():.0f} dB, sem silêncio")
        # estouro: depois de um respiro no último meio segundo, volta som forte e cheio de agudo
        for k in range(max(4, n - 50), n):
            if db[k] > -18 and ag[k] > 0.12 and pk[k] > 0.8 and db[k - 4 : k].min() < -34: avisa(f, f"estouro em {k / 100:.2f} s"); break
    print(len(arqs), "falas conferidas,", ruins, "com problema")
sys.exit(1 if ruins else 0)
