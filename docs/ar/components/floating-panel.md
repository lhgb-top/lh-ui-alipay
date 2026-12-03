# لوحة عائمة FloatingPanel

لوحة عائمة: لوحة مثبتة (fixed) تلتقط عند الحافة السفلية، يتبع سحبها باللمس
رأس اللوحة (أو منطقة المحتوى عند تفعيلها) حركة الإصبع، وتلتقط عند أقرب نقطة
ارتكاز عند فك اليد. المصدر الحقيقي لهندسة نقاط الارتكاز (تحويل النسب
المئوية / الفرز تصاعدياً مع إزالة التكرار / حصر الارتفاع via clamp / الالتقاط
عند أقرب نقطة) موجود في share core/floating-panel، بينما صيغة fixed لطبقة
العرض وفئات BEM تأتي من share styles/floating-panel.

> **اختلاف المنصة (مُسجَّل)**: يحمل `update:modelValue` نقطتين + أسلوب
> camelCase، ولا يستطيع AXML ربطه على الصيغة `on` + camelCase (تسجيل موجود
> في هذا المستودع، راجع تعليقات رأس lh-autocomplete / lh-color-picker)؛
> وطبقة المكوّن لا تزال تنفذ `triggerEvent('update:modelValue')` لضمان عقد
> أسماء الأحداث عبر الأطراف الستة، وتطلق في الوقت نفسه `change`
> (`detail: { index }`) كقناة كتابة عكسية مكافئة قابلة للربط في AXML —
> **يُوصى مستخدمي هذا الطرف بربط `onChange`**. يُؤخذ ارتفاع إطار العرض من
> `my.getSystemInfoSync().windowHeight` (مع التراجع إلى 667 خارج بيئة
> Mini Program، ويؤثر فقط على أساس تحويل نقاط الارتكاز النسبية). عند تمرير
> مصفوفة فارغة في `anchors` (الافتراضي) يُتراجع إلى نقاط الارتكاز الافتراضية
> في share `[60, '40%']`.

## الاستخدام الأساسي

استخدام متحكم به: يربط `model-value` فهرس الدرجة الحالية، وتُعاد كتابته عبر
`onChange`:

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
>
  <view>محتوى اللوحة (الفتحة default)</view>
</lh-floating-panel>
```

```ts
Page({
  data: {
    anchors: [], // مصفوفة فارغة = غير مضبوطة → التراجع إلى نقاط الارتكاز الافتراضية [60, '40%']
    index: 0,
  },
  onChange(e) {
    this.setData({ index: e.detail.index })
  },
})
```

## نقاط ارتكاز مخصصة

نقاط الارتكاز أرقام px أو سلاسل `'نسبة مئوية'` (تُحوَّل وفق ارتفاع إطار
العرض)، ويُجزَّم تصاعدياً مع إزالة التكرار داخلياً:

```xml
<lh-floating-panel anchors="{{[100, 300, 500]}}" model-value="{{index}}"></lh-floating-panel>
<lh-floating-panel anchors="{{['25%', '50%']}}" model-value="{{index}}"></lh-floating-panel>
```

## السحب وأحداث الارتفاع

- `heightChange` (`detail: { height }`): تغيّر الارتفاع أثناء السحب والتقاط فك اليد؛
- `change` (`detail: { index }`): تغيّر الدرجة بعد التقاط فك اليد؛
- `update:modelValue`: كتابة عكسية متحكم بها تُطلق في الوقت نفسه مع `change`
  (غير قابلة للربط في AXML، راجع تسجيل اختلاف المنصة أعلاه).

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
  onHeightChange="onHeightChange"
></lh-floating-panel>
```

## فتحة الرأس

تع-render الفتحة `header` افتراضياً شريط المقبض (`__handle`)، ويمكن تخصيصها:

```xml
<lh-floating-panel anchors="{{anchors}}" model-value="{{index}}">
  <view slot="header" class="my-header">اسحبني</view>
  <view>محتوى اللوحة</view>
</lh-floating-panel>
```

## سحب منطقة المحتوى والمنطقة الآمنة

عند `content-draggable=false` يكون السحب مقصوراً على الرأس (تحتفظ منطقة
المحتوى بالتمرير الأصلي)؛ وعند `safe-area-inset-bottom=false` يُلغى هامش
المنطقة الآمنة السفلية:

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  content-draggable="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-floating-panel>
```

## التعطيل

```xml
<lh-floating-panel anchors="{{anchors}}" disabled="{{true}}"></lh-floating-panel>
```

## إمكانية الوصول

العقدة الجذرية `aria-role="region"` + `aria-label`؛ ويأتي الاسم القابل
للوصول من دلالة الاحتياط في share `getFloatingPanelAria` («لوحة عائمة
الدرجة i / N»).

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| anchors | مصفوفة ارتفاعات الالتقاط (أرقام px أو `'نسبة مئوية'`؛ المصفوفة الفارغة تتراجع إلى `[60, '40%']`) | `(number \| string)[]` | `[]` |
| model-value | فهرس درجة الالتقاط الحالية (متحكم به) | `number` | `0` |
| content-draggable | إمكانية سحب منطقة المحتوى (عند false يكون السحب في الرأس فقط) | `boolean` | `true` |
| safe-area-inset-bottom | هامش المنطقة الآمنة السفلية | `boolean` | `true` |
| disabled | تعطيل السحب | `boolean` | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:modelValue | كتابة عكسية متحكم بها (غير قابلة للربط في AXML، اختلاف مُسجَّل؛ تُطلق في الوقت نفسه مع change) | `{ index: number }` |
| change | تغيّر الدرجة بعد الالتقاط (يُوصى بربطه) | `{ index: number }` |
| heightChange | تغيّر ارتفاع اللوحة (السحب + الالتقاط) | `{ height: number }` |

## Slots

| المنفذ | الوصف | المحتوى الافتراضي |
| --- | --- | --- |
| default | محتوى اللوحة | لا شيء |
| header | منطقة سحب الرأس | شريط المقبض `__handle` |
