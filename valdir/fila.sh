# grava um episódio por vez: pega as pastas que têm out/vai (nome do arquivo) e ainda não têm out/fim
cd /home/claude/valdir/w; while pgrep -f "monta.sh" >/dev/null; do sleep 3; done
for v in $(seq 2000); do for d in 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20; do if [ -f $d/out/vai ] && [ ! -f $d/out/fim ]; then (cd $d && bash monta.sh $d "$(cat out/vai)" > out/monta.log 2>&1; [ -f out/fim ] || echo ERRO > out/fim); fi; done; sleep 5; done
