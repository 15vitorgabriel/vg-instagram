# bash ver.sh NN saida.jpg "idx,idx" fracao
npx esbuild src/ep$1.js --bundle --outfile=app.js --format=iife --log-level=error && python3 previa.py "$2" "$3" $4 2>&1 | grep -E "ERRO|quadro|Error|js:|fim" | grep -vE "404|agent"
