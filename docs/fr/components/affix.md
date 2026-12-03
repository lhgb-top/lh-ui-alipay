# Ancrage

Fixe un élément de la page à une position donnée (composant équivalent au
Sticky de TDesign / Ant Design Mini).

> Double chemin sur l'app (consigné dans l'en-tête du composant, mesures
> réelles à venir) : avec `offset-top` seul, on passe par **CSS sticky**
> (mapping en ligne `position: sticky; top: Npx`, sans mesure) ;
> `offset-bottom > 0` ou la spécification d'un target active le **mode
> précis** — à l'état ready, on mesure le rect de l'emplacement comme
> référence, l'entrée de défilement est réécrite par l'utilisateur dans la
> prop `scroll-top` (onPageScroll de la page / onScroll du scroll-view), puis
> alimente la fonction pure `isAffixFixed` de share. Une fois fixed et sorti
> du flux, l'emplacement de même hauteur utilise un style en ligne (share n'a
> pas de BEM d'emplacement, création de classe interdite).
>
> Limite : le composant ne peut pas écouter les conteneurs de défilement
> ancêtres ; tant que `scroll-top` n'est pas lié, le chemin précis est inactif.

<div class="sim-frame">
  <div style="height: 120px; overflow: auto; border: 1px solid #eee; position: relative;">
    <div style="height: 40px;"></div>
    <div class="lh-affix" style="position: sticky; top: 8px;">
      <span class="lh-tag lh-tag--primary" style="font-size: 12px;">Épinglé en haut</span>
    </div>
    <div style="height: 160px;"></div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-affix offset-top="{{48}}" onFixedChange="onFixedChange">
  <lh-tag type="primary">Épinglé en haut</lh-tag>
</lh-affix>
```

```ts
Page({
  onFixedChange(e) { console.log(e.detail.fixed) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| offset-top | Décalage par rapport au haut (px ; CSS sticky uniquement si cette propriété est seule) | number | `0` |
| offset-bottom | Décalage par rapport au bas (>0 → mode précis) | number | `0` |
| disabled | Désactiver l'épinglage | boolean | `false` |
| scroll-top | Réécriture de la position de défilement (entrée de défilement du mode précis, à lier par l'utilisateur) | number | `0` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu épinglé |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onFixedChange | Changement d'état de l'épinglage | `{ fixed }` |
