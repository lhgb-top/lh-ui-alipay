# Graphique

Graphique statistique (bar en barres / line en courbes / pie en secteurs /
donut en anneau), la légende est cliquable pour basculer l'affichage des séries
/ secteurs, le toucher fait apparaître une info-bulle (TDesign / Ant Design
Mini en fournissent tous deux).

> Adaptation sur terminal : la géométrie, les graduations, la détection des
> touchers et le formatage passent tous par les fonctions pures de share
> `core/chart` ; la couche de dessin canvas consomme les mêmes chaînes de
> path géométriques via `<canvas type="2d">` (analyse et dessin directs, sans
> dépendance de Path2D — la prise en charge de Path2D par le contexte canvas 2d
> d'Alipay n'a pas été testée sur appareil, R3) ; les couleurs du thème sont
> résolues via le computedStyle d'une vue sonde cachée pour lire les jetons
> `var(--lh-chart-*)` (en cas d'échec, repli sur une palette de mêmes sources
> que les jetons, la prise en charge de l'API sonde est listée comme élément de
> vérification sur appareil R3) ; `wx.nextTick` → `setTimeout(0)` ; l'animation
> d'entrée requestAnimationFrame est pilotée par le nœud canvas (à défaut,
> dégradation vers setTimeout 16ms) ; les coins arrondis des barres
> --lh-chart-bar-radius ne sont pas dessinés en v1 (barres à angle droit).

<div class="sim-frame">
  <div class="lh-chart lh-chart--line">
    <div class="lh-chart__legend">
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #2B4C7C;"></span>Revenus</div>
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #5B8C5A;"></span>Dépenses</div>
    </div>
    <div class="lh-chart__canvas" style="height: 160px; display: flex; align-items: center; justify-content: center; color: #8A8A8A; font-size: 12px;">
      canevas canvas 2d (rendu sur appareil)
    </div>
  </div>
  <div class="lh-chart lh-chart--empty">
    <div class="lh-chart__empty">Aucune donnée</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-chart
  type="line"
  data="{{lineData}}"
  height="{{260}}"
  onSelect="onSelect"
></lh-chart>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| type | Type de graphique (bar / line / area / pie / donut) | string | `line` |
| data | Données (étiquettes de catégories labels + séries de données series) | object | `{ series: [] }` |
| height | Hauteur du canevas (px, la largeur suit le conteneur à 100%) | number | `320` |
| animated | Animation d'entrée (pilotée par le rAF du canvas) | boolean | `true` |
| show-legend | Afficher la légende (cliquable pour basculer l'affichage) | boolean | `true` |
| show-tooltip | Info-bulle au toucher | boolean | `true` |
| smooth | line / area : courbe lissée (bézier cubique monotone) | boolean | `false` |
| stack | bar / area : forme empilée | boolean | `false` |
| inner-radius | pie : ratio du rayon intérieur (0 pour un secteur plein ; donut à 0.6 par défaut, valeur la plus basse) | number | `0` |
| empty-text | Texte de l'état sans donnée (chaîne vide → pack de langue chart.empty) | string | `''` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onSelect | Soumission de la donnée touchée au relâchement | `{ label, seriesName, value, x, y }` |
