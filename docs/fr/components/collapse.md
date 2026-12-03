# Panneau repliable

Composant d'usage courant sur plateforme pour replier / déplier une zone de
contenu (Ant Design Mini / Vant / TDesign en fournissent tous).

> Adaptation sur terminal : le duo de composants Collapse + CollapseItem de
> share (provide/inject) devient un **composant unique à pilotage par données
> items** (même précédent que lh-tabs) ; double mode contrôlé (`active-names`
> détenu par l'extérieur, l'appui n'émet que change) / non contrôlé.
> L'animation de déploiement réutilise le `grid-template-rows 0fr/1fr` de share
> (piloté par la classe `--active`, sans mesure de hauteur en JS) ; le contenu
> des éléments n'accepte que le texte brut `content`.

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Premier élément</div>
        <span class="lh-collapse__arrow"></span>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">Voici le contenu repliable du premier élément.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Deuxième élément (état replié)</div>
        <span class="lh-collapse__arrow"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-collapse active-names="{{activeNames}}" items="{{items}}" onChange="onChange"></lh-collapse>
```

```ts
Page({
  data: {
    activeNames: ['1'],
    items: [
      { name: '1', title: 'Premier élément', content: 'Voici le contenu repliable.' },
      { name: '2', title: 'Deuxième élément', content: 'Appuyez pour déplier.' },
    ],
  },
  onChange(e) { this.setData({ activeNames: e.detail.activeKeys }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| active-names | Éléments déployés (tableau ou valeur unique ; la transmission rend le composant contrôlé, sinon il gère son état lui-même) | string / string[] | — |
| items | Éléments du panneau (name / title / content / disabled) | array | `[]` |
| accordion | Mode accordéon (un seul élément déployé à la fois) | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Modification de l'état de déploiement | `{ activeKeys, name, expanded }` |
