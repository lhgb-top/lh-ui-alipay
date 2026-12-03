# Installation

## Prérequis

- Alipay DevTools (version Stable recommandée)
- Base Library du Mini Program ≥ 3.5.0

## Installation via npm

Installez à la racine du projet Mini Program (le répertoire contenant `project.config.json`) :

```bash
npm i @lh-ui/alipay @lh-ui/share
```

Ensuite, dans le menu d'Alipay DevTools : **Outils → Build npm** pour générer `mini_npm/`.

## Importer le thème et les icônes

Importez les tokens et l'iconfont dans `app.acss`. **Note sur le mécanisme de la plateforme** : le `@import` ACSS ne résout pas les noms de paquets npm (la correspondance nom de paquet → `mini_npm` ne s'applique qu'au js/json de `usingComponents`), le acss doit donc utiliser des chemins relatifs. Puisque `app.acss` et `mini_npm` se trouvent tous deux dans le miniappRoot, on écrit uniformément `./mini_npm/...` :

```css
@import './mini_npm/@lh-ui/alipay/dist/theme/index.acss';
@import './mini_npm/@lh-ui/alipay/dist/icon/iconfont.acss';
```

> Le runtime `@lh-ui/share` dont dépendent les composants est résolu au format cjs lors de la même étape de Build npm — aucune importation manuelle n'est nécessaire.

## Import de composants à la demande

Déclarez `usingComponents` dans le `.json` de la page ou du composant (à la demande par nature ; les pages inutilisées n'alourdissent pas le bundle) :

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

## Configuration globale (optionnelle)

Définissez la taille / le thème / la langue globaux dans `app.ts` (alignés avec le ConfigProvider de chaque plateforme) :

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
