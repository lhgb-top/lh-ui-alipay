# FAQ

## Comment importer à la demande ?

La déclaration explicite `usingComponents` dans le json de la page est à la demande par nature — les composants non déclarés n'entrent jamais dans le bundle :

```json
{
  "usingComponents": {
    "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
  }
}
```

## Surcharges de styles et personnalisation du thème

- Le json du composant fixe `addGlobalClass: true` + `styleIsolation: 'shared'` : le acss de la page peut surcharger directement les noms de classes internes du composant (classes BEM telles que `lh-button--primary`).
- Les couleurs / arrondis / tailles de police passent toutes par les tokens `var(--lh-*, fallback)` : modifiez les tokens pour changer de peau — ne surchargez pas les propriétés concrètes.
- Mode sombre : `page.dark` s'applique automatiquement ; pour un mode sombre local, enveloppez avec le `mode="dark"` du [ConfigProvider](/components/config-provider) (la classe `.dark` se propage le long du DOM).

## px et rpx

La bibliothèque de composants produit toujours des px directement (même politique que l'édition uniapp). Lorsque vous souhaitez une mise à l'échelle selon l'écran, convertissez de votre côté, ou prenez vous-même la responsabilité d'un `transform: scale` global sur le nœud racine de la page.

## Les composants n'ont pas changé après setLhConfig ?

La configuration globale est une lecture de repli lorsque les composants **calculent leurs classes** ; les instances déjà montées ne se recalculent pas automatiquement. Il est recommandé de configurer une fois au démarrage dans `app.ts` ; si vous devez vraiment changer à l'exécution, déclenchez une mise à jour d'attribut du composant (ou reconstruisez le nœud). Voir [Différences de plateforme · Différences de comportement](/guide/differences).

## Qu'est-ce que le répertoire vendor/ ?

En dehors du layout familial (aucun `../lh-ui/share` trouvé au même niveau), `scripts/local-share-sync.mjs` synchronise la sortie du paquet npm `@lh-ui/share` dans le `vendor/` ignoré par git pour que la compilation puisse la lire. Comme `dist/`, c'est un artefact local : ne le commitez pas et ne le modifiez pas à la main.

## Peut-on modifier à la main les artefacts de compilation ?

Non. `lh-<name>.acss`, `src/theme/index.acss`, `src/icon/icon-map.ts` et `docs/.vitepress/theme/lh-styles.css` sont générés par des scripts : après avoir modifié la source des styles dans le dépôt share, relancez `pnpm build:styles` ; pour modifier les styles du simulateur du site de docs, relancez `pnpm build:docs-styles`.

## Comment choisir entre les plateformes ?

Pour le multiplateforme (H5 + Mini Program dans une seule base de code) choisissez l'édition uniapp ; pour les projets purement natifs de Mini Program Alipay sans surcharge de framework, choisissez ce dépôt. Les deux partagent le contrat et la source de styles de share, les API sont identiques et le coût de migration se situe à la frontière du runtime (voir [Différences de plateforme](/guide/differences)).
