# Actualisation par tirage

Actualisation par tirage : machine d'états de gestes pulling → loosing →
loading → success ; la machine d'états et la dérivation des textes consomment
la logique pure de `@lh-ui/share/lib/core/pull-refresh/logic`.

> **Différence de plateforme (enregistrée)** : le scroll-view de cette
> plateforme **n'a pas de capacité refresher** ; le composant est dégradé en
> « conteneur d'actualisation contrôlé » — l'utilisation place
> `model-value=true` dans le `onPullDownRefresh` au niveau page, et le
> composant rend la vue d'en-tête de chargement ; une fois les données
> chargées, placez `false`, puis après une brève indication de succès (500 ms)
> le tout est réinitialisé. uniapp / wxapp utilisent le mappage des événements
> refresher du scroll-view (voir la documentation de chaque plateforme) ; les
> trois plateformes web utilisent des gestes tactiles.

## Utilisation de base (pilotage au niveau page)

```xml
<lh-pull-refresh model-value="{{refreshing}}" head-height="{{50}}">
  <view a:for="{{items}}" a:key="*this" class="item">Élément {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  /** Actualisation par tirage au niveau page : mettre refreshing=true après le déclenchement */
  onPullDownRefresh() {
    this.setData({ refreshing: true })
    setTimeout(() => {
      const times = this.data.times + 1
      this.setData({
        times,
        items: [1, 2, 3].map((i) => i + times * 3),
        refreshing: false, // mettre à false une fois chargé ; réinitialisation automatique après l'indication de succès
      })
    }, 800)
  },
})
```

La page doit activer l'actualisation par tirage dans `miniapp/mini.project.json`
ou dans le `style` de la page (aperçu « Actualisation par tirage » dans les
DevTools Alipay). Le `onPullDownRefresh` de la page est la seule source de
déclenchement réelle sur cette plateforme (usage enregistré au niveau page).

## En-tête personnalisée

Le slot nommé `head` remplace l'indication textuelle par défaut :

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>Chargement en cours…</text></view>
  <view>Contenu</view>
</lh-pull-refresh>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | En cours d'actualisation (contrôlé : onPullDownRefresh de la page / côté métier placé à true) | `boolean` | `false` |
| head-height | Hauteur de l'en-tête / hauteur d'aimantation px | `number` | `50` |
| pulling-text | Indication de tirage (retombe sur le langage pullRefresh.pulling si non transmis) | `string` | `''` |
| loosing-text | Indication de relâchement (retombe sur le langage pullRefresh.loosing ; cette plateforme ne fait qu'un rendu statique) | `string` | `''` |
| loading-text | Indication d'actualisation (retombe sur le langage pullRefresh.loading) | `string` | `''` |
| success-text | Indication de succès (retombe sur le langage pullRefresh.success) | `string` | `''` |
| disabled | Désactivé (l'en-tête n'est pas rendue) | `boolean` | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu de la page |
| head | En-tête personnalisée (rendue en état loading / success) |

## Accessibilité

Le nœud racine `aria-busy` reflète l'état d'actualisation.
