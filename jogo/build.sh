cd /home/claude/posto && npx esbuild src/main.js --bundle --minify --format=iife --loader:.woff2=binary --outfile=game.js 2>&1 | grep -iE "error|✘" ; cd /home/claude/cena && python3 html.py
