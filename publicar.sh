#!/bin/zsh
# Publica o cardápio do Bamboo nos DOIS lugares de uma vez:
#   1) GitHub (cópia):  alvozero-ai.github.io/bamboo-bistro-cardapio
#   2) Netlify (o que as placas abrem): bamboo-bistro-cardapio.netlify.app
# Uso: ./publicar.sh "o que mudou"
set -e
cd "$(dirname "$0")"
MSG="${1:-Atualização do cardápio}"
git add -A
git diff --cached --quiet || git commit -q -m "$MSG"
git push -q
TMP=$(mktemp -d)
rsync -a --exclude .git --exclude .nojekyll --exclude publicar.sh ./ "$TMP/"
npx -y netlify-cli deploy --prod --dir "$TMP" --site 9f55ca42-7dbc-47c6-bdc4-8cb3c0fc5357 --no-build --message "$MSG" >/dev/null
rm -rf "$TMP"
sleep 3
A=$(curl -s https://bamboo-bistro-cardapio.netlify.app/ | md5)
B=$(curl -s "https://raw.githubusercontent.com/alvozero-ai/bamboo-bistro-cardapio/main/index.html" | md5)
[ "$A" = "$B" ] && echo "✅ Publicado no GitHub e na Netlify (iguais)" || echo "⚠️ Netlify publicada; GitHub Pages pode levar ~1 min para atualizar"
