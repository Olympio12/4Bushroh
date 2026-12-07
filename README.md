# Français pratique

Programme d'un mois pour parler français au quotidien au Bénin, en 30 parties. L'application est centrée sur l'oral : écoute, shadowing, construction de phrases, jeux de rôle et défis oraux, avec des explications en français et en anglais.

## Mettre en ligne sur GitHub Pages

1. Dépose tout le contenu de ce dossier à la racine du dépôt, en gardant le dossier `data/` et le fichier `.nojekyll`.
2. Dans le dépôt, ouvre **Settings > Pages**.
3. Choisis la branche `main` et le dossier `/ (root)`, puis enregistre.
4. Après une ou deux minutes, la page est en ligne à l'adresse `https://compte.github.io/nom-du-depot/`.

GitHub Pages sert le site en HTTPS : le micro fonctionne dans Chrome et Edge (Android et ordinateur) et dans Safari. Firefox n'a pas de reconnaissance vocale : la page passe alors en mode « enregistrement et auto-évaluation ».

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page |
| `style.css` | Visuel : fond beige, gris, vert pour les bonnes réponses, rouge pour le reste |
| `moteur.js` | Voix, micro, comparaison, shadowing, exercices, jeux de rôle, révision |
| `data/reference.js` | Sons, alphabet, verbes, phrases d'exercices, modaux, nombres |
| `data/bloc1.js` à `data/bloc5.js` | Le contenu des 30 parties (6 par bloc) |

## Modifier le contenu

Tout le contenu se trouve dans le dossier `data/`. Le format de chaque élément est expliqué en tête de `data/bloc1.js`. Pour corriger une phrase, une traduction ou une prononciation, il suffit de modifier le fichier du bloc concerné : le moteur n'a pas besoin d'être touché.

## À savoir

- Les transcriptions phonétiques (prononciation pour anglophone et IPA) sont à faire valider par un francophone.
- La progression est enregistrée dans le navigateur de l'appareil. Aucun enregistrement audio ne quitte l'appareil.
- L'application fonctionne aussi en local (double-clic sur `index.html`), sauf la reconnaissance vocale, qui demande une page en HTTPS.
