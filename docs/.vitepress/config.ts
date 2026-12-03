/**
 * VitePress 配置（lh-ui-alipay 文档站，端口 5189）
 *
 * 【家族对齐】结构与 uniapp / wxapp 仓的 docs/.vitepress/config.ts 同构：
 * base = /lhui/alipay/（已登记进 build-docs-all / deploy-docs / nginx 矩阵）、
 * cleanUrls: true（产物形态 file，见 docs/部署/nginx-lhui.conf.md）、
 * 备案适配器走家族 sync-beian 管线（docs/.beian/）。
 *
 * 【九语言 i18n】LOCALES + UI + buildLocales 模式：root 为中文真源，
 * docs/<key>/ 为各语言译本；内容门禁 existsSync 保证译本目录不存在时
 * 语言切换器不展示该语言。主题预设切换器（PresetThemeSwitcher）经
 * theme/index.ts 的 Layout 插槽挂进导航栏，防闪烁脚本在下方 head 内。
 */
import { defineConfig } from 'vitepress'
import { existsSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createLocalShareAliases } from '../../scripts/local-share-alias.mjs'
import {
  LH_THEME_PRESETS,
  buildPresetStyleText,
  LH_PRESET_THEME_STYLE_ID,
} from '@lh-ui/share/theme'
import { COMPONENT_GROUPS } from './data/component-labels'
import { beianCopyright } from './beian'

const env = process.env
const hostname = env.DOCS_HOSTNAME || 'https://www.lhgb.top'
const base = env.DOCS_BASE || '/lhui/alipay/'

// 防闪烁：构建期把「预设名 → 样式文本」序列化为 JSON，供 head 同步脚本读取。
// 与 useDocsPresetTheme 共用同一个 <style id="lh-preset-theme"> 元素（同一机制、同一特异性），
// 不能写 documentElement 内联 style——内联特异性 1,0,0,0 恒压样式表，
// 会导致运行时切换预设只改了样式表、页面仍读旧内联值（必须刷新才生效），
// 且会压过暗色变量表。（机制同 lh-ui-plus 文档站）
const PRESET_STYLE_JSON = JSON.stringify(
  Object.fromEntries(LH_THEME_PRESETS.map((p) => [p.name, buildPresetStyleText(p.vars)])),
)

const PRESET_FOUC_SCRIPT = `
(function () {
  try {
    var presets = ${PRESET_STYLE_JSON}
    var saved = localStorage.getItem('lh-docs-preset')
    var text = saved && presets[saved] ? presets[saved] : presets['cerblue']
    var styleEl = document.getElementById('${LH_PRESET_THEME_STYLE_ID}')
    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.id = '${LH_PRESET_THEME_STYLE_ID}'
    }
    styleEl.textContent = text
    document.head.appendChild(styleEl)
  } catch (e) { /* SSR 或 localStorage 不可用时静默失败 */ }
})()
`.trim()

// ── locale 清单 ──────────────────────────────────────────────
// key  = URL 前缀与 docs/ 下的内容目录名（root 除外，root 是中文真源）
// lang = <html lang> 值，同时是 @lh-ui/share 语言包名
// label= 语言切换器的显示名（一律用各语言的自称）
// dir  = 仅 ar 填 'rtl'，由 VitePress 注入 <html dir="rtl">
const LOCALES = [
  { key: 'root', lang: 'zh-CN', label: '简体中文' },
  { key: 'en', lang: 'en-US', label: 'English' },
  { key: 'zh-TW', lang: 'zh-TW', label: '繁體中文' },
  { key: 'ja', lang: 'ja-JP', label: '日本語' },
  { key: 'ko', lang: 'ko-KR', label: '한국어' },
  { key: 'es', lang: 'es', label: 'Español' },
  { key: 'ar', lang: 'ar', label: 'العربية', dir: 'rtl' },
  { key: 'fr', lang: 'fr-FR', label: 'Français' },
  { key: 'ru', lang: 'ru', label: 'Русский' },
] as const

type Lang = (typeof LOCALES)[number]['lang']

