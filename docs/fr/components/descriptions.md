# Descriptions

Liste présentant des informations clé-valeur en groupe (même composant que
plus / uniapp, aucune des trois bibliothèques ne le fournit côté Mini Programs
— élément différenciant de ce dépôt).

> Adaptation sur terminal : `column` est une prop fixe (les Mini Programs n'ont
> pas de requêtes de média / de conteneur, la dégradation réactive de plus
> n'est pas disponible, 3 par défaut) ; les champs de contrat `direction` /
> `size` ne sont pas conservés sur terminal ; dl/dt/dd sont remplacés par des
> view + les classes BEM de share ; la mise en page des lignes est un flex en
> ligne + base en pourcentage, les styles sont sérialisés via styleToString.

<div class="sim-frame">
  <div class="lh-descriptions">
    <div class="lh-descriptions__header">Informations utilisateur</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">Nom d'utilisateur</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">Téléphone</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">138****0001</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">Lieu de résidence</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">Hangzhou</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-descriptions title="Informations utilisateur" border items="{{items}}"></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: "Nom d'utilisateur", value: 'lhgb' },
      { label: 'Remarque', value: 'Affichage sur plusieurs colonnes', span: 3 },
    ],
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre (la zone de titre n'est rendue que s'il est transmis) | string | — |
| column | Nombre de colonnes par ligne (valeur fixe, pas de dégradation réactive ; les valeurs illégales sont ramenées à 1) | number | `3` |
| border | Mode avec bordures | boolean | `false` |
| items | Entrées (label / value / span) | array | `[]` |

## Structure d'un Item

| Champ | Description | Type |
| --- | --- | --- |
| label | Étiquette | string |
| value | Contenu (un nombre est normalisé en chaîne) | string / number |
| span | Nombre de colonnes occupées (écrêté à column, passage à la ligne) | number |

## Events

Le composant est purement déclaratif, sans événement émis.
