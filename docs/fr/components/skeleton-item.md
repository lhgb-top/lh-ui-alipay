# SkeletonItem (élément de squelette)

Bloc espace réservé de squelette à vue unique (variantes text / rect / circle),
utilisable seul pour assembler des scénarios de squelette à la demande ;
pour les squelettes complets (lignes + avatar), utilisez lh-skeleton.

> Adaptation côté appareil : les styles réutilisent share styles/skeleton
> (l'acss est généré par build-styles sous l'alias skeleton, même source que
> lh-skeleton).

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 180px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--rect" style="width: 96px; height: 60px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--circle" style="width: 48px; height: 48px;"></div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-skeleton-item variant="rect" style="width: 96px; height: 60px;"></lh-skeleton-item>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| variant | Forme du bloc réservé (text / rect / circle) | string | `text` |
| animated | Activer l'animation (shimmer) | boolean | `true` |