// ── locale 页面清单（构建期扫描）──────────────────────────────────────────
// VitePress 语言菜单按「当前页路径 + 目标 locale 前缀」纯字符串拼接生成链接，
// 不校验目标页是否存在（vitepress/client composables/langs.js）；译本缺页时
// 语言切换会落到 404（线上再被 nginx try_files 兜底成中文首页）。此处把每语言
// 实际存在的页面收集起来，供三处门禁查询：侧栏条目 / nav 入口 / 主题语言切换回退。
//
// 每次 VitePress 加载 config（dev 启动 / build / config HMR）时重新生成
// docs/.vitepress/theme/locale-pages.ts，由 theme 静态导入；该文件是生成物
// （.gitignore），新增译本 md 后重启 docs:dev 或重跑 docs:build 即自动更新。
const NON_CONTENT_DIRS = new Set([
  '.vitepress',
  'public',
  '.beian',
  'node_modules',
  ...LOCALES.map((l) => l.key).filter((k) => k !== 'root'),
])

function collectPages(dir: string): string[] {
  const out: string[] = []
  const walk = (d: string, rel: string) => {
    for (const name of readdirSync(d)) {
      if (name.startsWith('.')) continue
      const full = resolve(d, name)
      if (statSync(full).isDirectory()) {
        if (NON_CONTENT_DIRS.has(name)) continue
        walk(full, rel ? `${rel}/${name}` : name)
      } else if (name.endsWith('.md')) {
        const slug = name.slice(0, -3)
        const path = rel ? `${rel}/${slug}` : slug
        // index.md 是目录首页，映射为空串（locale 根路径）
        out.push(path === 'index' ? '' : path)
      }
    }
  }
  walk(dir, '')
  return out
}

function generateLocalePages(): Record<string, string[]> {
  const map: Record<string, string[]> = { root: collectPages(resolve(__dirname, '..')) }
  for (const l of LOCALES) {
    if (l.key === 'root') continue
    const dir = resolve(__dirname, '..', l.key)
    if (existsSync(dir)) map[l.key] = collectPages(dir)
  }
  const header = `/* =====================================================================================
 * 本文件由 docs/.vitepress/config.ts 自动生成（locale 页面清单），请勿手改。
 * 新增 / 删除译本 md 后重启 docs:dev 或重跑 docs:build 即自动更新。
 * 用途：侧栏条目门禁 / nav 入口门禁 / 主题语言切换回退（缺译本时回退到该语言首页）。
 * ===================================================================================== */`
  try {
    writeFileSync(
      resolve(__dirname, 'theme', 'locale-pages.ts'),
      `${header}\nexport const LOCALE_PAGES: Record<string, string[]> = ${JSON.stringify(map, null, 2)}\n`,
    )
  } catch {
    /* 只读环境（CI）静默失败：清单仍可内存使用，仅 theme 导入文件缺失 */
  }
  return map
}

const LOCALE_PAGES = generateLocalePages()

function pageExists(key: string, rel: string): boolean {
  return (LOCALE_PAGES[key] ?? []).includes(rel)
}

/** 按 items 声明顺序找首个在该语言存在的页面 slug，全缺失时返回 null */
function firstExistingSlug(
  key: string,
  section: string,
  orderedSlugs: string[],
): string | null {
  for (const slug of orderedSlugs) {
    if (pageExists(key, `${section}/${slug}`)) return slug
  }
  return null
}

/** COMPONENT_GROUPS 声明顺序的全部组件 slug（平铺） */
function allComponentSlugs(): string[] {
  return COMPONENT_GROUPS.flatMap((g) => g.items.map((item) => item.slug))
}


