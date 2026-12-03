# رابط Link

رابط نصي بلون دلالي وشكل تسطير (يوفره كلٌّ من Ant Design Mini / TDesign).

> تكيف هذا الطرف: لا توجد دلالة تنقُّل لوسم a، ويُحوَّل النقر موحَّدًا إلى
> حدث click يُسلَّم إلى طبقة الأعمال؛ وشكل التسطير عند hover لا يسري على
> هذا الطرف (لا توجد دلالة تعليق)، وتُطبَّق أشكال always / none عبر style
> مضمَّن من طبقة logic على عقدة text.

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-link">رابط افتراضي</div>
    <div class="lh-link lh-link--primary">رابط رئيسي</div>
    <div class="lh-link lh-link--success">رابط نجاح</div>
    <div class="lh-link lh-link--warning">رابط تحذير</div>
    <div class="lh-link lh-link--danger">رابط خطر</div>
    <div class="lh-link lh-link--info">رابط معلومات</div>
  </div>
  <div class="demo-row">
    <div class="lh-link lh-link--primary lh-link--underline-always">تسطير دائم</div>
    <div class="lh-link lh-link--primary lh-link--underline-none">بلا تسطير</div>
    <div class="lh-link lh-link--primary lh-link--disabled">رابط معطَّل</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-link type="primary" underline="always" onClick="onLinkClick">عرض التفاصيل</lh-link>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| type | النوع الدلالي (default / primary / success / warning / danger / info) | string | `default` |
| underline | شكل التسطير (always / hover / none؛ يُعرض hover على هذا الطرف ك none) | string | `hover` |
| disabled | تعطيل | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onClick | النقر (لا يُطلَق عند التعطيل) | `{}` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | نص الرابط |
| prefix / suffix | منطقتا أيقونتي البادئة واللاحقة |
