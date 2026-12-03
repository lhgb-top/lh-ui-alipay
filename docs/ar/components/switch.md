# مفتاح Switch

شكل مرسوم يدويًا (يصعب توحيد نمط `<switch>` المدمج عبر الأطراف، لذا يُرسَم
يدويًا ليتسق بصريًا مع كل طرف).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-switch checked="{{checked}}" onChange="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## مع نص / حالة

```xml
<lh-switch active-text="تشغيل" inactive-text="إيقاف"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| checked | حالة التحديد (مُتحكَّم بها) | boolean | `false` |
| disabled | معطّل | boolean | `false` |
| loading | أثناء التحميل (يمنع النقر ويعرض أيقونة دوّارة) | boolean | `false` |
| size | الحجم (mini / small / medium / large / x-large) | string | التكوين العام أو `medium` |
| active-text | نص حالة التشغيل | string | — |
| inactive-text | نص حالة الإيقاف | string | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onChange | التبديل | `{ checked }` |
