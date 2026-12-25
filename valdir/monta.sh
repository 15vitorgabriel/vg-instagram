# bash monta.sh NN "Nome do arquivo.mp4" : grava tudo em 2 partes e junta com o som (rodar dentro da pasta do episódio)
rm -f out/p0.mp4 out/p1.mp4; B=$((8200+10#$1*10)); for k in 0 1; do BASE=$B python3 render.py $k 2 > out/log$k 2>&1 & done; wait
printf "file 'p0.mp4'\nfile 'p1.mp4'\n" > out/l.txt
ffmpeg -y -v error -f concat -safe 0 -i out/l.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af volume=-1.3dB -c:a aac -b:a 192k -movflags +faststart -shortest "$2" && echo PRONTO > out/fim
