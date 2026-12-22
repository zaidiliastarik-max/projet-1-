#!/bin/bash
# Installe l'appli dans un iPhone simulé, la lance deux fois et lit l'autotest. Chaque commande a une limite de temps.
O=build/shots; mkdir -p $O; APP=build/sim/Build/Products/Debug-iphonesimulator/App.app; B=com.plumecoach.app
lim(){ local n=$1; shift; echo "[$(date +%T)] charge $(sysctl -n vm.loadavg) : $*"; perl -e 'alarm shift; exec @ARGV or die' "$n" "$@"; local c=$?; [ $c = 0 ] || echo "  -> code $c"; return $c; }
exec > >(tee $O/deroule.txt) 2>&1
xcrun simctl list devices available | grep -E '^--|iPhone' | tee $O/appareils.txt
ID=$(xcrun simctl list devices available -j | python3 -c "
import json,sys
d=json.load(sys.stdin)['devices'];L=[(k,x['name'],x['udid']) for k,v in d.items() if 'iOS' in k for x in v]
for n in ('iPhone 18 Pro','iPhone 17','iPhone Air'):
    m=sorted(x for x in L if x[1]==n)
    if m: print(m[0][2]);break")
trap 'lim 60 xcrun simctl shutdown $ID' EXIT
echo "appareil : $ID"; sysctl -n hw.ncpu hw.memsize; [ -n "$ID" ] || exit 1
lim 60 xcrun simctl boot $ID
lim 300 xcrun simctl bootstatus $ID -b | tail -3
lim 120 xcrun simctl install $ID $APP || exit 1
D=$(xcrun simctl get_app_container $ID $B data); echo "données : $D"
for n in 1 2; do
  lim 60 xcrun simctl terminate $ID $B 2>/dev/null
  lim 90 xcrun simctl launch $ID $B
  for i in $(seq 1 50); do [ -f "$D/Documents/selftest$n.txt" ] && break; sleep 2; done
  lim 30 xcrun simctl io $ID screenshot $O/lancement$n.png
  cat "$D/Documents/selftest$n.txt" | tee -a $O/autotest.txt
done
if [ "$(grep -c '^FIN' $O/autotest.txt)" != 2 ]; then
  lim 60 xcrun simctl spawn $ID log show --last 8m --style compact --predicate 'process == "App"' | grep -v "^$" | tail -150 > $O/journal.txt; tail -40 $O/journal.txt; exit 1
fi
! grep '^KO' $O/autotest.txt
