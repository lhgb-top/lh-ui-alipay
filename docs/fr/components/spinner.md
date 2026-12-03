# Spinner (indicateur de chargement)

Indicateur de chargement rotatif léger (forme inline du service loading ;
Vant et TDesign proposent tous deux un composant indépendant).

> Adaptation côté appareil : l'anneau SVG tracé de share est dégradé en un
> anneau view + border (trois côtés en currentColor + côté gauche transparent
> ≈ 72 % d'arc) ; l'animation de rotation réutilise la classe share
> `lh-spinner__circle` (images clés `lh-spinner-rotate`) ; les styles share
> n'ont pas de classe modificatrice de dimension : le diamètre passe par le
> style inline `LH_SPINNER_SIZE_PX` (mini=12 / small=14 / medium=20 /
> large=26 / x-large=40).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 16px;">
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 14px; height: 14px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 20px; height: 20px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 26px; height: 26px;"></div></div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-spinner></lh-spinner>
<lh-spinner size="large" color="#2B4C7C"></lh-spinner>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| size | Taille (mini / small / medium / large / x-large ; les valeurs inconnues retombent sur medium) | string | `medium` |
| color | Couleur (en l'absence de valeur, hérite de currentColor) | string | — |

## Events

Le composant est purement indicatif, sans événement de sortie.
