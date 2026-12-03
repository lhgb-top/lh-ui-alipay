# Установка

## Предварительные требования

- Alipay DevTools (рекомендуется сборка Stable)
- Base Library Mini Program ≥ 3.5.0

## Установка через npm

Установите в корне проекта Mini Program (каталог, содержащий `project.config.json`):

```bash
npm i @lh-ui/alipay @lh-ui/share
```

Затем в меню Alipay DevTools: **Инструменты → Build npm**, чтобы сгенерировать `mini_npm/`.

## Импорт темы и иконок

Импортируйте токены и iconfont в `app.acss`. **Особенность платформы**: `@import` в ACSS не разрешает имена npm-пакетов (сопоставление «имя пакета → `mini_npm`» применяется только к js/json из `usingComponents`), поэтому в acss нужно использовать относительные пути. Поскольку `app.acss` и `mini_npm` находятся в miniappRoot, пути единообразно записываются как `./mini_npm/...`:

```css
@import './mini_npm/@lh-ui/alipay/dist/theme/index.acss';
@import './mini_npm/@lh-ui/alipay/dist/icon/iconfont.acss';
```

> Среда выполнения `@lh-ui/share`, от которой зависят компоненты, разрешается в формате cjs в ходе того же прохода Build npm — ручной импорт не требуется.

## Импорт компонентов по требованию

Объявите `usingComponents` в `.json` страницы или компонента (по требованию по своей природе; неиспользуемые страницы не увеличивают размер пакета):

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

## Глобальная конфигурация (необязательно)

Задайте глобальный размер / тему / язык в `app.ts` (синхронизировано с ConfigProvider каждой платформы):

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
