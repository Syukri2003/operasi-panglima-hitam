#!/bin/zsh
# Pelancar Laman PdP "Operasi Panglima Hitam"
# Klik dua kali fail ini. Tutup tetingkap Terminal untuk menamatkan pelayan.

cd "$(dirname "$0")" || exit 1

PORT=8765
while lsof -nP -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; do
  PORT=$((PORT + 1))
done

echo "Operasi Panglima Hitam"
echo "Membuka laman pada http://127.0.0.1:$PORT/"
echo "Biarkan tetingkap ini terbuka semasa PdP. Tekan Control+C untuk berhenti."

python3 pelayan.py $PORT >/dev/null 2>&1 &
SERVER=$!
sleep 1
open "http://127.0.0.1:$PORT/"
wait $SERVER
