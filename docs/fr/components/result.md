# Résultat

Page de résultat avec icône d'état + titre + sous-titre + zone d'actions
supplémentaires (fournie par Ant Design Mini / Vant / TDesign).

> Adaptation plateforme : l'icône de résultat s'appuie sur un glyphe iconfont
> (les modèles MP ne prennent pas en charge svg) ; l'icône par défaut selon
> l'état est produite par share getResultIconName ; title / sub-title sont
> des props déclaratives de texte, et le slot par défaut accueille la zone
> d'actions supplémentaires.

<div class="sim-frame">
  <div class="lh-result lh-result--success">
    <div class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 48px;"></div>
    <div class="lh-result__title">Opération réussie</div>
    <div class="lh-result__subtitle">Enregistré dans les brouillons</div>
    <div class="lh-result__extra">Zone d'actions supplémentaires</div>
  </div>
  <div class="lh-result lh-result--error">
    <div class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 48px;"></div>
    <div class="lh-result__title">Échec de l'opération</div>
    <div class="lh-result__subtitle">Anomalie réseau, veuillez réessayer plus tard</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-result status="success" title="Opération réussie" sub-title="Enregistré">
  <view>Le slot par défaut accueille la zone d'actions supplémentaires</view>
</lh-result>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| status | État du résultat (info / success / warning / error) | string | `info` |
| icon | Nom d'icône personnalisé (glyphe iconfont ; chaîne vide = icône par défaut selon l'état) | string | — |
| icon-size | Taille de police de l'icône (px) | number | `64` |
| title | Titre | string | `''` |
| sub-title | Sous-titre | string | `''` |
