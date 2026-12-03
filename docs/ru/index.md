---
layout: home

hero:
  name: lh-ui-alipay
  text: Нативная библиотека компонентов для Alipay Mini Program
  tagline: Конструктор Component + AXML/ACSS/SJS, ноль зависимостей от сторонних фреймворков, API выровнены с редакциями vue3 / react / uniapp
  actions:
    - theme: brand
      text: Быстрый старт
      link: /guide/quickstart
    - theme: alt
      text: Установка
      link: /guide/installation

features:
  - title: Чистый натив, ноль фреймворков
    details: Построено на нативном конструкторе Component Mini Program и его шаблонном синтаксисе — без uni-app / Vue / Taro и любых сторонних runtime-фреймворков.
  - title: Общий слой семейства
    details: 'Единственная runtime-зависимость — @lh-ui/share: чистые функции core и единый источник BEM-стилей, переиспользование токенов и языка дизайна, API выровнены между всеми редакциями.'
  - title: Дистрибуция исходников
    details: Распространяется как npm-исходник, готов после «Build npm» в DevTools; TS-исходник компилируется в js для публикации и напрямую потребляется runtime Mini Program.
  - title: Гейт ACSS
    details: Пайплайн очистки SCSS при сборке + гейт белого списка verify:acss (общий источник с uniapp, синхронизация между тремя изданиями) — ноль пропусков запрещённых форм.
---
