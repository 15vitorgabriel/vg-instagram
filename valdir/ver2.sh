npx esbuild src/ep02c.js --bundle --outfile=app.js --format=iife --log-level=error && python3 previa.py "$1" "$2" $3 2>&1 | grep -E "ERRO|quadro|Error|js:" | grep -v 404
