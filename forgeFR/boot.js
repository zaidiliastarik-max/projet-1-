// Avant l'affichage : accueil pour les nouveaux, appli directement pour les autres.
try{ var L = localStorage; if (!L.getItem('forge-auth') && !L.getItem('forge-noaccount') && !(JSON.parse(L.getItem('seche-muscle-v1') || '{}').profile)) document.documentElement.classList.add('out'); }catch(e){}
