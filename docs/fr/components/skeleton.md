# Squelette

Espace réservé de contenu : lorsque `loading` est true, rend un avatar de
remplacement et des lignes de texte (animation shimmer) ; sinon, rend le
contenu réel du slot par défaut.

> Différence côté appareil : les éléments du squelette ne sont pas des
> sous-composants indépendants ; les lignes sont rendues directement dans le
> modèle du conteneur via des classes modificatrices et des largeurs inline
> (afin de réduire l'imbrication de composants personnalisés) ; le slot nommé
> `#item` (personnalisation par numéro de ligne) n'est pas pris en charge
> côté appareil : une séquence fixe de lignes de texte est rendue, la dernière
> ligne étant automatiquement raccourcie à 60 %.

<div class="sim-frame">
  <div class="lh-skeleton" style="display: flex; gap: 12px; padding: 12px;">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton-item--animated lh-skeleton__avatar" style="width: 40px; height: 40px; flex-shrink: 0;"></div>
    <div class="lh-skeleton__content" style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-skeleton></lh-skeleton>
```

## Avatar et nombre de lignes

```xml
<lh-skeleton avatar rows="{{4}}"></lh-skeleton>
```

`avatar` rend un espace réservé circulaire (élément purement CSS), `rows`
contrôle le nombre de lignes de texte, la dernière ligne étant
automatiquement raccourcie.

## Squelette ⇄ contenu réel

```xml
<lh-button size="small" onClick="onToggle">Basculer loading</lh-button>

<lh-skeleton loading="{{loading}}" rows="{{2}}" avatar>
  <view>Contenu réel, rendu lorsque loading est false.</view>
</lh-skeleton>
```

```ts
Page({
  data: { loading: true },
  onToggle() {
    this.setData({ loading: !this.data.loading })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| loading | Afficher le squelette (false rend le slot par défaut) | boolean | `true` |
| rows | Nombre de lignes de texte (la dernière ligne est automatiquement raccourcie) | number | `3` |
| avatar | Afficher l'espace réservé d'avatar | boolean | `false` |
| animated | Activer l'animation (shimmer) | boolean | `true` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu réel rendu lorsque `loading` est false |

## Events

Le composant est purement indicatif, sans événement de sortie.
