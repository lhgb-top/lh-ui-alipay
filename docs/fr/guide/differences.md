# Différences avec vue3 / uniapp

lh-ui-alipay partage avec l'édition vue3 (lh-ui-plus) et l'édition uniapp la même source de vérité des contrats (`core/<name>/types.ts` de share) et la même source de styles SCSS. **Les noms d'API, les classes BEM et les tokens sont entièrement alignés** ; les différences proviennent toutes de la frontière entre le runtime natif du Mini Program et le runtime Vue. Lors de la migration de composants, comparez point par point avec cette page.

## Modèle de composants

| Dimension | vue3 / uniapp | alipay |
| --- | --- | --- |
| Support de rendu | Composants Vue / SFC uni | Constructeur natif `Component` + AXML/ACSS/SJS |
| Enregistrement des composants | import global / local | Déclaration explicite `usingComponents` dans le json de la page (à la demande par nature) |
| Syntaxe des templates | Templates Vue | AXML (`a:if` / `a:for`) |
| Calcul complexe de classes | computed | Précalculer dans observers et stocker dans data, ou SJS en ligne |

## Données et événements

- **Pas de v-model** : les composants de formulaire sont toujours contrôlés explicitement — on passe l'attribut `value` et on réécrit via l'événement `onChange` ; l'état est détenu par le consommateur (voir le code d'accompagnement `Page({ data })` de chaque exemple de composant).
- **Noms d'événements alignés avec vue3** : noms d'événements `click` / `change` / `close`, etc. (émis en interne via `triggerEvent` ; `detail` contient les paramètres de rappel) ; la forme de liaison en AXML est `on` + première lettre majuscule (`onClick` / `onChange` / `onClose`).
- **Pas de provide/inject** : la configuration globale (size / zIndex / locale / theme) passe par le singleton du module JS de [ConfigProvider](/components/config-provider) (`setLhConfig` / `getLhConfig`), défini une fois au démarrage dans `app.ts`.

## Styles

- **ACSS est un sous-ensemble de CSS** : la source de styles de share est purifiée à la compilation — `:root` → `page`, le mode sombre `[data-theme='dark']` → `page.dark`, les règles réservées à H5 (`:hover` / `:focus` / `::placeholder` / `@media prefers-*`) sont supprimées, les propriétés logiques (margin-inline-start, etc.) sont remplacées par leurs équivalents physiques, et `:not()` ainsi que les sélecteurs universels sont mappés ou retirés. La purification est strictement imposée par la gate CI `verify:acss`.
- **px direct** : conformément à la décision D-1 de uniapp, rpx n'est pas utilisé (convertissez vous-même si nécessaire).
- **Les couleurs sont toujours `var(--lh-*, fallback)`** : les tokens de thème sont injectés par `src/theme/index.acss` (importé via `@import` depuis votre app.acss) ; le mode sombre se propage le long de `page.dark` ou de la classe `.dark` enveloppée par ConfigProvider.
- **Les icônes sont une police iconfont** (base64 embarqué), pas du svg — le Mini Program ne prend pas en charge `<svg>`.

## Différences de comportement

- **Timing d'application de la configuration globale** : les composants lisent le size global comme valeur de repli lors du calcul des classes ; les instances déjà montées ne recalculent que lorsque leurs propres attributs changent. Le usage courant consistant à appeler `setLhConfig` une fois au démarrage dans `app.ts` n'est pas affecté ; si vous modifiez la configuration globale à l'exécution et que vous souhaitez que les instances existantes se mettent à jour immédiatement, déclenchez une mise à jour d'attribut ou reconstruisez le nœud.
- **Les composants superposés** (Dialog, etc.) bloquent la pénétration du défilement avec `catchTouchMove` ; il n'y a pas de problèmes en cascade de `position: fixed` sur les parents, mais les interactions de bureau comme la fermeture avec Échap ne s'appliquent pas.
- **Capacités ouvertes d'Alipay** : Button transmet `open-type` (getAuthorize / share, etc.) et le rappel est uniformément retransmis en tant qu'événement `opentypeevent` via `onGetAuthorize` / `onError` (la forme du detail dépend de la plateforme) — cet attribut n'existe pas dans l'édition vue3.

## Différences de plateforme avec l'édition wxapp (ce dépôt a été traduit de wxapp ; enregistré ici)

Les props / événements / noms de classes des composants de ce dépôt sont identiques à ceux de wxapp ; les différences ne concernent que le runtime Alipay :

| Dimension | wxapp (WeChat) | alipay (Alipay) |
| --- | --- | --- |
| Directives de template | `wx:if` / `wx:for` | `a:if` / `a:for` |
| Liaison des événements | `bindtap` / `onClick` | `onTap` / `onClick` (`catchtap` → `catchTap`) |
| Virtualisation de l'hôte | le json de la famille layout déclare `virtualHost: true` | Alipay n'a pas ce mécanisme ; l'hôte est un nœud réel ; flex n'est pas affecté et les lignes de CSS Grid prennent le nœud hôte comme enfant (selon observation dans l'IDE) |
| Aperçu des images | `wx.previewImage({ urls, current?: url })` | `my.previewImage({ urls, current?: index })` ; lh-image convertit déjà |
| Capacités ouvertes de Button | capacités WeChat comme `open-type="getUserInfo"` | `open-type="getAuthorize"` d'Alipay + le flux d'autorisation `onGetAuthorize` |
| API globale | `wx.*` | `my.*` |

> Parmi les entrées ci-dessus, le positionnement Grid et la chaîne de compilation `mini_npm` sont **en attente de vérification réelle dans Alipay DevTools** (plans R1 / R3) ; les conclusions vérifiées seront reportées dans cette page et dans `AGENTS.md` §5.
