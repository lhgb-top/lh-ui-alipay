# Téléversement

Sélection et téléversement d'images (même catégorie que Ant Design Mini
ImageUpload / Vant Upload).

> Adaptation sur l'appareil (inscrite dans l'en-tête du code) : le modèle de
> fichier `LhAlipayUploadFile { uid, name, size, path, status, percent, url?,
> error? }` (`path` est le chemin local temporaire de `my.chooseImage`,
> remplaçant le File.raw du navigateur) ; la sélection d'images passe par
> `my.chooseImage` (`count` / `size-type` / `source-type` transmis tels quels,
> count est clippé au quota restant de max-count et le dépassement émet
> `exceed`) ; `accept` n'est pas mappé à un paramètre natif (cette API n'a pas
> d'accept), il sert uniquement à la validation `isFileRejected` interne, le
> MIME étant déduit de l'extension (`guessFileMime`) ; trois validations
> accept → taille → path avec dédoublonnage concurrent, les détails des refus
> étant remontés par l'événement `reject`. **Le téléversement est un
> emplacement réservé** : dès la sélection, le fichier entre à l'état `ready`
> dans la liste et l'événement `change` apporte la liste des fichiers ; le
> téléversement réel est à la charge de l'utilisation (l'état peut être
> réinjecté via `selectComponent().patchFile(uid, patch)`). L'aperçu passe par
> `my.previewImage` ; le téléversement par glisser-déposer / le recadrage
> d'image ne sont pas supportés (`dragOver` reste toujours false mais le
> contrat de classe est conservé).
>
> Les fonctions share de l'API File du navigateur (`createUploadFile(file:
> File)` / `exceedsMaxSize(file: File)`) sont réutilisées par pont structurel
> (paramètres `{ size }` / `{name, type}`), la logique de décision reste celle
> de la source de vérité share, sans aucune copie.

<div class="sim-frame">
  <div class="lh-upload" style="display: flex; gap: 8px; flex-wrap: wrap;">
    <div class="lh-upload__file" style="width: 72px; height: 72px; border-radius: 4px; background: #f3efe8; position: relative;">
      <span class="lh-upload__file-remove" style="position: absolute; top: 2px; right: 2px; font-size: 11px;">×</span>
    </div>
    <div style="width: 72px; height: 72px; border: 1px dashed #ccc; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #999;">+</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-upload
  file-list="{{fileList}}"
  max-count="{{3}}"
  accept="image/*"
  trigger-text="Sélectionner des images"
  onChange="onChange"
  onExceed="onExceed"
  onReject="onReject"
></lh-upload>
```

```ts
Page({
  data: { fileList: [] },
  onChange(e) { this.setData({ fileList: e.detail.fileList }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| file-list | Liste de fichiers contrôlée (contrôlé si transmis ; sinon géré par le composant) | array | — |
| accept | Types acceptés (par ex. `image/*` ; validation interne, non transmis à l'API) | string / string[] | — |
| max-size | Taille maximale par fichier (octets, par défaut la constante share 5 Mo ; une valeur non finie est considérée comme illimitée) | number | Constante share |
| max-count | Quantité maximale (0 = illimitée) | number | `0` |
| disabled | Désactivé | boolean | `false` |
| deletable | Afficher le bouton de suppression | boolean | `true` |
| count | Nombre d'images par appel my.chooseImage | number | `5` |
| size-type | Type de taille des images (transmis tel quel) | array | `['original', 'compressed']` |
| source-type | Source des images (transmise telle quelle) | array | `['camera', 'album']` |
| preview | Aperçu au clic sur le fichier (my.previewImage) | boolean | `true` |
| hint | Texte d'indication | string | `''` |
| trigger-text | Texte du déclencheur (en l'absence de transmission, « Sélectionner un fichier » du paquet linguistique) | string | `''` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu supplémentaire du déclencheur (adjacent à trigger-text) |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Changement de la liste de fichiers | `{ fileList }` |
| onExceed | Dépassement de la quantité maximale | `{ limit, count, fileList }` |
| onReject | Fichier refusé (type / taille / doublon) | `{ type, size, duplicate }` |
| onRemove | Suppression de fichier | `{ file, fileList }` |
| onPreview | Aperçu | `{ file, urls, current }` |
| onError | Échec de l'appel chooseImage | `{ error }` |
