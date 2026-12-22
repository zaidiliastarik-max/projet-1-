#!/bin/bash
# Installe l'appli dans un iPhone simulé, la lance deux fois et lit l'autotest.
# Mesure la charge du Mac avant et après, et coupe le simulateur au bout de 12 minutes quoi qu'il arrive.
O=build/shots; mkdir -p $O; APP=build/sim/Build/Products/Debug-iphonesimulator/App.app; B=com.plumecoach.app
say(){ echo "[$(date +%T)] $*"; }
lim(){ local n=$1; shift; say "$*"; perl -e 'alarm shift; exec @ARGV or die' "$n" "$@"; local c=$?; say "  -> code $c"; return $c; }
mesure(){ say "== charge : $1 $(sysctl -n vm.loadavg) $(sysctl -n vm.swapusage)"; perl -e 'alarm 25; exec @ARGV' top -l 2 -s 2 -n 10 -o cpu -stats command,cpu,mem | tail -11; }
couper(){ pkill -9 -f launchd_sim; pkill -9 -f CoreSimulator; }
(for t in $(seq 1 144); do sleep 5; kill -0 $$ 2>/dev/null || exit; done; echo "LIMITE : simulateur coupé"; couper) & GARDE=$!
trap 'kill $GARDE 2>/dev/null; couper; say fin' EXIT
echo "processeurs, mémoire : $(sysctl -n hw.ncpu) $(sysctl -n hw.memsize)"
ID=$(xcrun simctl list devices available -j | python3 -c "
import json,sys
d=json.load(sys.stdin)['devices'];L=[(k,x['name'],x['udid']) for k,v in d.items() if 'iOS' in k for x in v]
for n in ('iPhone 17e','iPhone 17','iPhone 18 Pro'):
    m=sorted(x for x in L if x[1]==n)
    if m: print(m[0][2]);break")
say "appareil : $ID"; [ -n "$ID" ] || exit 1
mesure "avant simulateur"
# chronod fait tourner tous les widgets d'iOS : inutile ici, et il sature le Mac
lim 60 xcrun simctl boot --disabledJob=com.apple.chronod $ID || lim 60 xcrun simctl boot $ID
lim 180 xcrun simctl bootstatus $ID -b > $O/demarrage.txt 2>&1; tail -3 $O/demarrage.txt
for i in $(seq 1 12); do [ "$(sysctl -n vm.loadavg | awk '{print int($2)}')" -lt 25 ] && break; sleep 10; done; mesure "simulateur seul, sans Plume"
lim 90 xcrun simctl install $ID $APP || exit 1
for i in 1 2 3 4; do D=$(perl -e 'alarm 60; exec @ARGV' xcrun simctl get_app_container $ID $B data); [ -d "$D" ] && break; done
say "données : $D"; [ -d "$D" ] || exit 1
for n in 1 2; do
  lim 60 xcrun simctl launch --terminate-running-process $ID $B
  for i in $(seq 1 60); do [ -f "$D/Documents/selftest$n.txt" ] && break; [ $i = 8 ] && mesure "Plume lancée"; sleep 2; done
  lim 30 xcrun simctl io $ID screenshot $O/lancement$n.png
  ls -la "$D/Documents" "$D/Library/Preferences" 2>&1 | tail -8
  cat "$D/Documents/selftest$n.txt" | tee -a $O/autotest.txt
done
if [ "$(grep -c '^FIN' $O/autotest.txt)" != 2 ]; then
  perl -e 'alarm 60; exec @ARGV' xcrun simctl spawn $ID log show --last 5m --style compact --predicate 'process == "App"' > $O/journal.txt; tail -50 $O/journal.txt | cut -c1-300; exit 1
fi
! grep '^KO' $O/autotest.txt
