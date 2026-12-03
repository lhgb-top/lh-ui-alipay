# Transfert

Transfert par cases à cocher à double panneau : panneau gauche (source) et
panneau droit (cible), chacun doté d'une zone de recherche et d'une sélection
globale ; les boutons centraux déplacent les éléments cochés.

> Notes de plateforme : les listes à deux colonnes défilent verticalement via
> scroll-view ; les cases à cocher utilisent la balise native `<checkbox>` (un
> onTap sur toute la ligne déclenche la coche) ; la case native n'ayant pas
> d'état indeterminate, la sélection partielle ne se traduit que par le texte
> de comptage. La navigation clavier n'est pas implémentée, l'appareil ne
> disposant pas d'événements clavier. Les titres des panneaux / les textes d'état
> vide proviennent par défaut du paquet linguistique, surchargeables via
> `left-title` / `right-title`.

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 8px; padding: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> Liste 1</span>
        <span class="lh-transfer-panel__count">4 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <input class="lh-transfer-panel__search" placeholder="Saisir le contenu de la recherche" style="width: 100%; box-sizing: border-box; padding: 4px 8px; font-size: 13px;" />
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" /> Pomme</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" /> Raisin</div>
        </div>
      </div>
    </div>
    <div class="lh-transfer__actions" style="display: flex; flex-direction: column; gap: 4px;">
      <button class="lh-transfer__button">›</button>
      <button class="lh-transfer__button">‹</button>
    </div>
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> Liste 2</span>
        <span class="lh-transfer-panel__count">2 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> Banane</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> Mangue</div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-transfer
  data="{{transferData}}"
  value="{{value}}"
  onInput="onTransferInput"
  onChange="onTransferChange"
></lh-transfer>
```

```ts
Page({
  data: {
    value: [2, 4],
    transferData: [
      { key: 1, label: 'Pomme' },
      { key: 2, label: 'Banane' },
      { key: 3, label: 'Raisin', disabled: true },
      { key: 4, label: 'Mangue' },
    ],
  },
  onTransferInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onTransferChange(event) {
    const d = event.detail ?? {}
    console.log('transfer change', d.value, d.direction)
  },
})
```

Lorsqu'un tableau est transmis à `value`, le composant est contrôlé (équivalent
du modelValue des autres plateformes) et l'événement `input` doit être réécrit
par la couche externe ; sans `value`, c'est l'état interne du composant qui
prévaut. Les coches ne sont que des brouillons : ce n'est qu'au clic sur les
boutons centraux que le déplacement a lieu et émet `input` / `change`
(`direction` vaut `left-to-right` / `right-to-left`).

## Titres de panneau personnalisés et désactivation

```xml
<lh-transfer data="{{transferData}}" left-title="Fruits non sélectionnés" right-title="Fruits sélectionnés"></lh-transfer>
<lh-transfer data="{{transferData}}" disabled></lh-transfer>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Ensemble des clés de la zone source (gauche) ; tableau = contrôlé, état interne sinon | array | — |
| data | Données complètes (réparties à gauche / à droite selon la key ; un item peut être disabled) | array | `[]` |
| left-title | Titre du panneau gauche (paquet linguistique si non transmis) | string | Paquet linguistique `transfer.sourceTitle` |
| right-title | Titre du panneau droit (paquet linguistique si non transmis) | string | Paquet linguistique `transfer.targetTitle` |
| disabled | Désactivé | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onInput | Synchronisation de la valeur (sémantique v-model, en mode contrôlé value doit être réécrit) | `{ value }` |
| onChange | Émis après un déplacement | `{ value, direction }` |
