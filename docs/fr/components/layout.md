# Conteneur de mise en page

Conteneur de squelette de page : `lh-layout` + `lh-header` / `lh-aside` /
`lh-main` / `lh-footer`.

<div class="sim-frame">
  <div class="lh-layout lh-layout--vertical" style="height: 180px; border: 1px solid #d8d3cc; border-radius: 8px; overflow: hidden;">
    <div class="lh-layout-header" style="padding:10px;background:#dfe8f5;color:#3a5a8c;font-size:12px;text-align:center;">Barre supérieure</div>
    <div class="lh-layout-main" style="padding:10px;background:#fff;color:#5a5a5a;font-size:12px;text-align:center;flex:1;">Zone principale</div>
    <div class="lh-layout-footer" style="padding:10px;background:#f5f2ec;color:#8a8a8a;font-size:12px;text-align:center;">Barre inférieure</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base (haut - milieu - bas)

```xml
<lh-layout direction="vertical" style="height: 400rpx;">
  <lh-header>Barre supérieure</lh-header>
  <lh-main>Zone principale</lh-main>
  <lh-footer>Barre inférieure</lh-footer>
</lh-layout>
```

## Structure avec barre latérale

```xml
<lh-layout>
  <lh-aside width="80">Barre latérale</lh-aside>
  <lh-layout direction="vertical">
    <lh-header>Barre supérieure</lh-header>
    <lh-main>Zone principale</lh-main>
  </lh-layout>
</lh-layout>
```

## Layout Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| direction | Direction d'arrangement (horizontal / vertical ; en présence d'un Aside, utiliser horizontal + imbrication) | string | `horizontal` |

## Aside Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| width | Largeur de la barre latérale (number est interprété en px) | number / string | `300` |
| extra-class | Nom de classe personnalisé (fusionné dans le class du conteneur) | string | `''` |

## Header / Main / Footer Props

Les trois composants conteneurs partagent la même définition de props ; les
règles de style se trouvent dans le produit sanitisé de lh-layout, réutilisé
via `styleIsolation: 'shared'`.

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| extra-class | Nom de classe personnalisé (fusionné dans le class du conteneur) | string | `''` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu du conteneur (les cinq composants sont de purs conteneurs à slot) |
