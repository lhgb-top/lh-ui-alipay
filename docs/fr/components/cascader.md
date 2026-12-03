# Sélecteur en cascade

Sélecteur en cascade : déclencheur + colonnes de panneau (cliquer pour
déployer le niveau suivant) + résultats de recherche ; les colonnes du panneau,
les étiquettes et les textes d'affichage en retour sont tous pré-calculés par
la couche logic puis envoyés à setData.

> Enregistrement sur terminal : la fenêtre flottante est un préréglage CSS de
> type « couche d'interception extérieure + panneau positionné en absolute par
> rapport au déclencheur » (aucune mesure DOM) ; `cascading` en déploiement au
> survol n'a pas de sémantique hover sur terminal, les sous-niveaux passent
> tous par le **déploiement au clic** ; les colonnes multiples et les résultats
> de recherche défilent verticalement en scroll-view. La navigation au clavier
> (flèches / Enter / Escape) n'a pas d'événements clavier sur terminal, elle
> n'est pas implémentée. La couleur du texte de substitution utilise une
> couleur en ligne (la règle `::placeholder` de share est éliminée à la
> sanitisation ACSS).

<div class="sim-frame">
  <div style="padding: 12px;">
    <div class="lh-cascader lh-cascader--visible" style="position: relative; display: inline-block; min-width: 220px;">
      <div class="lh-cascader__input">
        <span class="lh-cascader__input-inner">Zhejiang / Hangzhou</span>
      </div>
      <span class="lh-iconfont lh-iconfont--arrow-down"></span>
      <div class="lh-cascader-panel" style="position: absolute; top: 100%; left: 0; display: flex; min-width: 420px;">
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>Zhejiang</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>Jiangsu</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>Hangzhou</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>Ningbo</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item"><span>Arrondissement de Xihu</span></div>
          <div class="lh-cascader-panel__item"><span>Arrondissement de Binjiang</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-cascader
  options="{{cascaderOptions}}"
  value="{{value}}"
  onInput="onCascaderInput"
  onChange="onCascaderChange"
></lh-cascader>
```

```ts
Page({
  data: {
    value: ['zhejiang', 'hangzhou'],
    cascaderOptions: [
      {
        value: 'zhejiang',
        label: 'Zhejiang',
        children: [
          { value: 'hangzhou', label: 'Hangzhou', children: [{ value: 'xihu', label: 'Arrondissement de Xihu' }] },
          { value: 'ningbo', label: 'Ningbo' },
        ],
      },
      { value: 'jiangsu', label: 'Jiangsu' },
    ],
  },
  onCascaderInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onCascaderChange(event) {
    console.log('change', event.detail?.value, event.detail?.path)
  },
})
```

En sélection simple, presser un élément ayant des sous-niveau déploie d'abord le
niveau suivant, et ce n'est qu'en sélectionnant le dernier niveau que `input` /
`change` sont déclenchés et le panneau fermé. Lorsque `show-all-levels` vaut
false, le déclencheur n'affiche en retour que le dernier niveau ; lorsque
`emit-path` vaut false, la valeur de `input` / `change` ne sort que la valeur du
dernier niveau. Le paramètre de rappel `path` de `change` est le chemin du nœud
sélectionné.

## Sélection de n'importe quel niveau

```xml
<lh-cascader options="{{cascaderOptions}}" check-strictly></lh-cascader>
```

Avec `check-strictly`, un appui sur n'importe quel niveau le sélectionne
directement (plus de déploiement préalable).

## Multisélection et étiquettes repliées

```xml
<lh-cascader options="{{cascaderOptions}}" multiple collapse-tags></lh-cascader>
```

La multisélection est présentée sous forme d'étiquettes (`collapse-tags` les
replie en la première + un compteur `+N`), la valeur de `input` est un tableau
des valeurs de dernier niveau.

## Recherchable

```xml
<lh-cascader options="{{cascaderOptions}}" filterable></lh-cascader>
```

Une zone de recherche s'ouvre dans le panneau (insensible à la casse, limite par
défaut de 50 résultats), les résultats sont assemblés en chemin complet via
`separator`.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Valeur sélectionnée (en sélection simple, tableau du chemin ; en multisélection, tableau des valeurs de dernier niveau ; équivalent du modelValue des autres terminaux) | array | `[]` |
| options | Données des options (prend en charge les alias de champs via item-config) | array | `[]` |
| size | Taille (en l'absence de transmission, reprend la configuration globale, sinon medium par défaut) | string | Configuration globale |
| disabled | Désactivé | boolean | `false` |
| clearable | Effaçable | boolean | `true` |
| placeholder | Texte de substitution (en l'absence de transmission, reprend le pack de langue) | string | Pack de langue `cascader.placeholder` |
| readonly | Lecture seule | boolean | `false` |
| show-all-levels | L'affichage en retour présente tous les niveaux | boolean | `true` |
| check-strictly | Père et fils non liés (sélection possible à n'importe quel niveau) | boolean | `false` |
| emit-path | input / change sortent le chemin complet | boolean | `true` |
| multiple | Multisélection | boolean | `false` |
| cascading | Déploiement au survol (pas de hover sur terminal, ignoré) | boolean | `true` |
| separator | Séparateur (affichage en retour / assemblage des étiquettes) | string | `/` |
| collapse-tags | Replier les étiquettes | boolean | `false` |
| filterable | Recherchable | boolean | `false` |
| item-config | Correspondance d'alias de champs (value / label / children / disabled / leaf) | object | `{}` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onInput | Synchronisation de la valeur (sémantique v-model, en mode contrôlé il faut réécrire value) | `{ value }` |
| onChange | Sélection / effacement | `{ value, path }` (à l'effacement, `path: null`) |