// ── UI 文案（每语言一份，术语按 docs/i18n/glossary.md 术语表）──────────────
const UI = {
  nav: {
    guide: { 'zh-CN': '指南', 'en-US': 'Guide', 'zh-TW': '指南', 'ja-JP': 'ガイド', 'ko-KR': '가이드', es: 'Guía', ar: 'دليل', 'fr-FR': 'Guide', ru: 'Руководство' },
    components: { 'zh-CN': '组件', 'en-US': 'Components', 'zh-TW': '元件', 'ja-JP': 'コンポーネント', 'ko-KR': '컴포넌트', es: 'Componentes', ar: 'المكوّنات', 'fr-FR': 'Composants', ru: 'Компоненты' },
    services: { 'zh-CN': '服务', 'en-US': 'Services', 'zh-TW': '服務', 'ja-JP': 'サービス', 'ko-KR': '서비스', es: 'Servicios', ar: 'الخدمات', 'fr-FR': 'Services', ru: 'Сервисы' },
    family: { 'zh-CN': '家族', 'en-US': 'Family', 'zh-TW': '家族', 'ja-JP': 'ファミリー', 'ko-KR': '패밀리', es: 'Familia', ar: 'العائلة', 'fr-FR': 'Famille', ru: 'Семейство' },
  },
  outline: {
    'zh-CN': '本页目录',
    'en-US': 'On this page',
    'zh-TW': '本頁目錄',
    'ja-JP': 'このページの内容',
    'ko-KR': '이 페이지 목차',
    es: 'En esta página',
    ar: 'في هذه الصفحة',
    'fr-FR': 'Sur cette page',
    ru: 'Содержание страницы',
  },
  prev: {
    'zh-CN': '上一页',
    'en-US': 'Previous',
    'zh-TW': '上一頁',
    'ja-JP': '前へ',
    'ko-KR': '이전 페이지',
    es: 'Anterior',
    ar: 'السابق',
    'fr-FR': 'Précédent',
    ru: 'Назад',
  },
  next: {
    'zh-CN': '下一页',
    'en-US': 'Next',
    'zh-TW': '下一頁',
    'ja-JP': '次へ',
    'ko-KR': '다음 페이지',
    es: 'Siguiente',
    ar: 'التالي',
    'fr-FR': 'Suivant',
    ru: 'Далее',
  },
  lastUpdated: {
    'zh-CN': '最后更新于',
    'en-US': 'Last updated',
    'zh-TW': '最後更新於',
    'ja-JP': '最終更新',
    'ko-KR': '최근 업데이트',
    es: 'Última actualización',
    ar: 'آخر تحديث',
    'fr-FR': 'Dernière mise à jour',
    ru: 'Последнее обновление',
  },
  returnToTop: {
    'zh-CN': '回到顶部',
    'en-US': 'Return to top',
    'zh-TW': '回到頂部',
    'ja-JP': '上に戻る',
    'ko-KR': '맨 위로',
    es: 'Volver arriba',
    ar: 'العودة للأعلى',
    'fr-FR': 'Retour en haut',
    ru: 'Наверх',
  },
  menu: {
    'zh-CN': '菜单',
    'en-US': 'Menu',
    'zh-TW': '選單',
    'ja-JP': 'メニュー',
    'ko-KR': '메뉴',
    es: 'Menú',
    ar: 'القائمة',
    'fr-FR': 'Menu',
    ru: 'Меню',
  },
  theme: {
    'zh-CN': '主题',
    'en-US': 'Theme',
    'zh-TW': '主題',
    'ja-JP': 'テーマ',
    'ko-KR': '테마',
    es: 'Tema',
    ar: 'السمة',
    'fr-FR': 'Thème',
    ru: 'Тема',
  },
  toLight: {
    'zh-CN': '切换到浅色模式',
    'en-US': 'Switch to light mode',
    'zh-TW': '切換到淺色模式',
    'ja-JP': 'ライトモードに切り替え',
    'ko-KR': '라이트 모드로 전환',
    es: 'Cambiar a modo claro',
    ar: 'التبديل إلى الوضع الفاتح',
    'fr-FR': 'Passer en mode clair',
    ru: 'Переключить на светлую тему',
  },
  toDark: {
    'zh-CN': '切换到深色模式',
    'en-US': 'Switch to dark mode',
    'zh-TW': '切換到深色模式',
    'ja-JP': 'ダークモードに切り替え',
    'ko-KR': '다크 모드로 전환',
    es: 'Cambiar a modo oscuro',
    ar: 'التبديل إلى الوضع الداكن',
    'fr-FR': 'Passer en mode sombre',
    ru: 'Переключить на тёмную тему',
  },
  description: {
    'zh-CN': '支付宝小程序原生 UI 组件库（Component + AXML/ACSS/SJS，零第三方框架依赖）',
    'en-US': 'Native Alipay Mini Program UI component library (Component + AXML/ACSS/SJS, zero third-party framework)',
    'zh-TW': '支付寶小程式原生 UI 元件庫（Component + AXML/ACSS/SJS，零第三方框架依賴）',
    'ja-JP': 'Alipay ミニプログラムネイティブ UI コンポーネントライブラリ（Component + AXML/ACSS/SJS、サードパーティフレームワーク不要）',
    'ko-KR': 'Alipay 미니프로그램 네이티브 UI 컴포넌트 라이브러리 (Component + AXML/ACSS/SJS, 서드파티 프레임워크 없음)',
    es: 'Biblioteca nativa de componentes UI para Mini Programa de Alipay (Component + AXML/ACSS/SJS, sin frameworks de terceros)',
    ar: 'مكتبة مكوّنات واجهة أصلية لبرنامج Alipay المصغر (Component + AXML/ACSS/SJS، بدون أطر عمل خارجية)',
    'fr-FR': "Bibliothèque native de composants UI pour Mini Programme Alipay (Component + AXML/ACSS/SJS, sans framework tiers)",
    ru: 'Нативная библиотека компонентов UI для Alipay Mini Program (Component + AXML/ACSS/SJS, без сторонних фреймворков)',
  },
  // 站点标题（SEO <title> 用，描述性文案利于搜索；导航栏显示短品牌名走 themeConfig.siteTitle）
  siteTitle: {
    'zh-CN': 'lh-ui-alipay · 支付宝小程序原生国风组件库',
    'en-US': 'lh-ui-alipay · Native Alipay Mini Program Chinese-style UI Library',
    'zh-TW': 'lh-ui-alipay · 支付寶小程式原生國風元件庫',
    'ja-JP': 'lh-ui-alipay · Alipay ミニプログラム向け中国風 UI ライブラリ',
    'ko-KR': 'lh-ui-alipay · Alipay 미니프로그램용 중국풍 UI 라이브러리',
    es: 'lh-ui-alipay · Biblioteca de UI de estilo chino para Mini Programa de Alipay',
    ar: 'lh-ui-alipay · مكتبة واجهة صينية الطراز لبرنامج Alipay المصغر',
    'fr-FR': "lh-ui-alipay · Bibliothèque d'UI au style chinois pour Mini Programme Alipay",
    ru: 'lh-ui-alipay · Библиотека UI в китайском стиле для Alipay Mini Program',
  },
}

