# BreadcrumbItem (élément d'ariane)

Élément de fil d'Ariane indépendant (lien / texte + séparateur + points de
suspension de repli), à utiliser avec le conteneur à données lh-breadcrumb ou
à assembler seul.

> Adaptation sur l'app : sur wxapp, les paramètres de position (index /
> isLast / isHidden / ellipsisBefore / separator) sont transmis par le
> conteneur via les relations parent ; côté Alipay, le conteneur est un
> composant unique piloté par les données items (pas de registre de
> relations) — ce composant utilise donc **des props déclaratives autonomes**.
> Le saut de lien émet click et est confié à l'utilisateur ; lorsque `to` est
> non vide, le composant émet en complément my.navigateTo ; le clic sur les
> points de suspension émet expand et l'utilisateur réécrit l'état déplié du
> conteneur.

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">Accueil</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">Centre de commandes</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">Détails de la livraison</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-breadcrumb-item label="Centre de commandes" to="/pages/order/order" index="{{1}}" onCLick="onItemClick"></lh-breadcrumb-item>
<lh-breadcrumb-item label="Page courante" index="{{2}}" is-last="{{true}}"></lh-breadcrumb-item>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| label | Texte de l'élément (texte de repli du slot par défaut) | string | `''` |
| to | Adresse de saut (rendu sous forme de lien si non vide et non dernier) | string | `''` |
| separator | Séparateur | string | `/` |
| index | Numéro de l'élément (utilisé dans les paramètres de rappel de click) | number | `-1` |
| is-last | Dernier élément (page courante, rendu en texte) | boolean | `true` |
| is-hidden | Masqué en mode replié (le rendu est sauté par a:if) | boolean | `false` |
| ellipsis-before | Les points de suspension de repli sont rendus avant cet élément | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onClick | Clic sur le lien | `{ to, index }` |
| onExpand | Clic sur le bouton de points de suspension | `{}` |
