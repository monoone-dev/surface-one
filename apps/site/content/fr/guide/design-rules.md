---
title: "Règles de design"
description: "Ce qu'est un bon écran construit avec SurfaceOne : les règles que suit IndexOne, pour chaque app."
order: 8
---

Les tokens et les composants donnent à chaque app les mêmes pièces. Ces règles disent comment les assembler pour qu'un écran de n'importe quelle app MonoOne se lise de la même façon. Elles viennent d'IndexOne, et le skin Surface est fait pour qu'on les suive facilement.

## Ce que chaque écran doit faire

- **Une question.** Écrivez la question de l'écran en une phrase avant de le construire. Le plus grand élément de l'écran y répond.
- **Les données d'abord.** Le premier vrai objet (une ligne, une note, une réponse) commence dans les 30 % supérieurs d'une fenêtre de 1440×900. Recherche, filtres, onglets et titres partagent cet espace, et un contrôle dont personne n'a besoin maintenant passe dans un menu.
- **La tâche principale est à un clic.** Nommez-la et faites-en le seul bouton plein de l'écran.
- **De vrais mots.** Employez les mots qu'une personne emploie au travail. L'état interne n'arrive jamais à l'écran.
- **De vrais états.** Chaque écran a ses états vide, de chargement, d'erreur et sans permission. Un contrôle désactivé reste lisible et dit pourquoi il l'est.

## Motifs à éviter

- **Des libellés en capitales espacées sur chaque section.** Écrivez en minuscules, 12–14 px, en gris. Au plus un libellé en capitales par écran.
- **Des mots d'ingénieur** comme « Synced to sequence 12 ». Dites ce que la personne obtient : « À jour ».
- **Une entreprise fictive comme placeholder.** Un libellé au-dessus du champ ; le placeholder ne montre que le format.
- **Une rangée de boutons à contour identiques avec un bouton destructif parmi eux.** Une action principale, le reste plus discret. L'action destructive vient en dernier, seule, et nomme sa conséquence.
- **Une pastille d'état à côté d'un bouton d'une autre hauteur.** Une ligne, une seule hauteur de contrôle : l'état à gauche, l'action à droite.
- **Une carte dans une carte dans une boîte de dialogue.** Une section est un titre et un panneau. Pas de panneau dans un panneau.
- **Une icône dans un carré teinté, ou une pastille saturée.** Une simple icône grise de 16 px ou rien ; les pastilles ont une teinte pâle et un texte foncé de la même couleur.
- **Le même état sur chaque ligne.** N'affichez un état que s'il diffère de la normale ou demande une action.
- **Une chasse fixe pour les dates et les durées.** La police du texte avec des chiffres tabulaires. La chasse fixe est réservée aux identifiants, clés et au code.
- **Un nom tronqué pour laisser place à ses détails.** Le nom l'emporte ; les détails passent dans une infobulle ou sur une deuxième ligne.
- **Des icônes colorées par type d'objet.** Un seul jeu d'icônes grises. La couleur ne marque qu'un état ou ce qui demande une action.
- **L'interface avant les données.** Voir « Les données d'abord ».
- **Un épais anneau d'accent au repos.** Un anneau de focus marqué seulement pour le clavier ; un champ au repos reste calme.
- **Des tirets longs dans les libellés.** Des libellés courts : « Vos moteurs », pas « Avancé — vos propres moteurs cloud ».

## Réglages

- Une vue couvre un domaine, et son nom est le titre.
- Chaque section est un titre, une ligne de description et un panneau de lignes séparées par des filets.
- Un seul modèle d'enregistrement par vue : chaque contrôle s'enregistre seul, ou un bouton Enregistrer par panneau. Jamais les deux.
- Montrez ce que produit un réglage, par exemple où va le texte ou quel moteur répond.
- Masquez les options qui ne s'appliquent pas ici.

## Texte, couleur et surfaces

- Les titres font 18–24 px. Rien en dessous de 11 px.
- La couleur va sur les données, l'état et l'unique action principale, pas sur l'interface.
- Chaque surface a une bordure ou une ombre, jamais les deux. Seul ce qui flotte a une ombre.
- Pas de dégradés, de verre ni de halos sur les fonds, boutons, cartes ou textes. Seule exception : le fond peint derrière le verre de la fenêtre, sur lequel le contenu ne repose jamais.
- Tableaux et listes utilisent filets et alignement : pas de lignes zébrées ni de bandeau d'en-tête, et les nombres alignés à droite.
- Les données d'exemple ont l'air vraies et s'additionnent. Pas d'Acme, de Lorem ipsum ni de Jean Dupont.

## Avant de montrer un écran

Répondez par écrit en regardant des captures à 1440 et 1024 px :

- Le plus grand élément répond-il à la question de l'écran, et est-il lu en premier ?
- Chaque bloc partage-t-il les bords gauche et droit ? Y a-t-il une bande morte ou une carte étirée ?
- La couleur est-elle seulement sur les données, l'état et l'action principale ?
- Y a-t-il des mots internes ou d'ingénieur ?
- L'un des motifs à éviter apparaît-il sur cet écran ?

Corrigez les trois pires et regardez de nouveau, trois tours au plus.

## Produits de référence

Comparez un écran au produit désigné pour son type de travail. Reprenez leur façon d'ordonner, de hiérarchiser et d'espacer ; ne copiez pas leur marque. SurfaceOne fournit toujours les tokens et les composants.

- **Linear** — listes, lignes, états, réglages, une interface discrète.
- **ClickUp** — hiérarchie des espaces de travail, changer de vue sur les mêmes éléments.
- **Claude Desktop** — une conversation : fil, zone de saisie, sources, liste des conversations.
- **Codex desktop** — étapes de travail visibles, tâches longues, liste des conversations.

::note
Ces règles adaptent les règles d'écrans de Taste Skill (MIT, `github.com/Leonxlnx/taste-skill`). Les valeurs derrière elles — un seul rayon de 12 px, des lignes calmes, une seule action pleine — sont les valeurs par défaut du skin Surface ; voir [Thème](/theme).
::
