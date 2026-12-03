# Menu de navigation

Menu de navigation vertical / horizontal (composant équivalent au Menu de
TDesign).

> Adaptation côté appareil (enregistrée dans l'en-tête) : `items` piloté par
> les données (label / key / disabled / children, en remplacement des
> sous-composants à slot) ; pas de survol — le mode vertical en ligne adopte
> une **ouverture en accordéon** (pilotée par la source de vérité share
> `toggleMenuOpen`, unique-opened en ouverture unique), les modes horizontal
> / replié réutilisent la couche flottante (`.lh-sub-menu__popper` + couche
> d'interception hors de la couche fixed en ligne, le positionnement étant
> une approximation prédéfinie en CSS) ; l'arbre entier est aplati en une
> vue en lignes (AXML n'a pas de template récursif), l'indentation est
> compensée par un `padding-left` en ligne au niveau de la ligne ; la
> navigation au clavier n'est pas implémentée (les Mini Programs n'ont pas
> d'événements clavier). `moveMenuFocus` de share (enveloppe DOM tabIndex,
> déjà @deprecated) n'est pas utilisée.

<div class="sim-frame">
  <div class="lh-menu" style="width: 180px;">
    <div class="lh-sub-menu">
      <div class="lh-sub-menu__title" style="font-size: 13px; padding: 8px 12px;">Espace de travail ▾</div>
      <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px 8px 28px;">Vue d'ensemble</div>
      <div class="lh-menu-item lh-menu-item--active" style="font-size: 13px; padding: 8px 12px 8px 28px;">Analyse</div>
    </div>
    <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px;">Paramètres système</div>
    <div class="lh-menu-item lh-menu-item--disabled" style="font-size: 13px; padding: 8px 12px;">Déconnexion</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-menu active="{{active}}" items="{{items}}" onSelect="onSelect"></lh-menu>
```

```ts
Page({
  data: {
    active: '1-1',
    items: [
      { key: '1', label: 'Espace de travail', children: [{ key: '1-1', label: "Vue d'ensemble" }] },
      { key: '2', label: 'Paramètres système' },
    ],
  },
  onSelect(e) { this.setData({ active: e.detail.key }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| items | Éléments de menu (key / label / disabled / children) | array | `[]` |
| mode | Mode (vertical / horizontal) | string | `vertical` |
| collapse | Replié (vertical uniquement, bande étroite + sous-menu flottant) | boolean | `false` |
| active | Clé actuellement active (contrôlée) | string / number | — |
| open-keys | Clés des sous-menus ouverts (contrôlées ; autogérées si non transmis) | array | — |
| unique-opened | Ouverture exclusive des sous-menus | boolean | `false` |
| z-index | Niveau de la couche flottante (configuration globale si non défini) | number | Configuration globale |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onSelect | Clic sur un élément de menu | `{ key, item, path }` |
| onOpenChange | Ouverture / fermeture d'un sous-menu | `{ openKeys, key, opened }` |
