# MultiConvert

Application du portail **Mes Apps EPS** (en préparation) : créer des modèles de conversion et des barèmes de notation, les tester, les partager (bibliothèque VinzNeuron, autre appareil) et les utiliser comme colonne dans **SuiviProf**.

## Déjà disponible
- `mc-core.js` v1.0 : moteur de conversion commun, utilisé à l'identique par MultiConvert et SuiviProf.
  - Conversions guidées : temps → vitesse, temps → allure, distance en un temps fixe → vitesse (test 6 min, Cooper), palier → vitesse (navette 20 m), VMA → temps de passage, formule a × valeur + b.
  - Barèmes : performance → note, par paliers ou progressif, arrondi, tables filles / garçons.
  - Stockage partagé (même adresse vinztoc.github.io) : `localStorage` « multiconvert_v1 ».

## À venir
Interface MultiConvert (modèles, testeur, import / export), colonne « 🔁 Conversion » dans SuiviProf, intégration au portail.
