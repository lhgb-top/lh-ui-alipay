# Fil d'Ariane

Affiche le chemin de la page courante et permet de revenir rapidement à
n'importe quelle page précédente. Les éléments passent par la prop `items`
(pilotage par les données, en remplacement des sous-composants par slot).

> Le saut de lien est piloté par événements : le clic sur un élément non
> final muni d'un `to` émet `item-click { index, item, to }`, et c'est
> l'utilisateur qui exécute lui-même `my.navigateTo` (le composant ne couple
> pas l'API de navigation). Le clic sur les points de suspension déplie tous
> les éléments (état interne expanded ; une fois déplié, maxItems n'a plus
> d'effet).

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">Accueil</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">Gestion des événements</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">Détails de l'événement</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-breadcrumb items="{{items}}" onItemClick="onItemClick"></lh-breadcrumb>
```

```ts
Page({
  data: {
    items: [
      { label: 'Accueil', to: '/pages/index/index' },
      { label: 'Gestion des événements', to: '/pages/index/index' },
      { label: "Détails de l'événement" },
    ],
  },
  onItemClick(e) {
    // Seuls les éléments non finaux avec to répondent (l'élément final est la position courante)
    if (e.detail.to) my.navigateTo({ url: e.detail.to })
  },
})
```

## Repli

```xml
<lh-breadcrumb items="{{longItems}}" max-items="{{3}}"></lh-breadcrumb>
```

Règle de repli : premier élément + points de suspension + `maxItems - 1`
derniers éléments ; une valeur inférieure à 2 signifie aucun repli.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| items | Données des éléments du fil d'Ariane (label / to) | array | `[]` |
| separator | Caractère séparateur | string | `/` |
| max-items | Nombre maximal d'éléments visibles (pas de repli si inférieur à 2) | number | `0` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onItemClick | Clic sur un élément non final muni d'un to | `{ index, item, to }` |
