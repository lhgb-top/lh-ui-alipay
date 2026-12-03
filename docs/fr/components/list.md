# Liste

Chargement automatique en bas de liste (flux paginé) : porté par
`scroll-view` (`scroll-y` + `lower-threshold` + `onScrollToLower`), la
machine à états et le seuil de bas de liste consomment
`@lh-ui/share/lib/core/list/logic` ; l'indicateur de chargement intègre
`lh-spinner`, les textes finished / error proviennent du pack de langues
share.

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Paysages, premier</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Fleurs et oiseaux, deuxième</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Personnages, troisième</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">Pas d'autres éléments</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu des DevTools Alipay pour le rendu réel</p>

> **Notes de plateforme (enregistrées)** : le support du défilement est le
> `scroll-view` auto-rendu du composant (la prop `height` fixe la hauteur du
> conteneur) ; les scénarios de défilement au niveau page sont pilotés par
> la page de l'utilisateur (le composant fonctionne de manière contrôlée).
> `empty-text` et le slot empty ne s'appliquent pas sur ce point
> (l'exécution des Mini Programs ne permet pas d'obtenir la liste des
> nœuds enfants du slot par défaut) ; pour un état vide, utilisez `finished`
> avec un `lh-empty` auto-rendu.

## Utilisation de base

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  onLoad="onLoadMore"
>
  <view a:for="{{items}}" a:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['Paysages, premier', 'Fleurs et oiseaux, deuxième'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // Données reçues : on ajoute les entrées et on passe loading=false ; une fois terminé, finished=true ; en cas d'échec, error=true
      this.setData({ items: this.data.items.concat(['Personnages, troisième']), loading: false })
    }, 800)
  },
})
```

## Réessai en cas d'échec

À l'état `error`, le bas de la liste rend « Échec du chargement, appuyez
pour réessayer » ; au clic, le composant réécrit `update:error` et émet à
nouveau `load` (à l'utilisateur de charger les données).

```xml
<lh-list height="{{200}}" error="{{error}}" onLoad="onLoadMore">
  <view a:for="{{items}}" a:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| loading | En chargement (rend le slot loading en bas ; pendant ce temps, le déclenchement du seuil de bas de liste n'est pas répété) | `boolean` | `false` |
| finished | Tout est chargé (rend « Pas d'autres éléments » en bas ; arrête le seuil de bas de liste) | `boolean` | `false` |
| error | Échec du chargement (rend une entrée de réessai en bas ; un clic redéclenche load) | `boolean` | `false` |
| offset | Avance du seuil de bas de liste en px (mapping vers lower-threshold du scroll-view) | `number` | `100` |
| immediate-check | Vérification unique juste après le montage (déclenche load directement si le premier écran atteint le bas) | `boolean` | `true` |
| height | Hauteur du conteneur de défilement en px (0 = non définie, laissée à la contrainte du conteneur de l'utilisateur) | `number` | `0` |
| empty-text | Texte de l'état vide (inefficace sur ce point, emplacement de contrat conservé) | `string` | — |
| aria-label | Nom accessible | `string` | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| load | Bas de liste atteint (ou vérification immédiate à l'installation) : après chargement des données par l'utilisateur, mettre à jour loading/finished/error | — |
| update:error | Réécriture lors du clic sur réessai à l'état error (`{ value: false }`) | `{ value }` |

## Slots

| Slot | Description |
| --- | --- |
| default (par défaut) | Contenu des entrées de la liste |
| loading | Indicateur de chargement (`lh-spinner` par défaut) |
| finished | Indicateur de fin de liste (« Pas d'autres éléments » par défaut, depuis le pack de langues) |
| error | Indicateur d'échec (« Échec du chargement, appuyez pour réessayer » par défaut ; un clic redéclenche load) |

## Accessibilité

Le nœud racine `aria-role="feed"` ; lorsque `aria-label` n'est pas transmis,
`getListAria` du core share génère une annonce de repli selon l'état
(chargement / fin de liste / réessai).
