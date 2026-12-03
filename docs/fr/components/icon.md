# Icône

Les Mini Programs ne gèrent pas `<svg>`, les icônes utilisent des **polices
iconfont** (intégrées en base64, autonomes sans dépendance de fichier de
police).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> Avant utilisation, vous devez importer
> `@lh-ui/alipay/dist/icon/iconfont.acss` dans `app.acss` (voir la
> documentation d'installation).

## Taille

`size` est un nombre et est rendu en px (`fontSize`) :

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## Couleur

La couleur passe par le `style` en ligne (ACSS n'a pas de sémantique
d'héritage de currentColor, la couleur ne peut pas être transmise via une
classe) :

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| name | Nom de l'icône (liste `LH_ICON_SVGS_CONST` de share) | string | — |
| size | Taille (nombre en px) | number / string | Taille de police héritée |
| color | Couleur (valeur de couleur CSS) | string | Couleur héritée |

## Notes

La source des icônes est `src/core/icon/svgs.ts` de `@lh-ui/share`, compilée
en ttf base64 par `build:iconfont` de ce dépôt ; pour ajouter une icône,
modifiez share puis relancez la construction.
