# Menu déroulant

Menu à pilotage par données (prop `items`) : le déclenchement se fait par clic
sur le déclencheur avec une ouverture contrôlée, et le clic sur un élément émet
l'événement `command`.

> Adaptation sur ce terminal : le positionnement du menu repose sur des
> classes préréglées placement (CSS pur), sans mesure DOM ; la couche
> d'interception hors zone est un élément structurel (positionnement fixed en
> ligne), sans classe BEM correspondante dans share. Le déclenchement hover et
> les délais showAfter / hideAfter sont une sémantique souris, ignorés sur ce
> terminal.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">Ouvrir le menu</button>
    <div class="lh-dropdown__menu" style="position: absolute; top: 100%; left: 0; min-width: 140px;">
      <div class="lh-dropdown__item">Nouveau fichier</div>
      <div class="lh-dropdown__item">Importer un fichier</div>
      <div class="lh-dropdown__item lh-dropdown__item--disabled">Enregistrer</div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-dropdown
  visible="{{visible}}"
  items="{{items}}"
  onVisibleChange="onVisibleChange"
  onCommand="onCommand"
>
  <lh-button>Ouvrir le menu</lh-button>
</lh-dropdown>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { label: 'Nouveau fichier', command: 'new' },
      { label: 'Importer un fichier', command: 'import' },
      { label: 'Enregistrer', command: 'save', disabled: true },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onCommand(e) { this.setData({ visible: false }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| visible | Affiché ou non (contrôlé) | boolean | `false` |
| items | Éléments de menu (label / command / disabled / divided) | array | `[]` |
| placement | Position d'apparition (top / bottom / left / right ainsi que -start/-end) | string | `bottom-start` |
| trigger | Mode de déclenchement (seul click est effectif sur ce terminal) | string | `click` |
| disabled | Déclencheur désactivé | boolean | `false` |
| hide-on-click | Ferme après un clic sur un élément de menu | boolean | `true` |
| max-height | Hauteur maximale du menu | number / string | — |
| popper-class | Classe personnalisée de la couche flottante | string | — |
| z-index | Niveau z (configuration globale si non défini) | number | Configuration globale |

## Slots

| Slot | Description |
| --- | --- |
| default | Déclencheur |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onVisibleChange | Changement d'affichage | `{ visible }` |
| onCommand | Clic sur un élément de menu | `{ command, item, index }` |
| onClose | Fermeture | — |
