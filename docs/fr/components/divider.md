# Séparateur

Séparateur de contenu : lignes de séparation horizontale / verticale, avec ou
sans texte.

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">Chapitre un</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">Chapitre deux</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## Avec texte

> Différences intra-plateforme : les extrémités vue3 / uniapp portent le texte
> via le slot par défaut ; les Mini Programs ne peuvent pas détecter si le slot
> a du contenu, la prop équivalente sur cette extrémité est `text`, et le
> contenu du slot est concaténé et affiché après le texte.

```xml
<lh-divider text="Chapitre un"></lh-divider>
<lh-divider text="À gauche" label-position="left"></lh-divider>
<lh-divider text="Pointillés" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| direction | Orientation (horizontal / vertical) | string | `horizontal` |
| dashed | Tirets | boolean | `false` |
| text | Texte (forme équivalente sur cette extrémité, voir la note de différences ci-dessus) | string | — |
| label-position | Alignement du texte (left / center / right) | string | `center` |
| border-style | Style de bordure (dashed / dotted), prioritaire sur dashed | string | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu ajouté après le texte `text` (voir la note de différences ci-dessus) |