// ── 侧边栏数据：新增组件只需在 data/component-labels.ts 加一条 ─────────────
// 指南与服务标签只在侧边栏出现，不进首页，故留在此文件
type Labels = Record<Lang, string>

const guideGroup: Labels = {
  'zh-CN': '开始',
  'en-US': 'Getting Started',
  'zh-TW': '開始',
  'ja-JP': 'はじめに',
  'ko-KR': '시작하기',
  es: 'Introducción',
  ar: 'البدء',
  'fr-FR': 'Démarrage',
  ru: 'Начало работы',
}

const serviceGroup: Labels = {
  'zh-CN': '命令式服务',
  'en-US': 'Imperative Services',
  'zh-TW': '命令式服務',
  'ja-JP': '命令型サービス',
  'ko-KR': '명령형 서비스',
  es: 'Servicios imperativos',
  ar: 'الخدمات الأمرية',
  'fr-FR': 'Services impératifs',
  ru: 'Императивные сервисы',
}

const guideItems: { slug: string; labels: Labels }[] = [
  {
    slug: 'installation',
    labels: { 'zh-CN': '安装', 'en-US': 'Installation', 'zh-TW': '安裝', 'ja-JP': 'インストール', 'ko-KR': '설치', es: 'Instalación', ar: 'التثبيت', 'fr-FR': 'Installation', ru: 'Установка' },
  },
  {
    slug: 'quickstart',
    labels: { 'zh-CN': '快速上手', 'en-US': 'Quick Start', 'zh-TW': '快速上手', 'ja-JP': 'クイックスタート', 'ko-KR': '빠른 시작', es: 'Inicio rápido', ar: 'البدء السريع', 'fr-FR': 'Démarrage rapide', ru: 'Быстрый старт' },
  },
  {
    slug: 'uniapp-relation',
    labels: { 'zh-CN': '与 uniapp 的关系', 'en-US': 'Relationship with uni-app', 'zh-TW': '與 uniapp 的關係', 'ja-JP': 'uniapp との関係', 'ko-KR': 'uniapp와의 관계', es: 'Relación con uni-app', ar: 'العلاقة مع uniapp', 'fr-FR': 'Relation avec uni-app', ru: 'Отношение с uni-app' },
  },
  {
    slug: 'differences',
    labels: { 'zh-CN': '与 vue3 / uniapp 的差异', 'en-US': 'Differences from vue3 / uniapp', 'zh-TW': '與 vue3 / uniapp 的差異', 'ja-JP': 'vue3 / uniapp との差異', 'ko-KR': 'vue3 / uniapp와의 차이', es: 'Diferencias con vue3 / uniapp', ar: 'اختلافات عن vue3 / uniapp', 'fr-FR': 'Différences avec vue3 / uniapp', ru: 'Отличия от vue3 / uniapp' },
  },
  {
    slug: 'platform',
    labels: { 'zh-CN': '平台能力与验证', 'en-US': 'Platform Capabilities and Verification', 'zh-TW': '平台能力與驗證', 'ja-JP': 'プラットフォーム能力と検証', 'ko-KR': '플랫폼 기능 및 검증', es: 'Capacidades y verificación de la plataforma', ar: 'قدرات المنصة والتحقق منها', 'fr-FR': 'Capacités et vérification de la plateforme', ru: 'Возможности платформы и их проверка' },
  },
  {
    slug: 'runtime-checklist',
    labels: { 'zh-CN': '运行时调试清单', 'en-US': 'Runtime Debugging Checklist', 'zh-TW': '執行時除錯清單', 'ja-JP': 'ランタイムデバッグチェックリスト', 'ko-KR': '런타임 디버그 체크리스트', es: 'Lista de verificación de depuración en tiempo de ejecución', ar: 'قائمة التحقق من تصحيح وقت التشغيل', 'fr-FR': 'Liste de vérification du débogage à l’exécution', ru: 'Контрольный список отладки во время выполнения' },
  },
  {
    slug: 'faq',
    labels: { 'zh-CN': '常见问题', 'en-US': 'FAQ', 'zh-TW': '常見問題', 'ja-JP': 'よくある質問', 'ko-KR': '자주 묻는 질문', es: 'Preguntas frecuentes', ar: 'الأسئلة الشائعة', 'fr-FR': 'FAQ', ru: 'Частые вопросы' },
  },
]

