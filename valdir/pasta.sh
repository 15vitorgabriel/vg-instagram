# cria uma pasta de trabalho por episódio, para dar para montar um enquanto outro grava
D=/home/claude/valdir/w/$1; mkdir -p $D/out $D/prev; cd /home/claude/valdir; for f in *.py *.sh *.woff2 *.ttf pagina.html src node_modules package.json voz-*.flac fala-*.json roteiro-*.txt; do ln -sfn /home/claude/valdir/$f $D/$f; done; echo $D
