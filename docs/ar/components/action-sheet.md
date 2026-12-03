# ورقة الإجراءات ActionSheet

قائمة إجراءات سفلية على هيئة بطاقة بزوايا دائرية: قائمة `items` (تجميع العناصر
المتجاورة من نفس group، تعطيل، لون مخصص / لون خطر)، عنوان علوي، وزر إلغاء سفلي.
يتم التحكم في الإظهار والإخفاء عبر `model-value` (بنفس نهج dialog)، والقناع طبقة
inline ثابتة (أنماط share ترسم جسم اللوحة فقط، أما القناع فمن نظام overlay الخاص
بكل منصة)، ويتكفّل مُعدِّل `--visible` بحركتي الدخول والخروج (تحويل translateY).
التجميع والتعطيل وحكم إغلاق القناع وأسماء الأصناف كلها تمرّ عبر دوال صرفة في
share core.

> **فوارق المنصة (مُسجَّلة)**: حدث `update:modelValue` الحامل لنقطتين لا يمكن ربطه
> في AXML بصيغة `on` + حالة الجمل (فرق مُسجَّل في هذا المستودع)، غير أن المكوّن
> لا يزال يستدعي `triggerEvent('update:modelValue')` للحفاظ على عقد أسماء الأحداث
> عبر المنصات الست. **يُنصح مستخدمو هذه المنصة بربط `onSelect` / `onCancel` ثم
> إعادة كتابة `model-value` بشكل مُتحكَم به** (انظر المثال أدناه)؛ ولا يتم إغلاق
> القناع إلا عبر `update:modelValue`، ويمكن عند الحاجة تعطيل
> `close-on-click-mask` والإغلاق بشكل مُتحكَم به عبر زر الإلغاء.
> `cancel-text` ثلاثي الحالات: عدم التمرير = يُعرض زر الإلغاء (نصّه من الاحتياطي
> في locales)، السلسلة الفارغة = يُخفى.

## الاستخدام الأساسي

```xml
<lh-action-sheet
  items="{{items}}"
  model-value="{{visible}}"
  onSelect="onSelect"
  onCancel="onCancel"
></lh-action-sheet>
<lh-button type="primary" onTap="onOpen">فتح اللوحة</lh-button>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: 'التقاط صورة', group: 'capture' },
      { name: 'الاختيار من الألبوم', group: 'capture' },
      { name: 'حذف', color: 'danger' },
    ],
  },
  onOpen() {
    this.setData({ visible: true })
  },
  onSelect(e) {
    this.setData({ visible: false })
    my.showToast({ content: `تم اختيار ${e.detail.name}` })
  },
  onCancel() {
    this.setData({ visible: false })
  },
})
```

## العنوان والوصف الثانوي

```ts
items: [
  { name: 'حفظ محليًا', subname: 'تنزيل الصورة الأصلية إلى الألبوم' },
]
```

```xml
<lh-action-sheet title="اختر عملية" items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
```

## التجميع

يُجمَّع العناصر المتجاورة ذات `group` نفسه في مجموعة واحدة (يفصل النمط بين
المجموعات)؛ والعناصر المتجاورة بلا `group` تُدمج في مجموعة افتراضية واحدة.

## التعطيل واللون المخصص

`disabled` يُرمّد العنصر ويجعله غير قابل للنقر؛ `color: 'danger'` يستخدم اللون
الخطر، وأي قيمة لون غير فارغة أخرى تُطبَّق كلون inline:

```ts
items: [
  { name: 'مسح السجلات', color: 'danger' },
  { name: 'تصدير كصورة', color: '#2B4C7C' },
  { name: 'متاح قريبًا', disabled: true },
]
```

## زر الإلغاء

عند عدم تمرير `cancel-text` يُعرض زر الإلغاء (نصّه من locales، ويمكن تغيير حزمة
اللغة)؛ وتمرير سلسلة فارغة يخفيه:

```xml
<lh-action-sheet items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
<lh-action-sheet items="{{items}}" model-value="{{visible}}" cancel-text=""></lh-action-sheet>
```

## القناع والمنطقة الآمنة

`close-on-click-mask` افتراضيًا `true` (النقر على القناع يُغلق عبر
`update:modelValue`)؛ و`safe-area-inset-bottom` افتراضيًا `true`. ويتم اعتراض
تسرّب التمرير عبر `catchTouchMove`.

## إمكانية الوصول

العقدة الجذر `aria-role="dialog"` + `aria-label` (العنوان أولاً، وإلا فالمعرّف
الاحتياطي من share).

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | الإظهار والإخفاء (مُتحكَم به) | `boolean` | `false` |
| items | قائمة عناصر الإجراء | `LhActionSheetItem[]` | `[]` |
| title | العنوان العلوي | `string` | `''` |
| cancel-text | نص زر الإلغاء (السلسلة الفارغة تُخفيه) | `string` | `undefined` |
| close-on-click-mask | الإغلاق عند النقر على القناع | `boolean` | `true` |
| safe-area-inset-bottom | مساحة المنطقة الآمنة السفلية | `boolean` | `true` |

### LhActionSheetItem

| الحقل | الوصف | النوع |
| --- | --- | --- |
| name | الاسم المعروض | `string` |
| subname | الوصف الثانوي (سطر رمادي ثانٍ) | `string` |
| disabled | تعطيل هذا العنصر (مُرمَّد غير قابل للنقر) | `boolean` |
| color | لون النص (`'danger'` يستخدم اللون الخطر؛ القيم الأخرى ألوان inline) | `string` |
| group | مفتاح التجميع (العناصر المتجاورة بنفس المفتاح تُجمَّع) | `string` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:modelValue | إعادة الكتابة المُتحكَم بها (لا يمكن ربطه في AXML، فرق مُسجَّل) | `{ visible: boolean }` |
| select | النقر على عنصر متاح (يُوصى بربطه: إعادة كتابة الإخفاء + معالجة العمل) | `{ index: number, name: string }` |
| cancel | النقر على زر الإلغاء | لا يوجد |
