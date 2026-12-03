# شريط علامات التبويب السفلي Tabbar

تنقُّل سفلي على مستوى التطبيق: فهرس العنصر النشط (`model-value` مُتحكَّم
به)، وأيقونة + نص، وشارة (تجاوز الرقم 99+ / نقطة). الارتفاع 50px، و`fixed`
يلصق بالأسفل (z-index 1050، أعلى من navbar وأقل من floating-panel ومكدس
الطبقات المنبثقة)، مع تفعيل مساحة الأمان السفلية افتراضيًا. يمر تقييد القيمة
النشطة وتنسيق الشارة وأسماء الأصناف ووسوم الوصول عبر الدوال الصرفة في share
core. ولا يدمج التوجيه (وفقًا للسابقة المعتمدة في العائلة، يطلق الأحداث فقط،
وانظر طريقة كتابة التنقُّل في المثال أدناه).

> **اختلاف مسجَّل للمنصة**: اسم الحدث `update:modelValue` ذو النقطتين لا
> يمكن ربطه في AXML بصيغة `on` + سنام (مسجَّل مسبقًا في هذا المستودع)، وما
> زال المكوّن يطلق `triggerEvent('update:modelValue')` لضمان عقد أسماء
> الأحداث عبر الأطراف الستة، ويطلق في الوقت ذاته `select` (`detail: { index }`)
> كقناة كتابة ع مكافئة قابلة للربط في AXML — **يُوصى بأن يربط المستخدم على
> هذا الطرف `onSelect` لإعادة كتابة `model-value`**.
> وتأتي الأيقونات عبر أصناف iconfont الدلالية، مع تفضيل `activeIcon` لحالة
> التفعيل (واحتياط `icon`).

## الاستخدام الأساسي

استخدام مُتحكَّم به: يُربط `model-value` بفهرس التفعيل، وتُعاد كتابته عبر
`onSelect`:

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}" onSelect="onSelect"></lh-tabbar>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: 'الرئيسية', icon: 'home', activeIcon: 'home-fill' },
      { text: 'الطلبات', icon: 'order', badge: 5 },
      { text: 'الرسائل', icon: 'message', dot: true },
      { text: 'حسابي', icon: 'user' },
    ],
  },
  onSelect(e) {
    this.setData({ active: e.detail.index })
  },
})
```

## الشارة والنقطة

- عندما يكون `badge` رقمًا: القيم الأكبر من `99` تُعرض كـ `99+`، والقيم من
  `1` إلى `99` تُعرض رقميًا، ولا يُعرض شيء للقيم `0` / السالبة؛
- عند تمرير `badge` و`dot` معًا يُقدَّم `badge`؛ و`badge: true` يكافئ النقطة.

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [
  { text: 'الطلبات', icon: 'order', badge: 120 },   // يعرض 99+
  { text: 'الرسائل', icon: 'message', dot: true },  // نقطة
  { text: 'النشاطات', icon: 'star', badge: true },  // نقطة (الأولوية لـ badge)
]
```

## عنصر معطّل

`disabled` يُرمَّز باللون الرمادي ولا يطلق النقر حدثًا:

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [{ text: 'الرئيسية', icon: 'home' }, { text: 'الأنشطة', icon: 'gift', disabled: true }]
```

## غير ثابت ومساحة الأمان

القيم الافتراضية لـ `fixed` / `placeholder` / `safe-area-inset-bottom` هي
`true` جميعها؛ وعند التضمين داخل تدفق الصفحة تُغلق الثلاثة:

```xml
<lh-tabbar
  items="{{items}}"
  model-value="{{active}}"
  fixed="{{false}}"
  placeholder="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-tabbar>
```

## ربط التوجيه (للمرجع)

لا يدمج tabbar التوجيه داخليًا؛ والاستخدام الشائع: الانتقال إلى الصفحة
المستهدفة بالفهرس داخل `onSelect`، وإعادة كتابة `model-value` في `onShow`
للصفحة للحفاظ على حالة التفعيل متزامنة.

## إمكانية الوصول

العقدة الجذرية `aria-role="tablist"`؛ وعلى مستوى العنصر `aria-role="tab"` +
`aria-selected`، والاسم القابل للوصول هو «{text}، العنصر {n}» (ويُضاف «الحالي»
للعنصر النشط، والمصدر الأصلي share `getTabbarItemAria`).

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | فهرس العنصر النشط (مُتحكَّم به؛ يُقيَّد عند تجاوز النطاق ويُصفَّر عند عدم التمرير) | `number` | `undefined` |
| items | قائمة عناصر التبويب | `LhTabbarItem[]` | `[]` |
| fixed | تثبيت في الأسفل | `boolean` | `true` |
| placeholder | شغل مكان عند تفعيل fixed لمنع الانهيار | `boolean` | `true` |
| safe-area-inset-bottom | مساحة الأمان السفلية | `boolean` | `true` |

### LhTabbarItem

| الحقل | الوصف | النوع |
| --- | --- | --- |
| text | نص التبويب | `string` |
| icon | اسم الأيقونة | `string` |
| activeIcon | اسم أيقونة حالة التفعيل (احتياط icon عند عدم التمرير) | `string` |
| dot | تنبيه بالنقطة (يستبعد badge) | `boolean` |
| badge | شارة رقمية (الأكبر من 99 يُعرض 99+؛ `true` يكافئ النقطة) | `number \| true` |
| disabled | تعطيل هذا العنصر | `boolean` |

## الأحداث

| اسم الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:modelValue | إعادة كتابة مُتحكَّم بها (غير قابلة للربط في AXML، اختلاف مسجَّل) | `{ index: number }` |
| select | تبديل العنصر (قناة الكتابة الموصى بربطها) | `{ index: number }` |
