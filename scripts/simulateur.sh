#!/bin/bash
# Installe l'appli dans un iPhone simulé, la lance deux fois et lit l'autotest.
# Mesure la charge du Mac avant et après, et coupe le simulateur au bout de 12 minutes quoi qu'il arrive.
O=build/shots; mkdir -p $O; : > $O/autotest.txt; APP=${APP:-build/sim/Build/Products/Debug-iphonesimulator/App.app}; B=com.plumecoach.app
say(){ echo "[$(date +%T)] $*"; }
lim(){ local n=$1; shift; say "$*"; perl -e 'alarm shift; exec @ARGV or die' "$n" "$@"; local c=$?; say "  -> code $c"; return $c; }
mesure(){ say "== charge : $1 $(sysctl -n vm.loadavg) $(sysctl -n vm.swapusage)"; perl -e 'alarm 25; exec @ARGV' top -l 2 -s 2 -n 10 -o cpu -stats command,cpu,mem | tail -11; }
couper(){ pkill -9 -f launchd_sim; pkill -9 -f CoreSimulator; }
(for t in $(seq 1 144); do sleep 5; kill -0 $$ 2>/dev/null || exit; done; echo "LIMITE : simulateur coupé"; couper) & GARDE=$!
trap 'kill $GARDE $CHASSE 2>/dev/null; couper; say fin' EXIT
echo "processeurs, mémoire : $(sysctl -n hw.ncpu) $(sysctl -n hw.memsize)"
ID=$(xcrun simctl list devices available -j | python3 -c "
import json,sys
d=json.load(sys.stdin)['devices'];L=[(k,x['name'],x['udid']) for k,v in d.items() if 'iOS' in k for x in v]
for n in ('iPhone 17e','iPhone 16e','iPhone 17','iPhone 18 Pro'):
    m=sorted(x for x in L if x[1]==n)
    if m: print(m[0][2]);break")
say "appareil : $ID"; [ -n "$ID" ] || exit 1
mesure "avant simulateur"
# Les widgets d'iOS (chronod et ses extensions) saturent le Mac et ne servent pas ici : on les arrête au fur et à mesure.
(while kill -0 $$ 2>/dev/null; do pkill -9 -x chronod; pkill -9 -f 'RuntimeRoot.*Widget'; sleep 2; done) >/dev/null 2>&1 & CHASSE=$!
lim 60 xcrun simctl boot $ID
lim 240 xcrun simctl bootstatus $ID -b > $O/demarrage.txt 2>&1; tail -3 $O/demarrage.txt
sleep 10; mesure "simulateur seul, sans Plume"
lim 240 xcrun simctl install $ID $APP || exit 1
RACINE=~/Library/Developer/CoreSimulator/Devices/$ID/data/Containers/Data/Application
res(){ ls $RACINE/*/Documents/selftest$1.txt 2>/dev/null | head -1; }
for n in 1 2; do
  lim 60 xcrun simctl launch --terminate-running-process $ID $B
  for i in $(seq 1 60); do [ -n "$(res $n)" ] && break; [ $i = 8 ] && mesure "Plume lancée"; sleep 2; done
  lim 30 xcrun simctl io $ID screenshot $O/lancement$n.png
  F=$(res $n); [ -n "$F" ] && cat "$F" | tee -a $O/autotest.txt
done
if [ "$(grep -c '^FIN' $O/autotest.txt)" != 2 ]; then
  perl -e 'alarm 60; exec @ARGV' xcrun simctl spawn $ID log show --last 5m --style compact --predicate 'process == "App"' > $O/journal.txt; tail -50 $O/journal.txt | cut -c1-300; exit 1
fi
! grep '^KO' $O/autotest.txt
