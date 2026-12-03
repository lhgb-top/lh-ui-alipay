# الفروق عن vue3 / uniapp

يشارك lh-ui-alipay الإصدارَين vue3 (lh-ui-plus) و uniapp المصدر الرسمي نفسه للعقد
(`core/<name>/types.ts` ضمن share) ومصدر أنماط SCSS نفسه. **أسماء الـ API وأسماء
فئات BEM والرموز متطابقة تمامًا**؛ وتنشأ كل الفروق من الحد الفاصل بين وقت تشغيل
Mini Program الأصلي ووقت تشغيل Vue. عند ترحيل المكوّنات، قارن هذه الصفحة نقطة بنقطة.

## نموذج المكوّنات

| البُعد | vue3 / uniapp | alipay |
| --- | --- | --- |
| حامل العرض | مكوّنات Vue / ملفات uni SFC | مُنشئ `Component` الأصلي + AXML/ACSS/SJS |
| تسجيل المكوّنات | import عام/محلي | إعلان صريح `usingComponents` في json الصفحة (عند الحاجة بطبيعته) |
| صياغة القالب | قوالب Vue | AXML (`a:if` / `a:for`) |
| حساب class المعقّد | computed | حساب مسبق في observers ووضعه في data، أو SJS مضمّن |

## البيانات والأحداث

- **لا يوجد v-model**: مكوّنات النماذج خاضعة للتحكم صراحةً دائمًا —— يُمرَّر خصم `value`
  وتُكتَب القيمة عبر حدث `onChange`، ويحتفظ طرف الاستخدام بالحالة (انظر كود
  `Page({ data })` المرافق في أمثلة كل مكوّن).
- **تسمية الأحداث متوافقة مع vue3**: أسماء الأحداث `click` / `change` / `close` وغيرها
  (تُرسَل داخليًا عبر `triggerEvent` ويحمل `detail` معامِلات الاستدعاء)؛ وصياغة الربط في
  AXML هي `on` + أول حرف كبير (`onClick` / `onChange` / `onClose`).
- **لا يوجد provide/inject**: الإعداد العام (size / zIndex / locale / theme) يمرّ عبر
  نسخة JS الوحيدة من [ConfigProvider](/components/config-provider) (`setLhConfig` /
  `getLhConfig`)، ويُضبَط مرة واحدة عند بدء `app.ts`.

## الأنماط

- **ACSS مجموعة فرعية من CSS**: يُنقَّى مصدر أنماط share أثناء البناء —— `:root`←`page`،
  والوضع الداكن `[data-theme='dark']`←`page.dark`، وتُحذف قواعد H5 فقط (`:hover` /
  `:focus` / `::placeholder` / `@media prefers-*`)، وتُستبدل الخصائص المنطقية
  (margin-inline-start وغيرها) بما يعادلها من الخصائص الفيزيائية، وتُخطَّط `:not()` والشروط
  النجمية أو تُزال. ويُفرَض التنقية بواسطة بوابة CI `verify:acss`.
- **px مباشرة**: اتساقًا مع قرار D-1 في uniapp، لا نستخدم rpx (حوّله بنفسك إن احتجته).
- **الألوان دائمًا `var(--lh-*, fallback)`**: تُحقن رموز السمة عبر `src/theme/index.acss`
  (يستوردها تطبيقك في app.acss عبر `@import`)، ويتسلسل الوضع الداكن عبر `page.dark`
  أو فئة `.dark` الملتفة من ConfigProvider.
- **الأيقونات خط iconfont** (مضمّن base64) وليست svg —— Mini Program لا يدعم `<svg>`.

## فروق السلوك

- **توقيت سريان الإعداد العام**: يقرأ المكوّن قيمة size العامة كقيمة احتياطية عند حساب
  الفئات؛ ولا تُعيد النسخ المركّبة الحساب إلا عند تغيّر خصائصها الخاصة. نمط استدعاء
  `setLhConfig` مرة واحدة عند بدء `app.ts` غير متأثر؛ أما إذا غيّرت الإعداد العام أثناء
  التشغيل وأردت سريانه فورًا على النسخ القائمة، فحرّك تحديثًا للخاصية أو أعد بناء العقدة.
- **المكوّنات الطبقية** (مثل Dialog) تمنع اختراق التمرير عبر `catchTouchMove`؛ ولا توجد
  مشاكل متسلسلة لـ `position: fixed` في الأصول، لكن تفاعلات سطح المكتب مثل الإغلاق
  بزر ESC لا تعمل.
- **قدرات Alipay المفتوحة**: يمرر Button السمة `open-type` (getAuthorize / share وغيرها)،
  ويُعاد توجيه ردّ الاستدعاء موحَّدًا كحدث `opentypeevent` عبر `onGetAuthorize` /
  `onError` (يختلف شكل detail حسب المنصة) —— هذه السمة غير موجودة في إصدار vue3.

## فروق المنصة عن إصدار wxapp (تُرجم هذا المستودع من wxapp وتُسجَّل هنا)

إن props / الأحداث / أسماء فئات مكوّنات هذا المستودع مطابقة تمامًا لـ wxapp، والفروق
في وقت تشغيل Alipay فقط:

| البُعد | wxapp (WeChat) | alipay (Alipay) |
| --- | --- | --- |
| توجيهات القالب | `wx:if` / `wx:for` | `a:if` / `a:for` |
| ربط الأحداث | `bindtap` / `onClick` | `onTap` / `onClick` (`catchtap`→`catchTap`) |
| افتراضية الـ host | يُعلن json لعائلة layout `virtualHost: true` | لا توجد هذه الآلية في Alipay، والـ host عقدة حقيقية؛ لا يتأثر flex، وتتخذ صفوف CSS Grid عقدة الـ host كعنصر ابن (حسب القياس الفعلي في IDE) |
| معاينة الصور | `wx.previewImage({ urls, current?: url })` | `my.previewImage({ urls, current?: فهرس })`، وقد حوّلها lh-image بالفعل |
| قدرات Button المفتوحة | قدرات WeChat مثل `open-type="getUserInfo"` | `open-type="getAuthorize"` في Alipay + تدفق التفويض `onGetAuthorize` |
| واجهة API العامة | `wx.*` | `my.*` |

> من البنود أعلاه، يُعدّ تحديد موضع Grid وسلسلة بناء `mini_npm` من البنود **بانتظار
> القياس الفعلي بأدوات مطوّري Alipay** (الخطتان R1 / R3)، وتُستكمل نتائج القياس في هذه
> الصفحة وفي `AGENTS.md` §5.
