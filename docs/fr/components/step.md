# Step (étape)

Nœud de barre d'étapes indépendant (icône ronde + titre / description), à
utiliser avec le conteneur data-driven lh-steps ou à assembler seul.

> Adaptation côté appareil : les paramètres de position de wxapp
> (index / status / clickable / lineLast) sont transmis par le conteneur via
> les relations parent ; côté Alipay, le conteneur est un composant unique
> piloté par données items (pas de registre de relations) : ce composant
> utilise des **props déclaratives indépendantes** et, au clic, émet
> directement select pour que l'utilisateur réécrive le current du conteneur.

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish">
      <div class="lh-steps__head"><div class="lh-steps__icon">✓</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Commande</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><div class="lh-steps__icon">2</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Paiement</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><div class="lh-steps__icon">3</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Envoi</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait lh-steps__item--line-last">
      <div class="lh-steps__head"><div class="lh-steps__icon">4</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Réception</div></div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-step title="Paiement" description="En attente de règlement" index="{{1}}" status="process" clickable onSelect="onSelect"></lh-step>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre | string | `''` |
| description | Libellé de description | string | `''` |
| icon | Icône personnalisée (priorité la plus élevée de la chaîne de repli ; à défaut ✓ pour finish, ✕ pour error, puis le numéro d'ordre) | string | `''` |
| index | Numéro d'étape (à partir de 0 ; utilisé pour le repli d'icône et le paramètre de rappel de select) | number | `-1` |
| status | Statut de l'étape (wait / process / finish / error) | string | `wait` |
| clickable | Cliquable (émet select au clic) | boolean | `false` |
| line-last | Dernier élément de la ligne (le trait de liaison est retiré par la classe --line-last) | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onSelect | Clic (lorsque clickable est activé) | `{ index }` |
