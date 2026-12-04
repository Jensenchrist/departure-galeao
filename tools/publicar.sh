#!/bin/bash
# uso (na raiz): bash tools/publicar.sh "mensagem do commit"
# sobe APPV + version.txt, gera o lite, confere a sintaxe dos scripts, faz commit e push.
set -e
MSG="$1"; [ -z "$MSG" ] && { echo 'falta a mensagem'; exit 1; }
N=$(date +%s); sed -i "s/APPV='[0-9]*'/APPV='$N'/" index.html; echo -n $N > version.txt
python3 make_lite.py >/dev/null
for f in index.html lite.html; do node -e "const t=require('fs').readFileSync('$f','utf8');for(const s of t.match(/<script>([\s\S]*?)<\/script>/g))new Function(s.replace(/<\/?script>/g,''))" || { echo "erro de sintaxe em $f"; exit 1; }; done
rm -f dbg.html
git add -A
# linhas de atribuição: ATRIB="..." no ambiente (as que a sessão pedir); padrão abaixo
ATRIB="${ATRIB:-Co-Authored-By: Claude <noreply@anthropic.com>}"
git commit -qm "$MSG

$ATRIB"
git -c push.negotiate=true push -q
git log --oneline | head -1
