/**
 * 文档侧边栏组件标签数据源（支付宝小程序原生端，7 组 95 项）。
 *
 * 九语言 labels 沿用家族兄弟仓（plus / vue2 / uniapp）的同名组件标签，
 * 兄弟仓均缺的组件按家族术语风格在本文件补齐；slug 决定所有语言下的 URL（不译）。
 * 与 config.ts 衔接：buildSidebar(prefix, groups, lang) 按当前语言取 labels。
 */

export type Lang = 'zh-CN' | 'en-US' | 'zh-TW' | 'ja-JP' | 'ko-KR' | 'es' | 'ar' | 'fr-FR' | 'ru'

export interface SidebarEntry {
  /** 文档 slug，链接为 `/components/${slug}`（不译） */
  slug: string
  /** 九语言展示名 */
  labels: Record<Lang, string>
}

export interface SidebarGroup {
  /** 九语言分组名 */
  labels: Record<Lang, string>
  items: SidebarEntry[]
}

const basicGroup: SidebarGroup = {
  labels: { 'zh-CN': "基础组件", 'en-US': "Basics", 'zh-TW': "基礎元件", 'ja-JP': "基本コンポーネント", 'ko-KR': "기본 컴포넌트", es: "Conceptos básicos", ar: "المكوّنات الأساسية", 'fr-FR': "Composants de base", ru: "Базовые компоненты"},
  items: [
      { slug: 'button', labels: { 'zh-CN': "Button 按钮", 'en-US': "Button", 'zh-TW': "Button 按鈕", 'ja-JP': "Button ボタン", 'ko-KR': "Button 버튼", es: "Botón", ar: "زر Button", 'fr-FR': "Bouton", ru: "Кнопка"} },
      { slug: 'icon', labels: { 'zh-CN': "Icon 图标", 'en-US': "Icon", 'zh-TW': "Icon 圖示", 'ja-JP': "Icon アイコン", 'ko-KR': "Icon 아이콘", es: "Icono", ar: "أيقونة Icon", 'fr-FR': "Icône", ru: "Значок"} },
      { slug: 'tag', labels: { 'zh-CN': "Tag 标签", 'en-US': "Tag", 'zh-TW': "Tag 標籤", 'ja-JP': "Tag タグ", 'ko-KR': "Tag 태그", es: "Etiqueta", ar: "وسم Tag", 'fr-FR': "Étiquette", ru: "Тег"} },
      { slug: 'text', labels: { 'zh-CN': "Text 文本", 'en-US': "Text", 'zh-TW': "Text 文字", 'ja-JP': "Text テキスト", 'ko-KR': "Text 텍스트", es: "Texto", ar: "نص Text", 'fr-FR': "Texte", ru: "Текст"} },
      { slug: 'link', labels: { 'zh-CN': "Link 链接", 'en-US': "Link", 'zh-TW': "Link 連結", 'ja-JP': "Link リンク", 'ko-KR': "Link 링크", es: "Enlace", ar: "رابط Link", 'fr-FR': "Lien", ru: "Ссылка"} },
  ],
}

const configGroup: SidebarGroup = {
  labels: { 'zh-CN': "配置", 'en-US': "Configuration", 'zh-TW': "設定", 'ja-JP': "設定", 'ko-KR': "구성", es: "Configuración", ar: "التكوين", 'fr-FR': "Configuration", ru: "Конфигурация"},
  items: [
      { slug: 'config-provider', labels: { 'zh-CN': "ConfigProvider 配置", 'en-US': "ConfigProvider", 'zh-TW': "ConfigProvider 設定", 'ja-JP': "ConfigProvider 設定", 'ko-KR': "ConfigProvider 설정", es: "ConfigProvider (configuración)", ar: "ConfigProvider (إعداد)", 'fr-FR': "ConfigProvider (configuration)", ru: "ConfigProvider (настройка)"} },
  ],
}

const layoutGroup: SidebarGroup = {
  labels: { 'zh-CN': "布局", 'en-US': "Layout", 'zh-TW': "版面配置", 'ja-JP': "レイアウト", 'ko-KR': "레이아웃", es: "Diseño", ar: "التخطيط", 'fr-FR': "Mise en page", ru: "Макет"},
  items: [
      { slug: 'divider', labels: { 'zh-CN': "Divider 分割线", 'en-US': "Divider", 'zh-TW': "Divider 分隔線", 'ja-JP': "Divider 区切り線", 'ko-KR': "Divider 구분선", es: "Divisor", ar: "فاصل Divider", 'fr-FR': "Séparateur", ru: "Разделитель"} },
      { slug: 'space', labels: { 'zh-CN': "Space 间距", 'en-US': "Space", 'zh-TW': "Space 間距", 'ja-JP': "Space 間隔", 'ko-KR': "Space 간격", es: "Espaciado", ar: "تباعد Space", 'fr-FR': "Espacement", ru: "Интервал"} },
      { slug: 'grid', labels: { 'zh-CN': "Grid 栅格", 'en-US': "Grid", 'zh-TW': "Grid 欄格", 'ja-JP': "Grid グリッド", 'ko-KR': "Grid 그리드", es: "Rejilla", ar: "شبكة Grid", 'fr-FR': "Grille", ru: "Сетка"} },
      { slug: 'layout', labels: { 'zh-CN': "Layout 布局容器", 'en-US': "Layout", 'zh-TW': "Layout 版面容器", 'ja-JP': "Layout レイアウトコンテナ", 'ko-KR': "Layout 레이아웃 컨테이너", es: "Contenedor de diseño", ar: "حاوي التخطيط Layout", 'fr-FR': "Conteneur de mise en page", ru: "Контейнер макета"} },
      { slug: 'affix', labels: { 'zh-CN': "Affix 固钉", 'en-US': "Affix", 'zh-TW': "Affix 固釘", 'ja-JP': "Affix 固定", 'ko-KR': "Affix 고정", es: "Anclaje", ar: "تثبيت Affix", 'fr-FR': "Ancrage", ru: "Закрепление"} },
      { slug: 'root-portal', labels: { 'zh-CN': "RootPortal 弹层承载", 'en-US': "RootPortal", 'zh-TW': "RootPortal 彈層承載", 'ja-JP': "RootPortal ポータル", 'ko-KR': "RootPortal 포털", es: "RootPortal (portal)", ar: "RootPortal (بوابة)", 'fr-FR': "RootPortal (portail)", ru: "RootPortal (портал)"} },
  ],
}

