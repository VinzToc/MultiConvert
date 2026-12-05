# MultiConvert

Application prof (PWA) du portail **MesAppsEPS Prof** : créer des modèles de conversion et des barèmes de notation, les tester, les partager (bibliothèque VinzNeuron, autre appareil) et les utiliser comme colonne dans **SuiviProf**.

Publiée sur https://vinztoc.github.io/MultiConvert/ (GitHub Pages, branche `main`, dossier `/`).

## Fonctions
- **Conversions guidées** (sans formule à écrire) : temps → vitesse, temps → allure, distance en un temps fixe → vitesse (test 6 min, Cooper), palier → vitesse (navette 20 m), vitesse → allure, VMA → temps de passage, formule a × valeur + b. Modèles « en un geste ».
- **Barèmes de notation** : performance (temps, distance, vitesse, nombre) → note, par paliers ou progressifs, note sur N, arrondi, tables filles / garçons et table « adapté » (élèves à besoins particuliers). Générateur de table régulière, collage depuis un tableur, tri.
- **Évaluer** (onglet) : barème + classe ou groupe d'enseignement + date (élèves de MesAppsEPS Prof via `eps-core.js`, même logique de classes / groupes que CompEval). Pour chaque élève, échelle curseur verticale graduée par les seuils du barème (meilleure performance en haut), saisie exacte, table automatique (sexe du portail ; barème adapté retenu par élève dans `EV.ad`), Présent / Absent / Dispensé, commentaire, récapitulatif et export .xlsx.
  Saisies locales : `localStorage` « multiconvert_eval_v1 ». Portail : `EPS.setExt('multiconvert', id, {lignes})`, une ligne par élève, barème et date — colonnes `Date`, `Évaluation`, `Table`, `Performance`, `Valeur` (unités de base), `Note`, `Sur`, `Statut`, `Commentaire` ; reprises automatiquement depuis le portail (autre appareil).
- **Transfert vers SuiviProf** (onglet Évaluer, comme CompEval) : écrit dans le carnet SuiviProf (`SuiviProfEPS_carnet_v1`), séance de même date et de même classe / groupe (créée si un cycle couvre la date), une colonne de performance (Temps, Distance ou Nombre) et une colonne `conv` liée (`o.link`, `o.m` copie du barème, `o.src`, `o.moy`, `o.adapt`, `o.sx`). Absents / dispensés → Appel / Dispense si vides. Retour : SuiviProf recopie les performances saisies dans `multiconvert_eval_v1` (liste `pend`), que MultiConvert enregistre dans MesAppsEPS Prof.
- **Bibliothèque VinZ'Neuron** : bouton « 📚 Télécharger depuis la bibliothèque » → `bibliotheque.html?app=multiconvert&depuis=multiconvert`. Sur la page, « ⬇ Télécharger et importer » envoie le modèle sur le canal `BroadcastChannel('vinzneuron-biblio')` `{type:'import', app, id, data}` ; MultiConvert l'importe (même règle que l'import de fichier) et répond `{type:'ack', id, ok, msg}`. Sans réponse en 1,6 s, la page télécharge le fichier. Le lien `#modele=…` (module commun `biblio-partage.js`) reste géré.
- **Testeur** : une valeur ou une liste, courbe du barème.
- **Partage** : export .json d'un modèle (`{app:'multiconvert', type:'modele', v:1, modele}`) ou de tous (`type:'modeles', list`), import (un modèle déjà présent n'est remplacé que par une version plus récente, champ `maj`).

## Moteur commun

`mc-scale.js` : échelle curseur verticale (API `MCS.scale`, `MCS.html`, `MCS.bind`, `MCS.move`), **fichier identique** dans MultiConvert (onglet Évaluer) et SuiviProf (fenêtre de la colonne Conversion en saisie directe).

`mc-core.js` (v1.1, barème adapté : table `rows.A`, `bareme.adapte`, `MC.apply(m, x, {sexe, adapte})`) : moteur de conversion, **fichier identique** dans MultiConvert et SuiviProf (à copier tel quel dans les deux dépôts à chaque modification).
Stockage partagé (même adresse vinztoc.github.io) : `localStorage` « multiconvert_v1 » = `{v:1, maj, list:[modèles]}`.

## Dans SuiviProf
Colonne « 🔁 Barème MultiConvert » (anciennement « Conversion ») : choix d'un modèle et d'une colonne source ; le modèle est copié dans la colonne (bouton « Appliquer la version à jour » quand il a été modifié dans MultiConvert). Un barème peut compter dans la moyenne, avec un coefficient ; le sexe des élèves vient du portail (colonne Sexe de l'export Pronote).

## Fichiers
`index.html` (appli), `mc-core.js` (moteur), `eps-core.js` (base élèves partagée de MesAppsEPS Prof, copie identique), `version.js` (seul endroit où changer la version), `nouveautes.json` + `nouveautes.js` (fenêtre Nouveautés), `footer.js` (bandeau commun et carte d'installation), `sw.js` (hors ligne), `manifest.webmanifest`, `icons/`.
