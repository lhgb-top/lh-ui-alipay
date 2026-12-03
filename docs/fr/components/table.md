# Tableau

Tableau piloté par les données : configuration des colonnes via `columns` et
données des lignes via `data` ; le positionnement de la grille d'en-tête, les
lignes après tri / filtrage et le découpage virtuel sont tous précalculés par
la couche logique puis injectés via setData.

> Notes de plateforme : le zébrage `:nth-child(even)` est réécrit en modificateur
> `--even` lors de la sanitisation des styles share (ACSS ne supporte pas
> `:nth-*`), la détermination pair / impair étant précalculée côté appareil pour
> l'ajout de la classe. Les props fonctionnelles `sorter` / `formatter` /
> `filterMethod` ne sont pas supportées sur l'appareil (les properties des Mini
> Programs ne peuvent pas transmettre de fonctions) : le tri passe
> systématiquement par une comparaison numérique / chaîne de caractères, le
> filtrage se fait par égalité stricte sur le prop et la cellule rend toujours
> le texte `String(value)` ; le redimensionnement des colonnes par
> glisser-déposer et la sémantique clavier n'existent pas sur l'appareil. Les
> décalages sticky des colonnes fixes sont précalculés selon la source de
> vérité share ; le comportement réel d'adhérence doit être vérifié dans les
> DevTools.

<div class="sim-frame">
  <div class="lh-table lh-table--stripe lh-table--border" style="padding: 12px; font-size: 13px;">
    <div class="lh-table__header" style="display: grid; grid-template-columns: 120px 100px 140px;">
      <div class="lh-table__header-row" style="display: contents;">
        <div class="lh-table__cell">Nom</div>
        <div class="lh-table__cell lh-table__cell--center">Âge</div>
        <div class="lh-table__cell">Ville</div>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">Zhang San</div>
        <div class="lh-table__cell lh-table__cell--center">28</div>
        <div class="lh-table__cell">Hangzhou</div>
      </div>
      <div class="lh-table__row lh-table__row--even" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">Li Si</div>
        <div class="lh-table__cell lh-table__cell--center">34</div>
        <div class="lh-table__cell">Shanghai</div>
      </div>
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">Wang Wu</div>
        <div class="lh-table__cell lh-table__cell--center">22</div>
        <div class="lh-table__cell">Shenzhen</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-table
  columns="{{columns}}"
  data="{{rows}}"
  row-key="id"
  onRowClick="onRowTap"
></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: 'Nom', width: 100 },
      { prop: 'age', label: 'Âge', width: 80, align: 'center', sortable: true },
      { prop: 'city', label: 'Ville', width: 120 },
    ],
    rows: [
      { id: 1, name: 'Zhang San', age: 28, city: 'Hangzhou' },
      { id: 2, name: 'Li Si', age: 34, city: 'Shanghai' },
    ],
  },
  onRowTap(event) {
    console.log('row click', event.detail?.rowIndex, event.detail?.row)
  },
})
```

Le défilement horizontal est porté par le scroll-view externe ; les largeurs de
colonnes numériques sont en px et, lorsque toutes sont convertibles en px, la
couche interne s'étend à la largeur totale.

## Zébrage et bordures

```xml
<lh-table columns="{{columns}}" data="{{rows}}" stripe border></lh-table>
```

## Tri et filtrage

```xml
<lh-table
  columns="{{sortColumns}}"
  data="{{rows}}"
  default-sort-prop="age"
  default-sort-order="asc"
  onSortChange="onSortChange"
  onFilterChange="onFilterChange"
></lh-table>
```

Au clic, le tri cycle `asc → desc → aucun` ; le panneau de filtre est ouvert par
le déclencheur d'en-tête (position mesurée via `createSelectorQuery`, avec repli
sous la ligne d'en-tête en cas d'échec), et les boutons Confirmer /
Réinitialiser réécrivent les valeurs de filtre et déclenchent `filterChange`.
Pour des valeurs de filtre contrôlées, transmettez un objet `filtered-values`
(indexé par prop).

```ts
{
  prop: 'city',
  label: 'Ville',
  filters: [
    { text: 'Hangzhou', value: 'Hangzhou' },
    { text: 'Shanghai', value: 'Shanghai' },
  ],
}
```

## Colonnes fixes et défilement

```xml
<lh-table columns="{{fixedColumns}}" data="{{rows}}" max-height="240"></lh-table>
```

Les colonnes feuilles avec `fixed: 'left' / 'right'` voient leurs décalages
sticky précalculés ; définir `height` active le défilement virtuel (hauteur de
ligne `row-height`), tandis que `max-height` se contente de limiter la hauteur
avec défilement.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| data | Données des lignes | array | `[]` |
| columns | Configuration des colonnes (un champ children configure des en-têtes multiples) | array | `[]` |
| height | Hauteur fixe (la définir active le défilement virtuel) | number / string | — |
| max-height | Hauteur maximale (défilement en cas de dépassement) | number / string | — |
| row-height | Hauteur de ligne (unité d'ouverture de fenêtre du défilement virtuel) | number | `LH_TABLE_ROW_HEIGHT` |
| stripe | Zébrage (classe précalculée --even) | boolean | `false` |
| border | Bordures | boolean | `false` |
| size | Taille (default / small / large) | string | `default` |
| row-key | Champ de clé de ligne (repli sur l'indice de ligne si absent) | string | `id` |
| default-sort-prop | Champ de tri initial | string | — |
| default-sort-order | Direction de tri initiale (asc / desc) | string | — |
| default-filtered-values | Valeurs de filtre initiales (indexées par prop) | object | `{}` |
| filtered-values | Valeurs de filtre contrôlées (contrôlées lorsqu'un objet est transmis) | object | — |

## Configuration des colonnes (entrée columns)

| Champ | Description | Type |
| --- | --- | --- |
| prop | Nom du champ de données | string |
| label | Titre de la colonne | string |
| width | Largeur de colonne (les nombres sont en px) | number / string |
| align | Alignement (left / center / right) | string |
| fixed | Colonne fixe (left / right, nécessite width) | string |
| sortable | Triable | boolean |
| filters | Options de filtre de colonne (uniquement les colonnes feuilles ; text / value) | array |
| filter-multiple | Sélection multiple dans le panneau de filtre (true par défaut) | boolean |
| children | Colonnes enfants (configurer des en-têtes multiples) | array |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onSortChange | Bascule du tri | `{ prop, order }` (order vide signifie tri annulé) |
| onFilterChange | Confirmation / réinitialisation du filtre | `{ prop, values }` |
| onRowClick | Clic sur une ligne | `{ row, rowIndex }` |