const displayGroup: SidebarGroup = {
  labels: { 'zh-CN': "数据展示", 'en-US': "Data Display", 'zh-TW': "資料展示", 'ja-JP': "データ表示", 'ko-KR': "데이터 표시", es: "Visualización de datos", ar: "عرض البيانات", 'fr-FR': "Affichage des données", ru: "Отображение данных"},
  items: [
      { slug: 'avatar', labels: { 'zh-CN': "Avatar 头像", 'en-US': "Avatar", 'zh-TW': "Avatar 頭像", 'ja-JP': "Avatar アバター", 'ko-KR': "Avatar 아바타", es: "Avatar", ar: "Avatar (صورة رمزية)", 'fr-FR': "Avatar", ru: "Аватар"} },
      { slug: 'badge', labels: { 'zh-CN': "Badge 徽标", 'en-US': "Badge", 'zh-TW': "Badge 徽標", 'ja-JP': "Badge バッジ", 'ko-KR': "Badge 배지", es: "Insignia", ar: "شارة Badge", 'fr-FR': "Badge", ru: "Бейдж"} },
      { slug: 'card', labels: { 'zh-CN': "Card 卡片", 'en-US': "Card", 'zh-TW': "Card 卡片", 'ja-JP': "Card カード", 'ko-KR': "Card 카드", es: "Tarjeta", ar: "بطاقة Card", 'fr-FR': "Carte", ru: "Карточка"} },
      { slug: 'carousel', labels: { 'zh-CN': "Carousel 轮播", 'en-US': "Carousel", 'zh-TW': "Carousel 輪播", 'ja-JP': "Carousel カルーセル", 'ko-KR': "Carousel 캐러셀", es: "Carrusel", ar: "عرض دوار Carousel", 'fr-FR': "Carrousel", ru: "Карусель"} },
      { slug: 'countdown', labels: { 'zh-CN': "Countdown 倒计时", 'en-US': "Countdown", 'zh-TW': "Countdown 倒數計時", 'ja-JP': "Countdown カウントダウン", 'ko-KR': "Countdown 카운트다운", es: "Cuenta regresiva", ar: "العد التنازلي Countdown", 'fr-FR': "Compte à rebours", ru: "Обратный отсчёт"} },
      { slug: 'collapse', labels: { 'zh-CN': "Collapse 折叠面板", 'en-US': "Collapse", 'zh-TW': "Collapse 折疊面板", 'ja-JP': "Collapse 折りたたみパネル", 'ko-KR': "Collapse 접기 패널", es: "Panel plegable", ar: "لوحة قابلة للطي Collapse", 'fr-FR': "Panneau repliable", ru: "Сворачиваемая панель"} },
      { slug: 'collapse-item', labels: { 'zh-CN': "CollapseItem 折叠项", 'en-US': "CollapseItem", 'zh-TW': "CollapseItem 折疊項目", 'ja-JP': "CollapseItem 折りたたみ項目", 'ko-KR': "CollapseItem 접기 항목", es: "CollapseItem (elemento plegable)", ar: "CollapseItem (عنصر قابل للطي)", 'fr-FR': "CollapseItem (élément repliable)", ru: "CollapseItem (элемент сворачиваемой панели)"} },
      { slug: 'descriptions', labels: { 'zh-CN': "Descriptions 描述列表", 'en-US': "Descriptions", 'zh-TW': "Descriptions 描述列表", 'ja-JP': "Descriptions 記述リスト", 'ko-KR': "Descriptions 설명 목록", es: "Descripciones", ar: "قائمة الوصف Descriptions", 'fr-FR': "Descriptions", ru: "Описания"} },
      { slug: 'empty', labels: { 'zh-CN': "Empty 空状态", 'en-US': "Empty", 'zh-TW': "Empty 空狀態", 'ja-JP': "Empty 空の状態", 'ko-KR': "Empty 빈 상태", es: "Vacío", ar: "فارغ Empty", 'fr-FR': "Vide", ru: "Пусто"} },
      { slug: 'image', labels: { 'zh-CN': "Image 图片", 'en-US': "Image", 'zh-TW': "Image 圖片", 'ja-JP': "Image 画像", 'ko-KR': "Image 이미지", es: "Imagen", ar: "صورة Image", 'fr-FR': "Image", ru: "Изображение"} },
      { slug: 'progress', labels: { 'zh-CN': "Progress 进度条", 'en-US': "Progress", 'zh-TW': "Progress 進度條", 'ja-JP': "Progress プログレスバー", 'ko-KR': "Progress 진행률 표시줄", es: "Barra de progreso", ar: "شريط التقدم Progress", 'fr-FR': "Barre de progression", ru: "Индикатор выполнения"} },
      { slug: 'skeleton', labels: { 'zh-CN': "Skeleton 骨架屏", 'en-US': "Skeleton", 'zh-TW': "Skeleton 骨架屏", 'ja-JP': "Skeleton スケルトン", 'ko-KR': "Skeleton 스켈레톤", es: "Esqueleto", ar: "هيكل Skeleton", 'fr-FR': "Squelette", ru: "Скелетон"} },
      { slug: 'skeleton-item', labels: { 'zh-CN': "SkeletonItem 骨架项", 'en-US': "SkeletonItem", 'zh-TW': "SkeletonItem 骨架項目", 'ja-JP': "SkeletonItem スケルトン項目", 'ko-KR': "SkeletonItem 스켈레톤 항목", es: "SkeletonItem (elemento de esqueleto)", ar: "SkeletonItem (عنصر الهيكل)", 'fr-FR': "SkeletonItem (élément de squelette)", ru: "SkeletonItem (элемент скелета)"} },
      { slug: 'spinner', labels: { 'zh-CN': "Spinner 旋转图形", 'en-US': "Spinner", 'zh-TW': "Spinner 旋轉圖形", 'ja-JP': "Spinner スピナー", 'ko-KR': "Spinner 회전 그래픽", es: "Spinner (indicador giratorio)", ar: "Spinner (مؤشر دوّار)", 'fr-FR': "Spinner (indicateur de chargement)", ru: "Spinner (вращающийся индикатор)"} },
      { slug: 'statistic', labels: { 'zh-CN': "Statistic 统计数值", 'en-US': "Statistic", 'zh-TW': "Statistic 統計數值", 'ja-JP': "Statistic 統計数値", 'ko-KR': "Statistic 통계 수치", es: "Estadística", ar: "إحصائية Statistic", 'fr-FR': "Statistique", ru: "Статистика"} },
      { slug: 'chart', labels: { 'zh-CN': "Chart 统计图", 'en-US': "Chart", 'zh-TW': "Chart 統計圖", 'ja-JP': "Chart チャート", 'ko-KR': "Chart 차트", es: "Gráfico", ar: "مخطط Chart", 'fr-FR': "Graphique", ru: "Диаграмма"} },
      { slug: 'transfer', labels: { 'zh-CN': "Transfer 穿梭框", 'en-US': "Transfer", 'zh-TW': "Transfer 穿梭框", 'ja-JP': "Transfer トランスファー", 'ko-KR': "Transfer 트랜스퍼", es: "Transferencia", ar: "نقل Transfer", 'fr-FR': "Transfert", ru: "Перенос"} },
      { slug: 'tree', labels: { 'zh-CN': "Tree 树形控件", 'en-US': "Tree", 'zh-TW': "Tree 樹狀元件", 'ja-JP': "Tree ツリー", 'ko-KR': "Tree 트리", es: "Árbol", ar: "شجرة Tree", 'fr-FR': "Arborescence", ru: "Дерево"} },
      { slug: 'tree-select', labels: { 'zh-CN': "TreeSelect 树选择", 'en-US': "TreeSelect", 'zh-TW': "TreeSelect 樹選擇", 'ja-JP': "TreeSelect ツリーセレクト", 'ko-KR': "TreeSelect 트리 선택기", es: "Selector en árbol", ar: "اختيار شجري TreeSelect", 'fr-FR': "Sélecteur arborescent", ru: "Дерево-выбор"} },
      { slug: 'table', labels: { 'zh-CN': "Table 表格", 'en-US': "Table", 'zh-TW': "Table 表格", 'ja-JP': "Table テーブル", 'ko-KR': "Table 테이블", es: "Tabla", ar: "جدول Table", 'fr-FR': "Tableau", ru: "Таблица"} },
      { slug: 'cascader', labels: { 'zh-CN': "Cascader 级联选择器", 'en-US': "Cascader", 'zh-TW': "Cascader 級聯選擇器", 'ja-JP': "Cascader カスケードセレクト", 'ko-KR': "Cascader 계단식 선택기", es: "Selector en cascada", ar: "اختيار متسلسل Cascader", 'fr-FR': "Sélecteur en cascade", ru: "Каскадный выбор"} },
      { slug: 'calendar', labels: { 'zh-CN': "Calendar 日历面板", 'en-US': "Calendar", 'zh-TW': "Calendar 日曆面板", 'ja-JP': "Calendar カレンダー", 'ko-KR': "Calendar 캘린더", es: "Calendario", ar: "تقويم Calendar", 'fr-FR': "Calendrier", ru: "Календарь"} },
      { slug: 'virtual-list', labels: { 'zh-CN': "VirtualList 虚拟列表", 'en-US': "VirtualList", 'zh-TW': "VirtualList 虛擬列表", 'ja-JP': "VirtualList 仮想リスト", 'ko-KR': "VirtualList 가상 목록", es: "Lista virtual", ar: "قائمة افتراضية VirtualList", 'fr-FR': "Liste virtuelle", ru: "Виртуальный список"} },
      { slug: 'list', labels: { 'zh-CN': "List 滚动列表", 'en-US': "List", 'zh-TW': "List 滾動列表", 'ja-JP': "List リスト", 'ko-KR': "List 리스트", es: "Lista", ar: "قائمة List", 'fr-FR': "Liste", ru: "Список"} },
      { slug: 'watermark', labels: { 'zh-CN': "Watermark 水印", 'en-US': "Watermark", 'zh-TW': "Watermark 浮水印", 'ja-JP': "Watermark ウォーターマーク", 'ko-KR': "Watermark 워터마크", es: "Marca de agua", ar: "علامة مائية Watermark", 'fr-FR': "Filigrane", ru: "Водяной знак"} },
      { slug: 'ellipsis', labels: { 'zh-CN': "Ellipsis 文本省略", 'en-US': "Ellipsis", 'zh-TW': "Ellipsis 文本省略", 'ja-JP': "Ellipsis テキスト省略", 'ko-KR': "Ellipsis 텍스트 생략", es: "Elipsis", ar: "Ellipsis اقتطاع النص", 'fr-FR': "Ellipse", ru: "Ellipsis усечение текста"} },
      { slug: 'highlight', labels: { 'zh-CN': "Highlight 文本高亮", 'en-US': "Highlight", 'zh-TW': "Highlight 文本高亮", 'ja-JP': "Highlight ハイライト", 'ko-KR': "Highlight 강조", es: "Resaltado", ar: "Highlight تمييز النص", 'fr-FR': "Surlignage", ru: "Highlight подсветка текста"} },
      { slug: 'circle-progress', labels: { 'zh-CN': "CircleProgress 进度环", 'en-US': "CircleProgress", 'zh-TW': "CircleProgress 環形進度", 'ja-JP': "CircleProgress 円形プログレス", 'ko-KR': "CircleProgress 원형 진행률", es: "Progreso circular", ar: "CircleProgress تقدّم دائري", 'fr-FR': "Progression circulaire", ru: "CircleProgress кольцевой индикатор"} },
      { slug: 'image-preview', labels: { 'zh-CN': "ImagePreview 图片预览", 'en-US': "ImagePreview", 'zh-TW': "ImagePreview 圖片預覽", 'ja-JP': "ImagePreview 画像プレビュー", 'ko-KR': "ImagePreview 이미지 미리보기", es: "Vista previa de imagen", ar: "معاينة الصورة ImagePreview", 'fr-FR': "Aperçu d’image", ru: "Просмотр изображений"} },
      { slug: 'qrcode', labels: { 'zh-CN': "Qrcode 二维码", 'en-US': "Qrcode", 'zh-TW': "Qrcode 二維碼", 'ja-JP': "Qrcode QRコード", 'ko-KR': "Qrcode QR 코드", es: "Código QR", ar: "رمز QR", 'fr-FR': "QR code", ru: "QR-код"} },
      { slug: 'barcode', labels: { 'zh-CN': "Barcode 条形码", 'en-US': "Barcode", 'zh-TW': "Barcode 條碼", 'ja-JP': "Barcode バーコード", 'ko-KR': "Barcode 바코드", es: "Código de barras", ar: "الرمز الشريطي Barcode", 'fr-FR': "Code-barres", ru: "Штрих-код"} },
      { slug: 'notice-bar', labels: { 'zh-CN': "NoticeBar 公告栏", 'en-US': "NoticeBar", 'zh-TW': "NoticeBar 公告欄", 'ja-JP': "NoticeBar お知らせバー", 'ko-KR': "NoticeBar 공지 표시줄", es: "Barra de avisos", ar: "شريط الإشعارات NoticeBar", 'fr-FR': "Barre d'avis", ru: "NoticeBar панель уведомлений"} },
  ],
}