const serviceItems: { slug: string; labels: Labels }[] = [
  {
    slug: 'message',
    labels: { 'zh-CN': 'Message 消息提示', 'en-US': 'Message', 'zh-TW': 'Message 訊息提示', 'ja-JP': 'Message メッセージ', 'ko-KR': 'Message 메시지', es: 'Message (notificación)', ar: 'Message (رسالة)', 'fr-FR': 'Message (notification)', ru: 'Message (сообщение)' },
  },
  {
    slug: 'loading',
    labels: { 'zh-CN': 'Loading 加载', 'en-US': 'Loading', 'zh-TW': 'Loading 載入', 'ja-JP': 'Loading ローディング', 'ko-KR': 'Loading 로딩', es: 'Cargando', ar: 'تحميل Loading', 'fr-FR': 'Chargement', ru: 'Загрузка' },
  },
]

// 条目级内容门禁：译本目录缺该页时隐藏侧栏条目（页面本就 404），
// 避免侧栏出现坏链；整组为空时隐藏该组。译本补齐后自动恢复（2026-11-30）。
function buildSidebar(prefix: string, lang: Lang, key: string) {
  const group = (labels: Labels, section: string, items: { slug: string; labels: Labels }[]) => {
    const kept = items.filter((i) => pageExists(key, `${section}/${i.slug}`))
    return kept.length
      ? {
          text: labels[lang],
          items: kept.map((item) => ({ text: item.labels[lang], link: `${prefix}/${section}/${item.slug}` })),
        }
      : null
  }
  return [
    group(guideGroup, 'guide', guideItems),
    ...COMPONENT_GROUPS.map((g) => {
      const kept = g.items.filter((item) => pageExists(key, `components/${item.slug}`))
      return kept.length
        ? {
            text: g.labels[lang],
            items: kept.map((item) => ({
              text: item.labels[lang],
              link: `${prefix}/components/${item.slug}`,
            })),
          }
        : null
    }),
    group(serviceGroup, 'services', serviceItems),
  ].filter((g): g is NonNullable<typeof g> => g !== null)
}

