# Interrupteur

Forme rendue par vue personnalisée (les styles du `<switch>` intégré étant
difficiles à harmoniser entre les plates-formes, le rendu personnalisé
garantit une cohérence visuelle avec chaque extrémité).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-switch checked="{{checked}}" onChange="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## Avec libellés / états

```xml
<lh-switch active-text="Marche" inactive-text="Arrêt"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| checked | État activé (contrôlé) | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| loading | En chargement (les clics sont désactivés, icône rotative affichée) | boolean | `false` |
| size | Taille (mini / small / medium / large / x-large) | string | Configuration globale ou `medium` |
| active-text | Libellé à l'état activé | string | — |
| inactive-text | Libellé à l'état désactivé | string | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Bascule | `{ checked }` |