const formGroup: SidebarGroup = {
  labels: { 'zh-CN': "表单组件", 'en-US': "Form Components", 'zh-TW': "表單元件", 'ja-JP': "フォームコンポーネント", 'ko-KR': "폼 컴포넌트", es: "Componentes de formulario", ar: "مكوّنات النموذج", 'fr-FR': "Composants de formulaire", ru: "Компоненты форм"},
  items: [
      { slug: 'input', labels: { 'zh-CN': "Input 输入框", 'en-US': "Input", 'zh-TW': "Input 輸入框", 'ja-JP': "Input 入力フィールド", 'ko-KR': "Input 입력 상자", es: "Campo de entrada", ar: "حقل إدخال Input", 'fr-FR': "Champ de saisie", ru: "Поле ввода"} },
      { slug: 'input-number', labels: { 'zh-CN': "InputNumber 计数器", 'en-US': "InputNumber", 'zh-TW': "InputNumber 計數器", 'ja-JP': "InputNumber 数値入力", 'ko-KR': "InputNumber 숫자 입력", es: "InputNumber (contador)", ar: "InputNumber (عدّاد)", 'fr-FR': "InputNumber (compteur)", ru: "InputNumber (счётчик)"} },
      { slug: 'input-tag', labels: { 'zh-CN': "InputTag 标签输入", 'en-US': "InputTag", 'zh-TW': "InputTag 標籤輸入", 'ja-JP': "InputTag タグ入力", 'ko-KR': "InputTag 태그 입력", es: "Entrada de etiquetas", ar: "إدخال الوسوم InputTag", 'fr-FR': "Saisie de tags", ru: "Ввод тегов"} },
      { slug: 'autocomplete', labels: { 'zh-CN': "Autocomplete 自动补全", 'en-US': "Autocomplete", 'zh-TW': "Autocomplete 自動補全", 'ja-JP': "Autocomplete オートコンプリート", 'ko-KR': "Autocomplete 자동 완성", es: "Autocompletar", ar: "الإكمال التلقائي Autocomplete", 'fr-FR': "Saisie automatique", ru: "Автодополнение"} },
      { slug: 'mentions', labels: { 'zh-CN': "Mentions @提及", 'en-US': "Mentions", 'zh-TW': "Mentions @提及", 'ja-JP': "Mentions メンション", 'ko-KR': "Mentions 멘션", es: "Menciones", ar: "إشارات Mentions", 'fr-FR': "Mentions", ru: "Упоминания"} },
      { slug: 'select', labels: { 'zh-CN': "Select 选择器", 'en-US': "Select", 'zh-TW': "Select 選擇器", 'ja-JP': "Select セレクト", 'ko-KR': "Select 셀렉트", es: "Selector", ar: "منتقي Select", 'fr-FR': "Sélecteur", ru: "Выпадающий список"} },
      { slug: 'tree-select', labels: { 'zh-CN': "TreeSelect 树选择", 'en-US': "TreeSelect", 'zh-TW': "TreeSelect 樹選擇", 'ja-JP': "TreeSelect ツリーセレクト", 'ko-KR': "TreeSelect 트리 선택기", es: "Selector en árbol", ar: "اختيار شجري TreeSelect", 'fr-FR': "Sélecteur arborescent", ru: "Дерево-выбор"} },
      { slug: 'color-picker', labels: { 'zh-CN': "ColorPicker 颜色选择器", 'en-US': "ColorPicker", 'zh-TW': "ColorPicker 顏色選擇器", 'ja-JP': "ColorPicker カラーピッカー", 'ko-KR': "ColorPicker 색상 선택기", es: "Selector de color", ar: "منتقي الألوان ColorPicker", 'fr-FR': "Sélecteur de couleur", ru: "Выбор цвета"} },
      { slug: 'slider', labels: { 'zh-CN': "Slider 滑块", 'en-US': "Slider", 'zh-TW': "Slider 滑桿", 'ja-JP': "Slider スライダー", 'ko-KR': "Slider 슬라이더", es: "Deslizador", ar: "شريط تمرير Slider", 'fr-FR': "Curseur", ru: "Ползунок"} },
      { slug: 'rate', labels: { 'zh-CN': "Rate 评分", 'en-US': "Rate", 'zh-TW': "Rate 評分", 'ja-JP': "Rate 評価", 'ko-KR': "Rate 평점", es: "Valoración", ar: "تقييم Rate", 'fr-FR': "Évaluation", ru: "Оценка"} },
      { slug: 'date-picker', labels: { 'zh-CN': "DatePicker 日期选择器", 'en-US': "DatePicker", 'zh-TW': "DatePicker 日期選擇器", 'ja-JP': "DatePicker 日付ピッカー", 'ko-KR': "DatePicker 날짜 선택기", es: "Selector de fecha", ar: "منتقي التاريخ DatePicker", 'fr-FR': "Sélecteur de date", ru: "Выбор даты"} },
      { slug: 'time-picker', labels: { 'zh-CN': "TimePicker 时间选择器", 'en-US': "TimePicker", 'zh-TW': "TimePicker 時間選擇器", 'ja-JP': "TimePicker 時刻ピッカー", 'ko-KR': "TimePicker 시간 선택기", es: "Selector de hora", ar: "منتقي الوقت TimePicker", 'fr-FR': "Sélecteur d'heure", ru: "Выбор времени"} },
      { slug: 'form', labels: { 'zh-CN': "Form 表单", 'en-US': "Form", 'zh-TW': "Form 表單", 'ja-JP': "Form フォーム", 'ko-KR': "Form 폼", es: "Formulario", ar: "نموذج Form", 'fr-FR': "Formulaire", ru: "Форма"} },
      { slug: 'upload', labels: { 'zh-CN': "Upload 上传", 'en-US': "Upload", 'zh-TW': "Upload 上傳", 'ja-JP': "Upload アップロード", 'ko-KR': "Upload 업로드", es: "Carga de archivos", ar: "رفع الملفات Upload", 'fr-FR': "Téléversement", ru: "Загрузка файлов"} },
      { slug: 'checkbox', labels: { 'zh-CN': "Checkbox 复选框", 'en-US': "Checkbox", 'zh-TW': "Checkbox 核取方塊", 'ja-JP': "Checkbox チェックボックス", 'ko-KR': "Checkbox 체크박스", es: "Casilla de verificación", ar: "مربع اختيار Checkbox", 'fr-FR': "Case à cocher", ru: "Флажок"} },
      { slug: 'radio', labels: { 'zh-CN': "Radio 单选框", 'en-US': "Radio", 'zh-TW': "Radio 單選鈕", 'ja-JP': "Radio ラジオボタン", 'ko-KR': "Radio 라디오 버튼", es: "Botón de radio", ar: "زر اختيار Radio", 'fr-FR': "Bouton radio", ru: "Радиокнопка"} },
      { slug: 'switch', labels: { 'zh-CN': "Switch 开关", 'en-US': "Switch", 'zh-TW': "Switch 開關", 'ja-JP': "Switch スイッチ", 'ko-KR': "Switch 스위치", es: "Interruptor", ar: "مفتاح Switch", 'fr-FR': "Interrupteur", ru: "Переключатель"} },
      { slug: 'search', labels: { 'zh-CN': "Search 搜索", 'en-US': "Search", 'zh-TW': "Search 搜尋", 'ja-JP': "Search 検索", 'ko-KR': "Search 검색", es: "Búsqueda", ar: "بحث Search", 'fr-FR': "Recherche", ru: "Поиск"} },
      { slug: 'signature', labels: { 'zh-CN': "Signature 签名", 'en-US': "Signature", 'zh-TW': "Signature 簽名", 'ja-JP': "Signature サイン", 'ko-KR': "Signature 서명", es: "Firma", ar: "توقيع Signature", 'fr-FR': "Signature", ru: "Подпись"} },
  ],
}

