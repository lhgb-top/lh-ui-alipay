# Barre de navigation

Barre sémantique de navigation au niveau application : titre centré + zones
d'action à gauche et à droite (le texte ou l'icône suffit à déclencher le
rendu), hauteur 44px (alignée avec les jetons navbar de la lignée native),
`fixed` la fixe en haut (z-index 1000, en dessous du floating-panel et de la
pile des couches flottantes) + un bloc de réserve anti-affaissement. La
détection de l'existence de la navigation, les noms de classe et les labels
d'accessibilité passent par des fonctions pures du core share.

> **Notes de plateforme (enregistrées)** : `placeholder` suit la sémantique
> en trois états « suit fixed par défaut » ; les propriétés booléennes des
> Mini Programs n'ont pas de forme indéfinie, elle est donc déclarée avec un
> type quelconque (`type: null`) : non transmis = suit `fixed` ; `false`
> explicite uniquement désactive la réserve. Les icônes passent par les
> classes sémantiques iconfont
> (`lh-iconfont lh-iconfont--{{name}}`), et le nom lu par le lecteur d'écran
> pour le bouton gauche à icône seule utilise le repli « Retour » des
> locales share. Les événements `left-click` / `right-click` sont liés en
> AXML sous la forme `onLeftClick` / `onRightClick` (noms d'événements avec
> tirets → liaison camelCase).

## Utilisation de base

```xml
<lh-navbar title="Détails de la commande" left-text="Retour" left-icon="left" onLeftClick="onBack"></lh-navbar>
```

## Fixation en haut + réserve

Lorsque `fixed` est activé, un bloc de réserve de 44px est rendu par défaut
(`placeholder` suit `fixed` lorsqu'il n'est pas transmis) ; si la mise en
page intègre déjà la réserve, on peut la désactiver explicitement :

```xml
<lh-navbar title="Accueil" fixed="{{true}}"></lh-navbar>
<lh-navbar title="Accueil" fixed="{{true}}" placeholder="{{false}}"></lh-navbar>
```

## Zone d'actions à droite

Le texte et l'icône peuvent s'afficher ensemble :

```xml
<lh-navbar title="Paramètres" right-text="Plus" right-icon="more" onRightClick="onMore"></lh-navbar>
```

## Sans bordure

`bordered` est à `true` par défaut (ligne de séparation inférieure) ;
passez `false` pour la supprimer :

```xml
<lh-navbar title="Navigation épurée" bordered="{{false}}"></lh-navbar>
```

## Accessibilité

Le nœud racine `aria-role="nav"` + `aria-label` (priorité à `title`, sinon
identifiant de repli share) ; le bouton gauche à icône seule possède
également un `aria-label` (priorité à `left-text`, sinon « Retour » des
locales).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre central | `string` | `''` |
| left-text | Texte du bouton gauche (peut s'afficher avec left-icon) | `string` | `''` |
| left-icon | Nom de l'icône gauche | `string` | `''` |
| right-text | Texte du bouton droit (peut s'afficher avec right-icon) | `string` | `''` |
| right-icon | Nom de l'icône droite | `string` | `''` |
| bordered | Ligne de séparation inférieure | `boolean` | `true` |
| fixed | Fixé en haut | `boolean` | `false` |
| placeholder | Réserve anti-affaissement lorsque fixed (non transmis = suit fixed) | `boolean` | `undefined` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| left-click | Clic sur la zone gauche (non émis si la zone gauche n'est pas rendue) | — |
| right-click | Clic sur la zone droite (non émis si la zone droite n'est pas rendue) | — |
