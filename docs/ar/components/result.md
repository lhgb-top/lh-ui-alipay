# صفحة النتيجة Result

صفحة نتيجة بها أيقونة الحالة + العنوان + العنوان الفرعي + منطقة العمليات الإضافية
(توفّرها Ant Design Mini / Vant / TDesign أيضاً).

> تكيف المنصة: تُحمل أيقونة النتيجة عبر glyph من iconfont (قوالب MP لا تدعم
> svg)، وينتج اسم الأيقونة الافتراضي للحالة من `getResultIconName` في share؛
> ويمثّل title / sub-title خصائص نصية تصريحية، وتحمل الفتحة الافتراضية منطقة
> العمليات الإضافية.

<div class="sim-frame">
  <div class="lh-result lh-result--success">
    <div class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 48px;"></div>
    <div class="lh-result__title">اكتملت العملية</div>
    <div class="lh-result__subtitle">تم الحفظ في المسودات</div>
    <div class="lh-result__extra">منطقة عمليات إضافية</div>
  </div>
  <div class="lh-result lh-result--error">
    <div class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 48px;"></div>
    <div class="lh-result__title">فشلت العملية</div>
    <div class="lh-result__subtitle">خطأ في الشبكة، يُرجى المحاولة لاحقاً</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-result status="success" title="اكتملت العملية" sub-title="تم الحفظ">
  <view>تحمل الفتحة الافتراضية منطقة العمليات الإضافية</view>
</lh-result>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| status | حالة النتيجة (info / success / warning / error) | string | `info` |
| icon | اسم أيقونة مخصّصة (glyph من iconfont؛ سلسلة فارغة = الأيقونة الافتراضية للحالة) | string | — |
| icon-size | حجم خط الأيقونة (px) | number | `64` |
| title | العنوان | string | `''` |
| sub-title | العنوان الفرعي | string | `''` |
