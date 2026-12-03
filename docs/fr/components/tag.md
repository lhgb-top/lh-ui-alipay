# Étiquette

Étiquette destinée au marquage et à la sélection.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">Étiquette</span>
    <span class="lh-tag lh-tag--success">Réussite</span>
    <span class="lh-tag lh-tag--warning">Avertissement</span>
    <span class="lh-tag lh-tag--danger">Danger</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">Arrondi</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">Contour</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-tag type="primary">Étiquette</lh-tag>
<lh-tag type="success">Réussite</lh-tag>
<lh-tag type="warning">Avertissement</lh-tag>
<lh-tag type="danger">Danger</lh-tag>
```

## Fermable

```xml
<lh-tag closable type="primary" onClose="onClose">Fermable</lh-tag>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| type | Type (default / primary / success / warning / danger / info) | string | `default` |
| size | Taille | string | Configuration globale ou `medium` |
| closable | Fermable | boolean | `false` |
| disabled | Désactivé (ne déclenche pas close) | boolean | `false` |
| round | Arrondi | boolean | `false` |
| hit | Forme contour | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Texte de l'étiquette |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onClose | Clic sur le bouton de fermeture | — |
