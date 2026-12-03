# Grille

Grille CSS à 24 colonnes : conteneur `lh-row` + colonnes `lh-col`.

> Différences intra-plateforme : les points de rupture responsive (xs~xl) ne
> sont pas proposés — les Mini Programs n'ont pas de matchMedia (l'extrémité MP
> d'uniapp est également fixée en repli xs) ; `gutter` (l'espacement entre
> colonnes) est temporairement absent (diffusé via provide/inject sur
> l'extrémité uniapp, mécanisme absent des Mini Programs).

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## Décalage de colonnes et alignement

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8" offset="8"><view>offset 8</view></lh-col>
</lh-row>

<lh-row justify="space-between" align="middle">
  <lh-col span="6"><view>…</view></lh-col>
  <lh-col span="6"><view>…</view></lh-col>
</lh-row>
```

## Row Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| justify | Répartition sur l'axe principal (start / center / end / space-between / space-around) | string | `start` |
| align | Alignement sur l'axe transversal (top / middle / bottom ; center est un alias de compatibilité de middle) | string | `top` |
| wrap | Retour à la ligne | boolean | `true` |

## Row Slots

| Slot | Description |
| --- | --- |
| default | Colonnes de la grille (lh-col) |

## Col Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| span | Nombre de colonnes occupées (système à 24 colonnes, 0 = aucune colonne occupée, uniquement le positionnement) | number | `24` |
| offset | Nombre de colonnes de décalage à gauche | number | `0` |
| push | Nombre de colonnes de translation vers la droite | number | `0` |
| pull | Nombre de colonnes de translation vers la gauche | number | `0` |

## Col Slots

| Slot | Description |
| --- | --- |
| default | Contenu de la colonne |