const navGroup: SidebarGroup = {
  labels: { 'zh-CN': "导航", 'en-US': "Navigation", 'zh-TW': "導航", 'ja-JP': "ナビゲーション", 'ko-KR': "내비게이션", es: "Navegación", ar: "التنقل", 'fr-FR': "Navigation", ru: "Навигация"},
  items: [
      { slug: 'tabs', labels: { 'zh-CN': "Tabs 标签页", 'en-US': "Tabs", 'zh-TW': "Tabs 分頁", 'ja-JP': "Tabs タブ", 'ko-KR': "Tabs 탭", es: "Pestañas", ar: "علامات التبويب Tabs", 'fr-FR': "Onglets", ru: "Вкладки"} },
      { slug: 'tab-pane', labels: { 'zh-CN': "TabPane 标签页面板", 'en-US': "TabPane", 'zh-TW': "TabPane 標籤頁面板", 'ja-JP': "TabPane タブペイン", 'ko-KR': "TabPane 탭 창", es: "TabPane (panel de pestaña)", ar: "TabPane (لوحة التبويب)", 'fr-FR': "TabPane (volet d'onglet)", ru: "TabPane (панель вкладки)"} },
      { slug: 'steps', labels: { 'zh-CN': "Steps 步骤条", 'en-US': "Steps", 'zh-TW': "Steps 步驟條", 'ja-JP': "Steps ステップ", 'ko-KR': "Steps 단계 표시", es: "Pasos", ar: "خطوات Steps", 'fr-FR': "Étapes", ru: "Шаги"} },
      { slug: 'step', labels: { 'zh-CN': "Step 步骤", 'en-US': "Step", 'zh-TW': "Step 步驟", 'ja-JP': "Step ステップ", 'ko-KR': "Step 단계", es: "Step (paso)", ar: "Step (خطوة)", 'fr-FR': "Step (étape)", ru: "Step (шаг)"} },
      { slug: 'pagination', labels: { 'zh-CN': "Pagination 分页", 'en-US': "Pagination", 'zh-TW': "Pagination 分頁", 'ja-JP': "Pagination ページネーション", 'ko-KR': "Pagination 페이지 매김", es: "Paginación", ar: "ترقيم الصفحات Pagination", 'fr-FR': "Pagination", ru: "Постраничная навигация"} },
      { slug: 'breadcrumb', labels: { 'zh-CN': "Breadcrumb 面包屑", 'en-US': "Breadcrumb", 'zh-TW': "Breadcrumb 麵包屑", 'ja-JP': "Breadcrumb パンくずリスト", 'ko-KR': "Breadcrumb 빵조각 내비게이션", es: "Ruta de navegación (breadcrumb)", ar: "مسار التنقل Breadcrumb", 'fr-FR': "Fil d'Ariane", ru: "Хлебные крошки"} },
      { slug: 'breadcrumb-item', labels: { 'zh-CN': "BreadcrumbItem 面包屑项", 'en-US': "BreadcrumbItem", 'zh-TW': "BreadcrumbItem 麵包屑項目", 'ja-JP': "BreadcrumbItem パンくず項目", 'ko-KR': "BreadcrumbItem 이동 경로 항목", es: "BreadcrumbItem (elemento de navegación)", ar: "BreadcrumbItem (عنصر مسار التنقل)", 'fr-FR': "BreadcrumbItem (élément d'ariane)", ru: "BreadcrumbItem (элемент хлебных крошек)"} },
      { slug: 'timeline', labels: { 'zh-CN': "Timeline 时间线", 'en-US': "Timeline", 'zh-TW': "Timeline 時間軸", 'ja-JP': "Timeline タイムライン", 'ko-KR': "Timeline 타임라인", es: "Línea de tiempo", ar: "الخط الزمني Timeline", 'fr-FR': "Chronologie", ru: "Лента времени"} },
      { slug: 'timeline-item', labels: { 'zh-CN': "TimelineItem 时间线项", 'en-US': "TimelineItem", 'zh-TW': "TimelineItem 時間線項目", 'ja-JP': "TimelineItem タイムライン項目", 'ko-KR': "TimelineItem 타임라인 항목", es: "TimelineItem (elemento de línea de tiempo)", ar: "TimelineItem (عنصر الجدول الزمني)", 'fr-FR': "TimelineItem (élément de chronologie)", ru: "TimelineItem (элемент хронологии)"} },
      { slug: 'segmented', labels: { 'zh-CN': "Segmented 分段选择器", 'en-US': "Segmented", 'zh-TW': "Segmented 分段選擇器", 'ja-JP': "Segmented セグメント選択", 'ko-KR': "Segmented 세그먼트 선택기", es: "Selector segmentado", ar: "مفتاح مقسم Segmented", 'fr-FR': "Sélecteur segmenté", ru: "Сегментированный переключатель"} },
      { slug: 'menu', labels: { 'zh-CN': "Menu 导航菜单", 'en-US': "Menu", 'zh-TW': "Menu 導覽選單", 'ja-JP': "Menu ナビゲーションメニュー", 'ko-KR': "Menu 내비게이션 메뉴", es: "Menú de navegación", ar: "قائمة التنقل Menu", 'fr-FR': "Menu de navigation", ru: "Меню навигации"} },
      { slug: 'menu-item', labels: { 'zh-CN': "MenuItem 菜单项", 'en-US': "MenuItem", 'zh-TW': "MenuItem 選單項目", 'ja-JP': "MenuItem メニュー項目", 'ko-KR': "MenuItem 메뉴 항목", es: "MenuItem (elemento de menú)", ar: "MenuItem (عنصر القائمة)", 'fr-FR': "MenuItem (élément de menu)", ru: "MenuItem (элемент меню)"} },
      { slug: 'sub-menu', labels: { 'zh-CN': "SubMenu 子菜单", 'en-US': "SubMenu", 'zh-TW': "SubMenu 子選單", 'ja-JP': "SubMenu サブメニュー", 'ko-KR': "SubMenu 하위 메뉴", es: "SubMenu (submenú)", ar: "SubMenu (القائمة الفرعية)", 'fr-FR': "SubMenu (sous-menu)", ru: "SubMenu (подменю)"} },
      { slug: 'anchor', labels: { 'zh-CN': "Anchor 锚点", 'en-US': "Anchor", 'zh-TW': "Anchor 錨點", 'ja-JP': "Anchor アンカー", 'ko-KR': "Anchor 앵커", es: "Ancla", ar: "مرساة Anchor", 'fr-FR': "Ancre", ru: "Якорь"} },
      { slug: 'backtop', labels: { 'zh-CN': "BackTop 返回顶部", 'en-US': "BackTop", 'zh-TW': "BackTop 返回頂部", 'ja-JP': "BackTop 上に戻る", 'ko-KR': "BackTop 맨 위로", es: "Volver arriba", ar: "العودة للأعلى BackTop", 'fr-FR': "Retour en haut", ru: "Наверх BackTop"} },
      { slug: 'index-bar', labels: { 'zh-CN': "IndexBar 索引栏", 'en-US': "IndexBar", 'zh-TW': "IndexBar 索引欄", 'ja-JP': "IndexBar インデックスバー", 'ko-KR': "IndexBar 인덱스 바", es: "Barra de índice", ar: "شريط الفهرس IndexBar", 'fr-FR': "Barre d’index", ru: "Индексная панель"} },
      { slug: 'navbar', labels: { 'zh-CN': "Navbar 顶部导航栏", 'en-US': "Navbar", 'zh-TW': "Navbar 頂部導覽列", 'ja-JP': "Navbar ナビゲーションバー", 'ko-KR': "Navbar 내비게이션 바", es: "Barra de navegación superior", ar: "شريط التنقل العلوي Navbar", 'fr-FR': "Barre de navigation", ru: "Верхняя панель навигации"} },
      { slug: 'tabbar', labels: { 'zh-CN': "Tabbar 底部标签栏", 'en-US': "Tabbar", 'zh-TW': "Tabbar 底部標籤欄", 'ja-JP': "Tabbar タブバー", 'ko-KR': "Tabbar 탭 바", es: "Barra de pestañas inferior", ar: "شريط علامات التبويب السفلي Tabbar", 'fr-FR': "Barre d’onglets inférieure", ru: "Нижняя панель вкладок"} },
  ],
}

