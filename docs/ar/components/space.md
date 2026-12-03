# تباعد Space

إبقاء مسافة متناسقة بين المكوّنات، مع تعيين المستويات المسبقة لرموز spacing،
ودعم قيم البكسل أيضًا.

<div class="sim-frame">
  <div class="lh-space lh-space--horizontal lh-space--medium" style="margin-bottom: 16px;">
    <button class="lh-button lh-button--default lh-button--small">أ</button>
    <button class="lh-button lh-button--default lh-button--small">ب</button>
    <button class="lh-button lh-button--default lh-button--small">ج</button>
  </div>
  <div class="lh-space lh-space--vertical lh-space--large">
    <button class="lh-button lh-button--primary lh-button--small">رأسي large</button>
    <button class="lh-button lh-button--default lh-button--small">رأسي large</button>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-space size="small">
  <lh-button size="small">الزر الأول</lh-button>
  <lh-button size="small">الزر الثاني</lh-button>
</lh-space>
```

## الاتجاه الرأسي والمسافة المخصصة

```xml
<lh-space direction="vertical" size="large">
  <lh-button>العنصر الأول</lh-button>
  <lh-button>العنصر الثاني</lh-button>
</lh-space>

<!-- رقم بالبكسل / مصفوفة [أفقي، رأسي] (قيمة حرفية في AXML تُمرَّر مباشرةً، بلا حاجة إلى data) -->
<lh-space size="{{12}}">…</lh-space>
<lh-space size="{{[8, 16]}}">…</lh-space>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| direction | اتجاه الترتيب (horizontal / vertical) | string | `horizontal` |
| size | المسافة: `small` / `medium` / `large` / رقم بالبكسل / [أفقي، رأسي] | string / number / number[] | `medium` |
| wrap | التفاف الأسطر (الاتجاه الأفقي فقط) | boolean | `true` |
| alignment | المحاذاة (start / center / end / baseline) | string | `start` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | العناصر الفرعية لحاوية المسافة |
