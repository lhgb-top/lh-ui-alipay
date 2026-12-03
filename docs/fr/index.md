---
layout: home

hero:
  name: lh-ui-alipay
  text: Bibliothèque native de composants pour Mini Program Alipay
  tagline: Constructeur Component + AXML/ACSS/SJS, zéro dépendance à un framework tiers, APIs alignées avec les éditions vue3 / react / uniapp
  actions:
    - theme: brand
      text: Démarrage rapide
      link: /guide/quickstart
    - theme: alt
      text: Installation
      link: /guide/installation

features:
  - title: Purement natif, zéro framework
    details: Construit sur le constructeur Component natif du Mini Program et sa syntaxe de templates, sans introduire uni-app / Vue / Taro ni aucun framework d'exécution tiers.
  - title: Couche partagée de la famille
    details: "La seule dépendance d'exécution est @lh-ui/share : fonctions pures du core et source unique des styles BEM, réutilisant les tokens et le langage de design, avec des APIs alignées entre toutes les éditions."
  - title: Distribution du code source
    details: Distribué en code source npm, prêt après « Build npm » dans DevTools ; le code source TS est compilé en js pour la publication et consommé directement par le runtime du Mini Program.
  - title: Gate ACSS
    details: Pipeline de purification SCSS à la compilation + la gate de liste blanche verify:acss (même source que uniapp, synchronisée entre trois éditions) — zéro forme interdite ne passe à travers.
---