const feedbackGroup: SidebarGroup = {
  labels: { 'zh-CN': "反馈", 'en-US': "Feedback", 'zh-TW': "回饋", 'ja-JP': "フィードバック", 'ko-KR': "피드백", es: "Retroalimentación", ar: "التغذية الراجعة", 'fr-FR': "Retour d'information", ru: "Обратная связь"},
  items: [
      { slug: 'alert', labels: { 'zh-CN': "Alert 警告提示", 'en-US': "Alert", 'zh-TW': "Alert 警告提示", 'ja-JP': "Alert アラート", 'ko-KR': "Alert 경고", es: "Alerta", ar: "تنبيه Alert", 'fr-FR': "Alerte", ru: "Предупреждение"} },
      { slug: 'dialog', labels: { 'zh-CN': "Dialog 对话框", 'en-US': "Dialog", 'zh-TW': "Dialog 對話框", 'ja-JP': "Dialog ダイアログ", 'ko-KR': "Dialog 대화상자", es: "Diálogo", ar: "مربع حوار Dialog", 'fr-FR': "Boîte de dialogue", ru: "Диалог"} },
      { slug: 'drawer', labels: { 'zh-CN': "Drawer 抽屉", 'en-US': "Drawer", 'zh-TW': "Drawer 抽屜", 'ja-JP': "Drawer ドロワー", 'ko-KR': "Drawer 서랍", es: "Cajón", ar: "درج Drawer", 'fr-FR': "Tiroir", ru: "Выдвижная панель"} },
      { slug: 'dropdown', labels: { 'zh-CN': "Dropdown 下拉菜单", 'en-US': "Dropdown", 'zh-TW': "Dropdown 下拉選單", 'ja-JP': "Dropdown ドロップダウン", 'ko-KR': "Dropdown 드롭다운", es: "Menú desplegable", ar: "قائمة منسدلة Dropdown", 'fr-FR': "Menu déroulant", ru: "Выпадающее меню"} },
      { slug: 'dropdown-item', labels: { 'zh-CN': "DropdownItem 下拉菜单项", 'en-US': "DropdownItem", 'zh-TW': "DropdownItem 下拉選單項目", 'ja-JP': "DropdownItem ドロップダウン項目", 'ko-KR': "DropdownItem 드롭다운 항목", es: "DropdownItem (elemento de menú desplegable)", ar: "DropdownItem (عنصر القائمة المنسدلة)", 'fr-FR': "DropdownItem (élément de menu déroulant)", ru: "DropdownItem (элемент выпадающего меню)"} },
      { slug: 'result', labels: { 'zh-CN': "Result 结果页", 'en-US': "Result", 'zh-TW': "Result 結果頁", 'ja-JP': "Result 結果", 'ko-KR': "Result 결과", es: "Resultado", ar: "صفحة النتيجة Result", 'fr-FR': "Résultat", ru: "Результат"} },
      { slug: 'popover', labels: { 'zh-CN': "Popover 弹出框", 'en-US': "Popover", 'zh-TW': "Popover 彈出框", 'ja-JP': "Popover ポップオーバー", 'ko-KR': "Popover 팝오버", es: "Popover (cuadro emergente)", ar: "Popover (مربع منبثق)", 'fr-FR': "Popover (fenêtre contextuelle)", ru: "Popover (всплывающее окно)"} },
      { slug: 'popconfirm', labels: { 'zh-CN': "Popconfirm 气泡确认", 'en-US': "Popconfirm", 'zh-TW': "Popconfirm 氣泡確認", 'ja-JP': "Popconfirm 確認バルーン", 'ko-KR': "Popconfirm 확인 풍선", es: "Popconfirm (confirmación emergente)", ar: "Popconfirm (تأكيد منبثق)", 'fr-FR': "Popconfirm (confirmation contextuelle)", ru: "Popconfirm (всплывающее подтверждение)"} },
      { slug: 'tooltip', labels: { 'zh-CN': "Tooltip 提示", 'en-US': "Tooltip", 'zh-TW': "Tooltip 提示", 'ja-JP': "Tooltip ツールチップ", 'ko-KR': "Tooltip 툴팁", es: "Tooltip (información sobre herramientas)", ar: "Tooltip (تلميح)", 'fr-FR': "Tooltip (infobulle)", ru: "Tooltip (подсказка)"} },
      { slug: 'notification', labels: { 'zh-CN': "Notification 通知", 'en-US': "Notification", 'zh-TW': "Notification 通知", 'ja-JP': "Notification 通知", 'ko-KR': "Notification 알림", es: "Notificación", ar: "إشعار Notification", 'fr-FR': "Notification", ru: "Уведомление"} },
      { slug: 'pull-refresh', labels: { 'zh-CN': "PullRefresh 下拉刷新", 'en-US': "PullRefresh", 'zh-TW': "PullRefresh 下拉重新整理", 'ja-JP': "PullRefresh プルリフレッシュ", 'ko-KR': "PullRefresh 당겨서 새로고침", es: "Actualizar al deslizar", ar: "تحديث بالسحب PullRefresh", 'fr-FR': "Actualisation par tirage", ru: "Потянуть для обновления"} },
      { slug: 'floating-panel', labels: { 'zh-CN': "FloatingPanel 悬浮面板", 'en-US': "FloatingPanel", 'zh-TW': "FloatingPanel 懸浮面板", 'ja-JP': "FloatingPanel フローティングパネル", 'ko-KR': "FloatingPanel 플로팅 패널", es: "Panel flotante", ar: "لوحة عائمة FloatingPanel", 'fr-FR': "Panneau flottant", ru: "Плавающая панель"} },
      { slug: 'action-sheet', labels: { 'zh-CN': "ActionSheet 动作面板", 'en-US': "ActionSheet", 'zh-TW': "ActionSheet 動作面板", 'ja-JP': "ActionSheet アクションシート", 'ko-KR': "ActionSheet 액션 시트", es: "Hoja de acciones", ar: "ورقة الإجراءات ActionSheet", 'fr-FR': "Feuille d'actions", ru: "ActionSheet панель действий"} },
  ],
}

export const COMPONENT_GROUPS: SidebarGroup[] = [basicGroup, configGroup, layoutGroup, displayGroup, formGroup, navGroup, feedbackGroup]
