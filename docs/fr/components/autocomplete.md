# Saisie automatique

Champ de saisie à complétion automatique filtrant la saisie au fur et à
mesure (fourni par Ant Design Mini et TDesign).

> Adaptation sur l'app : il est recommandé de positionner le panneau dans
> l'arbre des composants via un style fixed en ligne (pas de root-portal,
> comme les précédents cas de couche flottante de ce dépôt) + un masque
> transparent dans la page ; le positionnement repose sur une mesure
> SelectorQuery + les mathématiques pures du popper de share (référence
> AGENTS §5.8 sur les couches flottantes) ; en cas d'échec de mesure, le
> panneau reste masqué en emplacement réservé. À la sélection, le label est
> renvoyé dans le champ et change soumet la value (contrat share). La
> navigation clavier (surbrillance haut/bas / Esc / Entrée) n'est pas prise en
> charge : les input des Mini Programs n'ont pas d'événements clavier.
> L'événement update:model-value de wxapp est, sur cette plateforme, porté
> par change (les noms avec tiret + deux-points ne sont pas liables en AXML).

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" placeholder="Tapez 北 / 上 pour essayer" readonly />
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="Saisir pour filtrer"
  onChange="onChange"
  onSelect="onSelect"
  onVisibleChange="onVisibleChange"
></lh-autocomplete>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Valeur courante (pendant la saisie, c'est la chaîne de requête ; après sélection, c'est la value de l'option) | string | `''` |
| options | Options (label affiché et renvoyé dans le champ, value soumise ; peut être disabled) | array | `[]` |
| case-sensitive | Filtrage sensible à la casse | boolean | `false` |
| trim | Trim de la chaîne de requête avant filtrage | boolean | `true` |
| placeholder | Espace réservé | string | `''` |
| disabled | Désactivé | boolean | `false` |
| open-on-focus | Ouvrir le panneau de suggestions à la sélection (focus) | boolean | `true` |
| placement | Côté d'apparition du panneau | string | `bottom` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Réécriture lors de la saisie / de la sélection | `{ value }` |
| onSelect | Sélection d'une option | `{ value, option }` |
| onVisibleChange | Affichage / masquage du panneau | `{ visible }` |
| onFocus | Sélection (focus) du champ de saisie | `{}` |
