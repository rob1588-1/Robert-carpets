#!/bin/bash
# uso: bash lotesync.sh plan.json carpeta [pagina.html …]  (4 procesos, trozos de 60; se puede repetir para rellenar huecos)
P=$1;O=$2;shift 2;  # IDIOMA=en bash lotesync.sh … para rótulos en inglés
python3 - "$P" "$@" <<'Y' | xargs -P4 -L1 bash -c 'node rendsync.js '$P' $0 '$O' $1 $2 '$IDIOMA
import json,sys
from collections import Counter
C=Counter(x[1] for x in json.load(open(sys.argv[1]))['plan']);q=sys.argv[2:] or list(C)
for p in q:
    for a in range(0,C[p],60):print(p,a,min(a+60,C[p]))
Y
echo FINSYNC
