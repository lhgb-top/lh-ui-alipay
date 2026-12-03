# Onglets

Sépare des ensembles de données liés entre eux mais relevant de catégories
différentes. Les données des onglets passent par la prop `items` (pilotées par
les données, en remplacement des sous-composants en slot) ; le contenu des
volets est porté par le slot par défaut et rendu conditionnellement selon le
name actif.

> Sémantique contrôlée : changer d'onglet émet uniquement les événements
> `input` / `tab-change`, c'est à la couche externe de réécrire `model-value`.
> La navigation clavier (flèches / Home / End / Delete) n'est pas implémentée,
> l'appareil ne disposant pas d'événements clavier.

<div class="sim-frame">
  <div class="lh-tabs lh-tabs--line">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active">Gestion des utilisateurs</div>
      <div class="lh-tabs__tab">Gestion de la configuration</div>
      <div class="lh-tabs__tab">Gestion des rôles</div>
    </div>
    <div class="lh-tabs__content">Le contenu du volet est rendu conditionnellement selon activeName</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-tabs model-value="{{activeName}}" items="{{items}}" onInput="onTabInput">
  <view a:if="{{activeName === 'user'}}">Volet Gestion des utilisateurs</view>
  <view a:if="{{activeName === 'config'}}">Volet Gestion de la configuration</view>
</lh-tabs>
```

```ts
Page({
  data: {
    activeName: 'user',
    items: [
      { name: 'user', label: 'Gestion des utilisateurs' },
      { name: 'config', label: 'Gestion de la configuration' },
      { name: 'role', label: 'Gestion des rôles', disabled: true },
    ],
  },
  onTabInput(e) { this.setData({ activeName: e.detail.value }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | name de l'onglet actif (v-model contrôlé) | string | — |
| items | Données des onglets (name / label / disabled) | array | `[]` |
| type | Apparence (line lignes / card cartes) | string | `line` |
| closable | Les onglets sont-ils fermables | boolean | `false` |
| addable | Afficher le bouton d'ajout | boolean | `false` |
| tab-position | Position des onglets (top / bottom) | string | `top` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu des volets (l'utilisation rend elle-même de manière conditionnelle selon le name actif) |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onInput | Changement d'onglet actif (canal v-model) | `{ value }` |
| onTabChange | Changement d'onglet actif | `{ name }` |
| onTabRemove | Fermeture d'un onglet | `{ name }` (lorsque l'onglet fermé est l'onglet actif, input / tab-change sont émis conjointement) |
| onTabAdd | Clic sur le bouton d'ajout | — |
