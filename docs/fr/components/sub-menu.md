# SubMenu (sous-menu)

Sous-menu de navigation (titre + flèche + panneau inline vertical), à
utiliser avec le conteneur data-driven lh-menu ou à assembler librement.

> Adaptation côté appareil : le contexte wxapp (mode / collapse / openeds)
> est diffusé par le conteneur via les relations, avec deux formes : inline
> vertical / repli horizontal en pop-out (root-portal + popper) ; côté
> Alipay, le conteneur est un composant unique piloté par données items (pas
> de registre de relations) : ce composant ne livre que la **forme inline
> vertical** (props déclaratives expanded / active ; un clic sur le titre
> émet toggle pour que l'utilisateur réécrive) ; le panneau pop-out des modes
> horizontal / replié est pris en charge par le panneau popper piloté par
> données du conteneur lh-menu. Les sous-menus imbriqués ne sont pas pris en
> charge (wxapp fait de même, reporté).

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title">Gestion des produits <span class="lh-sub-menu__arrow">▾</span></div>
      <div class="lh-sub-menu__inline">
        <div class="lh-sub-menu__inline-content">
          <div class="lh-menu-item">Liste des produits</div>
          <div class="lh-menu-item">Ajouter un produit</div>
        </div>
      </div>
    </div>
    <div class="lh-sub-menu lh-sub-menu--disabled">
      <div class="lh-sub-menu__title">Gestion des commandes (désactivé) <span class="lh-sub-menu__arrow">▾</span></div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-sub-menu index="goods" title="Gestion des produits" expanded="{{expanded}}" onToggle="onToggle">
  <lh-menu-item index="goods-list" onClick="onItemSelect">Liste des produits</lh-menu-item>
</lh-sub-menu>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| index | Identifiant unique (paramètre de rappel de toggle) | string | `''` |
| title | Titre | string | `''` |
| disabled | Désactivé | boolean | `false` |
| active | État actif (diffusé par l'utilisateur lorsqu'un item enfant est activé) | boolean | `false` |
| expanded | État déployé (contrôlé ; un clic sur le titre émet toggle pour que l'utilisateur réécrive) | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onToggle | Clic sur le titre | `{ index, opened }` |
