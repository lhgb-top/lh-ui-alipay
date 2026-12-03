# Espacement

Espacement cohérent entre les composants ; les paliers prédéfinis sont mappés
sur les jetons spacing, et les valeurs en pixels sont également prises en
charge.

<div class="sim-frame">
  <div class="lh-space lh-space--horizontal lh-space--medium" style="margin-bottom: 16px;">
    <button class="lh-button lh-button--default lh-button--small">A</button>
    <button class="lh-button lh-button--default lh-button--small">B</button>
    <button class="lh-button lh-button--default lh-button--small">C</button>
  </div>
  <div class="lh-space lh-space--vertical lh-space--large">
    <button class="lh-button lh-button--primary lh-button--small">Vertical large</button>
    <button class="lh-button lh-button--default lh-button--small">Vertical large</button>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-space size="small">
  <lh-button size="small">Bouton 1</lh-button>
  <lh-button size="small">Bouton 2</lh-button>
</lh-space>
```

## Vertical et espacement personnalisé

```xml
<lh-space direction="vertical" size="large">
  <lh-button>Premier élément</lh-button>
  <lh-button>Deuxième élément</lh-button>
</lh-space>

<!-- Nombre en pixels / tableau [horizontal, vertical] (littéral AXML
     direct, sans data) -->
<lh-space size="{{12}}">…</lh-space>
<lh-space size="{{[8, 16]}}">…</lh-space>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| direction | Sens d'agencement (horizontal / vertical) | string | `horizontal` |
| size | Espacement : `small` / `medium` / `large` / nombre en pixels / [horizontal, vertical] | string / number / number[] | `medium` |
| wrap | Retour à la ligne (horizontal uniquement) | boolean | `true` |
| alignment | Alignement (start / center / end / baseline) | string | `start` |

## Slots

| Slot | Description |
| --- | --- |
| default | Éléments enfants du conteneur d'espacement |
