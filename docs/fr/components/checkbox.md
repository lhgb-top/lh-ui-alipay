# Case à cocher

Forme de vue dessinée maison (le visuel du composant est identique sur tous les
terminaux), la marque de cochage utilise l'iconfont.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Cochée</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Non cochée</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Désactivée</span>
    </label>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base (élément unique contrôlé)

```xml
<lh-checkbox label="Accepter le contrat utilisateur" checked="{{checked}}" onChange="onChange"></lh-checkbox>
```

```ts
Page({
  data: { checked: false },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## Multisélection en liste (ensemble géré manuellement)

```xml
<lh-checkbox
  a:for="{{options}}"
  a:key="value"
  label="{{item.label}}"
  value="{{item.value}}"
  checked="{{selected.includes(item.value)}}"
  data-value="{{item.value}}"
  onChange="onItemChange"
></lh-checkbox>
```

```ts
Page({
  data: {
    options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    selected: ['a'] as string[],
  },
  onItemChange(event) {
    const { checked } = event.detail
    const value = event.currentTarget.dataset.value
    const next = checked
      ? [...this.data.selected, value]
      : this.data.selected.filter((v) => v !== value)
    this.setData({ selected: next })
  },
})
```

> Une P1 fournira le composant `lh-checkbox-group` prenant en charge la
> sémantique d'ensemble (alignement avec les composants de formulaire des
> autres terminaux).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Valeur de cet élément (collectée en mode ensemble) | any | — |
| label | Texte de l'étiquette | string | — |
| disabled | Désactivée | boolean | `false` |
| checked | État coché contrôlé | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu personnalisé en complément de l'étiquette |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Basculement | `{ checked, value }` |
