# Progression circulaire

Progression en anneau : un canevas `<canvas type="2d">` porte le cercle de la
piste et l'arc de progression (dessin direct par les fonctions pures
`drawCircleTrack` / `drawCircleArc` de share, la géométrie et les conversions
d'angle sont de même source que le terminal web), le texte est superposé au
centre de l'anneau par une `view` en positionnement absolu. Composant
purement contrôlé, sans événement.

> **Différences de plateforme (enregistrées)** : les modèles de Mini Program ne
> prennent pas en charge SVG (les formes `__svg` / `__track` / `__arc` de share
> sont destinées au terminal web) ; ce terminal consomme les mêmes conversions
> géométriques via canvas 2d ; la chaîne d'obtention du contexte du canvas est
> alignée sur le composant lh-chart de ce dépôt
> (`SelectorQuery.fields({ node: true })`). Le `strokeStyle` de canvas 2d ne
> résout pas `var(--lh-*)` : lorsque `color` / `track-color` ne sont pas
> explicitement transmis, repli sur des constantes de même source que les
> jetons clairs (en mode sombre, la couleur de l'arc du canvas ne bascule pas
> avec la classe `.dark` ; pour une couleur d'arc sombre, transmettez
> explicitement `color`) — même approche enregistrée que pour la forme circle
> de lh-progress. `format` est une propriété de type fonction, non prise en
> charge par la liaison de données des Mini Programs ; sur terminal elle vaut
> toujours null et le texte est figé sur le pourcentage arrondi suivi du signe
> pourcent.

## Utilisation de base

`model-value` est contrôlé (0-100, écrêtage automatique) :

```xml
<lh-circle-progress model-value="{{50}}" />
```

## Taille et épaisseur du trait

`size` est le diamètre de l'anneau (px), `stroke-width` est l'épaisseur du
trait (px) :

```xml
<lh-circle-progress model-value="{{70}}" size="{{80}}" />
<lh-circle-progress model-value="{{70}}" size="{{160}}" stroke-width="{{14}}" />
```

## Couleurs personnalisées

`color` accepte une chaîne de couleur unique ou un tableau de couleurs pour un
dégradé (le premier et le dernier élément du tableau servent d'extrémités du
dégradé) ; `track-color` est la couleur de la piste :

```xml
<lh-circle-progress model-value="{{60}}" color="#B23A3A" />
<lh-circle-progress model-value="{{75}}" color="{{['#2B4C7C', '#C4A35A']}}" />
<lh-circle-progress model-value="{{45}}" color="#5B8C5A" track-color="#EEE9E2" />
```

## Direction et angle de départ

`clockwise` (true par défaut) contrôle le sens de progression de l'arc ;
`start-angle` est l'angle de départ (en degrés, 0 = direction de 12 heures,
sens horaire positif) :

```xml
<lh-circle-progress model-value="{{65}}" clockwise="{{false}}" />
<lh-circle-progress model-value="{{65}}" start-angle="{{90}}" />
```

## Forme des extrémités et masquage du texte

`linecap` est la forme des extrémités du trait (`round` / `butt` / `square`,
round par défaut) ; `show-text` désactive le texte par défaut à l'intérieur de
l'anneau (le nom de classe racine reçoit le modificateur `--no-text`) :

```xml
<lh-circle-progress model-value="{{55}}" linecap="butt" />
<lh-circle-progress model-value="{{55}}" show-text="{{false}}" />
```

## Accessibilité

Le nœud racine porte `aria-role="progressbar"` + la sémantique de domaine de
valeurs `aria-valuenow / aria-valuemin / aria-valuemax` ; `label` fournit un
nom accessible personnalisé :

```xml
<lh-circle-progress model-value="{{80}}" label="Progression du téléchargement de fichier" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Pourcentage de progression 0-100 (contrôlé, écrêtage automatique) | `number` | `0` |
| size | Dimension de l'anneau en px (diamètre) | `number` | `120` |
| stroke-width | Épaisseur du trait en px | `number` | `6` |
| color | Couleur de progression : couleur unique ou tableau de couleurs de dégradé | `string \| string[]` | `''` |
| track-color | Couleur de la piste | `string` | `''` |
| clockwise | Sens horaire | `boolean` | `true` |
| start-angle | Angle de départ (en degrés, 0 = direction de 12 heures) | `number` | `0` |
| show-text | Afficher le texte du pourcentage par défaut | `boolean` | `true` |
| format | Formateur du texte (propriété de fonction non prise en charge sur terminal, emplacement réservé) | `null` | `null` |
| linecap | Forme des extrémités du trait | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | Nom accessible | `string` | `''` |

## Aucun événement

Ce composant est un composant d'affichage purement contrôlé, il n'émet aucun
événement.