// ── 由 LOCALES + UI + 侧边栏数据自动生成九份 locale 配置 ───────────────
function buildLocales() {
  const locales: Record<string, object> = {}
  for (const l of LOCALES) {
    // 内容门禁：目标语言内容目录尚不存在时跳过（切换器不展示该语言），目录出现后自动失效
    // 注意 __dirname 是 docs/.vitepress，而内容目录在 docs/<key>/，要上一层
    if (l.key !== 'root' && !existsSync(resolve(__dirname, '..', l.key))) continue
    // root 的内容在 docs/ 根，其余语言在 docs/<key>/
    const prefix = l.key === 'root' ? '' : `/${l.key}`
    const entry: Record<string, unknown> = {
      label: l.label,
      lang: l.lang,
      title: UI.siteTitle[l.lang],
      description: UI.description[l.lang],
      ...(l.dir ? { dir: l.dir } : {}),
      themeConfig: {
        siteTitle: 'lh-ui-alipay',
        // nav 入口门禁：链接回退到该语言首个存在的页面；整段无译本时隐藏该项
        // （alipay 各外语站组件页暂无译本，「组件」入口暂隐，译本落地后自动恢复）
        nav: [
          ...(firstExistingSlug(l.key, 'guide', guideItems.map((i) => i.slug))
            ? [{ text: UI.nav.guide[l.lang], link: `${prefix}/guide/${firstExistingSlug(l.key, 'guide', guideItems.map((i) => i.slug))}`, activeMatch: `${prefix}/guide/` }]
            : []),
          ...(firstExistingSlug(l.key, 'components', allComponentSlugs())
            ? [{ text: UI.nav.components[l.lang], link: `${prefix}/components/${firstExistingSlug(l.key, 'components', allComponentSlugs())}`, activeMatch: `${prefix}/components/` }]
            : []),
          ...(firstExistingSlug(l.key, 'services', serviceItems.map((i) => i.slug))
            ? [{ text: UI.nav.services[l.lang], link: `${prefix}/services/${firstExistingSlug(l.key, 'services', serviceItems.map((i) => i.slug))}`, activeMatch: `${prefix}/services/` }]
            : []),
          { text: UI.nav.family[l.lang], link: 'https://www.lhgb.top/lhui/' },
        ],
        sidebar: buildSidebar(prefix, l.lang, l.key),
        outline: { level: [2, 3], label: UI.outline[l.lang] },
        docFooter: { prev: UI.prev[l.lang], next: UI.next[l.lang] },
        lastUpdated: { text: UI.lastUpdated[l.lang] },
        returnToTopLabel: UI.returnToTop[l.lang],
        sidebarMenuLabel: UI.menu[l.lang],
        darkModeSwitchLabel: UI.theme[l.lang],
        lightModeSwitchTitle: UI.toLight[l.lang],
        darkModeSwitchTitle: UI.toDark[l.lang],
        socialLinks: [{ icon: 'github', link: 'https://github.com/lhgb-top/lh-ui-alipay' }],
        footer: {
          copyright: beianCopyright(l.lang, base),
        },
      },
    }
    if (l.key === 'root') {
      locales.root = entry
    } else {
      locales[l.key] = { ...entry, link: `/${l.key}/` }
    }
  }
  return locales
}

export default defineConfig({
  lang: 'zh-CN',
  title: UI.siteTitle['zh-CN'],
  description: UI.description['zh-CN'],
  base,
  cleanUrls: true,
  lastUpdated: true,
  // sitemap：产物输出 sitemap.xml，robots.txt 指向 https://www.lhgb.top/lhui/alipay/sitemap.xml
  sitemap: {
    hostname: hostname + base,
  },
  head: [
    ['link', { rel: 'icon', type: 'image/png', sizes: '512x512', href: `${base}logo.png` }],
    ['link', { rel: 'icon', sizes: '32x32', href: `${base}favicon.ico` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` }],
    ['meta', { property: 'og:image', content: `${hostname}${base}og.png` }],
    ['meta', { name: 'twitter:image', content: `${hostname}${base}og.png` }],
    ['meta', { name: 'referrer', content: 'strict-origin-when-cross-origin' }],
    // 主题预设防闪烁：在页面首次绘制前同步应用用户上次选择的预设变量
    ['script', {}, PRESET_FOUC_SCRIPT],
  ],
  locales: buildLocales(),
  vite: {
    resolve: {
      alias: [
        // 预设切换器消费 @lh-ui/share/theme：家族布局下解析到同级 share 仓源码
        // （改 share 即时在 docs 生效）；兄弟仓不存在时守卫返回空、回退 npm 包
        ...createLocalShareAliases(resolve(__dirname, '../..')),
      ],
    },
  },
})
