# Отношение с lh-ui-uniapp

`@lh-ui/alipay` и `@lh-ui/uniapp` обе принадлежат web-линии семейства lh-ui и обе обслуживают Mini Program Alipay, но их позиции **параллельны, не взаимоисключающи**:

| Аспект | lh-ui-uniapp | lh-ui-alipay |
| --- | --- | --- |
| Технологический стек | uni-app (синтаксис Vue 3, компиляция в H5 + Mini Program Alipay) | Нативный Mini Program Alipay (Component + AXML/ACSS/SJS) |
| Подходящие проекты | Единая кодовая база для H5 и Mini Program | Чисто нативные проекты Mini Program Alipay |
| runtime-зависимости | runtime vue3 (цепочка компиляции uni-app) | **Ноль сторонних фреймворков**, только `@lh-ui/share` |
| Форма компонентов | исходники easycom SFC (`.vue`) | Каталоги нативных компонентов (`.ts` + `.axml` + `.acss` + `.json`) |
| Дистрибуция | исходники npm (пути easycom) | исходники npm (объявления `usingComponents`) |
| Реальная проверка | компиляция uni-app + DevTools | Открыть demo-проект напрямую в DevTools |

## Как выбрать

- Проекту нужно разделять код между H5 и Mini Program → **uniapp**
- Чисто нативный проект Mini Program Alipay, без накладных расходов фреймворка и с прямым доступом к нативной экосистеме → **alipay**

## Общие активы

Оба издания используют чистые функции core из `@lh-ui/share`, тексты locales и единый источник стилей SCSS; пайплайн очистки стилей (`build-styles`), проверка белого списка `verify-acss` и пайплайн iconfont **имеют общий источник и синхронизируются между тремя изданиями Mini Program** (uniapp / wxapp / alipay) — изменение в одном репозитории нужно синхронизировать во всех трёх.
