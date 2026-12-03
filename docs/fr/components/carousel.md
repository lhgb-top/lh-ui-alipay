# Carrousel

Carrousel horizontal : encapsulation du `swiper`natif (pas de gestes écrits à la
main), correspondances autoplay / interval / circular + rappel de change
centralisé, points indicateurs dessinés maison (bottom dans le flux du document /
overlay en superposition). Les mathématiques de numéro de page consomment
`@lh-ui/share/lib/core/carousel/logic`.

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    Paysage, première page
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

> **Différences de plateforme (enregistrées)** : AXML natif d'Alipay n'a pas de
> slot à portée, le contenu des pages est écrit directement par l'utilisateur
> dans le slot par défaut sous forme de **`swiper-item`natifs** (forme
> transmise), le nombre de pages est passé via `count` pour les points
> indicateurs dessinés maison — à la différence des trois plateformes web « slot
> par défaut multi-enfants, comptage automatique des pages » et d'uniapp « items à
> pilotage par données » ; `show-arrow` est une forme réservée au bureau web et
> n'est pas rendue sur ce terminal ; les événements natifs du swiper
> utilisent la syntaxe camelCase `onChange`.

## Utilisation de base

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">Première page</view></swiper-item>
  <swiper-item><view class="page">Deuxième page</view></swiper-item>
  <swiper-item><view class="page">Troisième page</view></swiper-item>
</lh-carousel>
```

## Lecture automatique et non circulaire

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">Première page</view></swiper-item>
  <swiper-item><view class="page">Deuxième page</view></swiper-item>
  <swiper-item><view class="page">Troisième page</view></swiper-item>
</lh-carousel>
```

## Contrôlé (model-value)

L'événement de réécriture passe uniformément par `bindChange` (convention établie
dans ce dépôt : le nom d'événement update:model-value en tirets + deux-points ne
peut pas être lié en camelCase dans AXML).

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bindChange="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Numéro de la page courante (contrôlé ; sans transmission, non contrôlé et progression autonome) | `number` | — |
| count | Nombre de pages (pour les points indicateurs maison ; le contenu des pages est écrit directement en swiper-item dans le slot par défaut) | `number` | `0` |
| autoplay | Intervalle de lecture automatique en ms (0 / non transmis = pas de lecture automatique) | `number` | `0` |
| loop | Bouclage (correspondance avec le circular du swiper) | `boolean` | `true` |
| indicator | Forme de l'indicateur | `"dots" \| "none"` | `'dots'` |
| indicator-position | Position de l'indicateur | `"bottom" \| "overlay"` | `'bottom'` |
| height | Hauteur en px | `number` | `200` |
| show-arrow | Flèches gauche/droite du bureau web (non rendue sur ce terminal, emplacement de contrat conservé) | `boolean` | `false` |
| disabled | Désactivé (grisé et lecture automatique arrêtée) | `boolean` | `false` |
| aria-label | Nom accessible (en l'absence de transmission, annonce du numéro de page) | `string` | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| change | Changement de page (lecture automatique / doigt / current programmatique centralisé) | `{ value }` |
| input | Réécriture du numéro de page contrôlé (déclenché avec change lorsque model-value est transmis) | `{ value }` |

## Slots

| Slot | Description |
| --- | --- |
| default (par défaut) | Contenu des pages du carrousel : écrire directement des `swiper-item` natifs, un élément par page |

## Accessibilité

- L'élément racine `aria-role="region"` + `aria-roledescription="carousel"`,
  le nom accessible provient de `aria-label` ou du texte d'annonce du numéro de
  page ; chaque point des indicateurs `aria-label="n / total"`
