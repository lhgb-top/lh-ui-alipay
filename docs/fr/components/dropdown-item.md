# DropdownItem (élément de menu déroulant)

Élément de menu déroulant indépendant (command / disabled / divided), à
utiliser avec le conteneur à pilotage par données lh-dropdown ou à assembler
librement.

> Adaptation sur ce terminal : sur wxapp, le clic remonte le command au
> conteneur via les relations parent (fermeture automatique par le conteneur
> lorsque hideOnClick est activé) ; sur l'extrémité Alipay, le conteneur est un
> composant unique à pilotage par données items (aucune surface
> d'enregistrement de relations), et ce composant est un composant déclaratif
> indépendant : le clic émet uniquement click { command }, c'est à
> l'utilisateur d'assurer la liaison avec le conteneur.

<div class="sim-frame">
  <div class="lh-dropdown__item">Modifier</div>
  <div class="lh-dropdown__item lh-dropdown__item--divided">Supprimer</div>
  <div class="lh-dropdown__item lh-dropdown__item--disabled">Partager (désactivé)</div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-dropdown-item command="edit" onClick="onItemSelect">Modifier</lh-dropdown-item>
<lh-dropdown-item command="delete" divided onClick="onItemSelect">Supprimer</lh-dropdown-item>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| command | Valeur de commande (remontée via l'événement click au clic) | string / number | — |
| disabled | Désactivé | boolean | `false` |
| divided | Affiche une ligne de séparation | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onClick | Clic (non déclenché lorsque désactivé) | `{ command }` |
