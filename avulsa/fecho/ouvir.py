import json,subprocess,sys
from faster_whisper import WhisperModel
m=WhisperModel("medium",device="cpu",compute_type="int8")
for s in sys.argv[1:]:
    falas=json.load(open(f"avulsa/fecho/{s}.json",encoding="utf-8"))
    subprocess.run(["ffmpeg","-y","-v","error","-i",f"avulsa/fecho/{s}.flac","-ac","1","-ar","16000","t.wav"],check=True)
    segs,_=m.transcribe("t.wav",language="pt",word_timestamps=True,beam_size=5,condition_on_previous_text=False,vad_filter=False)
    out=[{"t":g.text,"w":[[w.word.strip(),round(w.start,3),round(w.end,3)] for w in g.words]} for g in segs]
    json.dump(out,open(f"avulsa/fecho/{s}-ouvido.json","w",encoding="utf-8"),ensure_ascii=False); print(s,len(out))
