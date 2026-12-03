# MenuItem (élément de menu)

Élément de menu de navigation indépendant (modificateurs active / disabled),
à utiliser avec le conteneur à données lh-menu ou à assembler librement.

> Adaptation côté appareil : sur wxapp, l'état actif est diffusé par le
> conteneur via les relations parent, et le clic remonte via relations
> { index, indexPath } ; sur le point Alipay, le conteneur est un composant
> unique piloté par les données items (pas de surface d'enregistrement des
> relations), ce composant adopte donc une approche de **composant
> déclaratif indépendant** : active est transmis directement par
> l'utilisateur (index === actif du conteneur), et le clic émet directement
> click { index } ; la chaîne indexPath des ancêtres ne peut pas être
> collectée côté appareil, elle n'est pas livrée.

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-menu-item lh-menu-item--active">Accueil</div>
    <div class="lh-menu-item">Commandes</div>
    <div class="lh-menu-item lh-menu-item--disabled">Utilisateur (désactivé)</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-menu-item index="home" active="{{active === 'home'}}" onClick="onItemSelect">Accueil</lh-menu-item>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| index | Identifiant unique (paramètre de rappel de click ; une chaîne vide n'est pas cliquable) | string | `''` |
| disabled | Désactivé | boolean | `false` |
| active | État actif (transmis par l'utilisateur lorsque index === actif du conteneur) | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onClick | Clic | `{ index }` |
