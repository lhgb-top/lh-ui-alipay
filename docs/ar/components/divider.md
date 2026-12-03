# فاصل Divider

فاصل لتقسيم المحتوى، يدعم الاتجاهين الأفقي / العمودي وصيغة تحمل نصاً.

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">الفصل الأول</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">الفصل الثاني</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## مع نص

> اختلاف بين الأطراف: يستخدم طرفا vue3 / uniapp الفتحة الافتراضية لحمل النص؛ Mini Program لا
> يستطيع اكتشاف ما إذا كانت الفتحة تحوي محتوى، فالصيغة المكافئة على هذا الطرف هي prop `text`،
> ويُعرض محتوى الفتحة ملحقاً بعد النص.

```xml
<lh-divider text="الفصل الأول"></lh-divider>
<lh-divider text="البداية" label-position="left"></lh-divider>
<lh-divider text="خط منقط" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| direction | الاتجاه (horizontal / vertical) | string | `horizontal` |
| dashed | خط متقطع | boolean | `false` |
| text | النص (الصيغة المكافئة على هذا الطرف، راجع شرح الاختلاف أعلاه) | string | — |
| label-position | محاذاة النص (left / center / right) | string | `center` |
| border-style | نمط الحد (dashed / dotted)، له الأولوية على dashed | string | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى يُلحق بعد نص text (راجع شرح اختلاف الأطراف أعلاه) |
