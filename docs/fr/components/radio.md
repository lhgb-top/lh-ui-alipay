# Bouton radio

Règle de sélection (source de vérité share `isRadioChecked`) : `model-value`
est égal à la `value` de l'élément au sens de `Object.is`.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Option A (sélectionné)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Option B</span>
    </label>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-radio label="Option A" value="a" model-value="{{current}}" onChange="onChange"></lh-radio>
<lh-radio label="Option B" value="b" model-value="{{current}}" onChange="onChange"></lh-radio>
```

```ts
Page({
  data: { current: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ current: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Valeur de cet élément | any | — |
| label | Texte de l'étiquette | string | — |
| disabled | Désactivé | boolean | `false` |
| model-value | Valeur actuellement sélectionnée | any | — |
| type | Type sémantique (success / warning / error / info / danger) | string | `primary` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu personnalisé en complément de l'étiquette |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Sélection d'un élément | `{ value }` |
