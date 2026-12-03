# Feuille d'actions

Menu d'actions en carte aux coins arrondis en bas de page : liste `items`
(les éléments adjacents partageant le même `group` forment un groupe,
désactivation, couleur personnalisée / couleur danger), titre en haut, bouton
d'annulation en bas. L'affichage est contrôlé via `model-value` (même
convention que dialog) ; le masque est une couche fixed en ligne (les styles
share ne peignent que le panneau lui-même, le masque relève du système
d'overlay de chaque plateforme) ; les transitions d'entrée et de sortie
reposent sur le modificateur `--visible` (transform translateY). Le
regroupement, la désactivation, la fermeture par le masque et les noms de
classe passent par des fonctions pures de share core.

> **Différences entre plateformes (consignées)** : le nom d'événement avec
> deux-points `update:modelValue` ne peut pas être lié en AXML sous la forme
> `on` + CamelCase (entrée déjà consignée dans ce dépôt) ; le composant émet
> toutefois `triggerEvent('update:modelValue')` afin de préserver le contrat
> de nommage des événements sur les six plateformes. **Sur cette plateforme,
> il est recommandé de lier `onSelect` / `onCancel` puis de réécrire
> `model-value` en mode contrôlé** (voir l'exemple ci-dessous) ; la fermeture
> par le masque passe uniquement par `update:modelValue` — si nécessaire,
> désactivez `close-on-click-mask` et fermez de manière contrôlée via le
> bouton d'annulation. `cancel-text` a trois états : non transmis = le bouton
> d'annulation est rendu (texte fourni par repli des locales) ; chaîne vide =
> masqué.

## Utilisation de base

```xml
<lh-action-sheet
  items="{{items}}"
  model-value="{{visible}}"
  onSelect="onSelect"
  onCancel="onCancel"
></lh-action-sheet>
<lh-button type="primary" onTap="onOpen">Ouvrir le panneau</lh-button>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: 'Prendre une photo', group: 'capture' },
      { name: "Choisir dans l'album", group: 'capture' },
      { name: 'Supprimer', color: 'danger' },
    ],
  },
  onOpen() {
    this.setData({ visible: true })
  },
  onSelect(e) {
    this.setData({ visible: false })
    my.showToast({ content: `Sélectionné : ${e.detail.name}` })
  },
  onCancel() {
    this.setData({ visible: false })
  },
})
```

## Titre et description secondaire

```ts
items: [
  { name: 'Enregistrer localement', subname: "Enregistrer l'image originale dans l'album" },
]
```

```xml
<lh-action-sheet title="Sélectionner une action" items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
```

## Regroupement

Les éléments adjacents partageant le même `group` forment un groupe (le
séparateur entre les groupes est pris en charge par les styles) ; les
éléments adjacents sans `group` sont rattachés au même groupe par défaut.

## Désactivation et couleur personnalisée

`disabled` grise l'élément et le rend non cliquable ; `color: 'danger'`
applique la couleur danger, toute autre valeur de couleur non vide est
appliquée en ligne :

```ts
items: [
  { name: "Vider l'historique", color: 'danger' },
  { name: 'Exporter en image', color: '#2B4C7C' },
  { name: 'Bientôt disponible', disabled: true },
]
```

## Bouton d'annulation

Lorsque `cancel-text` n'est pas transmis, le bouton d'annulation est rendu
(texte issu des locales, modifiable via le paquet de langue) ; une chaîne
vide explicite le masque :

```xml
<lh-action-sheet items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
<lh-action-sheet items="{{items}}" model-value="{{visible}}" cancel-text=""></lh-action-sheet>
```

## Masque et zone de sécurité

`close-on-click-mask` vaut `true` par défaut (le clic sur le masque ferme via
`update:modelValue`) ; `safe-area-inset-bottom` vaut `true` par défaut. La
propagation du défilement est interceptée par `catchTouchMove`.

## Accessibilité

Nœud racine `aria-role="dialog"` + `aria-label` (le titre en priorité, sinon
identifiant de repli de share).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Affichage (contrôlé) | `boolean` | `false` |
| items | Liste des actions | `LhActionSheetItem[]` | `[]` |
| title | Titre en haut | `string` | `''` |
| cancel-text | Texte du bouton d'annulation (chaîne vide pour le masquer) | `string` | `undefined` |
| close-on-click-mask | Fermer au clic sur le masque | `boolean` | `true` |
| safe-area-inset-bottom | Marge de la zone de sécurité en bas | `boolean` | `true` |

### LhActionSheetItem

| Champ | Description | Type |
| --- | --- | --- |
| name | Nom affiché | `string` |
| subname | Description secondaire (ligne secondaire en gris) | `string` |
| disabled | Désactiver l'élément (grisé, non cliquable) | `boolean` |
| color | Couleur du texte (`'danger'` → couleur danger ; les autres valeurs en couleur inline) | `string` |
| group | Clé de regroupement (les éléments adjacents de même clé forment un groupe) | `string` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:modelValue | Réécriture contrôlée (non liable en AXML, différence consignée) | `{ visible: boolean }` |
| select | Clic sur un élément disponible (lié recommandé : réécriture pour masquer + traitement métier) | `{ index: number, name: string }` |
| cancel | Clic sur le bouton d'annulation | Aucun |
