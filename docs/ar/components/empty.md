# فارغ Empty

حالة فارغة للاحتلال: رسم تخطيطي للأيقونة + الوصف + منطقة الإجراءات.

> اختلاف بين الأطراف: الرسم التخطيطي الافتراضي بنمط الحبر هو صيغة svg،
> و Mini Program لا يدعم `<svg>` — لذا يُخفَّض إلى رسم تخطيطي أيقوني
> iconfont؛ والرسم التخطيطي المخصص يمر عبر prop `image`. رسم الفتحة
> الافتراضية في طرفي vue3 / uniapp غير مدعوم لأن Mini Program لا يستطيع
> اكتشاف محتوى الفتحة.

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">لا يوجد شيء هنا</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-empty description="لا يوجد شيء هنا"></lh-empty>
```

## صورة مخصصة ومنطقة الإجراءات

```xml
<lh-empty image="https://…/empty.png" description="لم يتم العثور على نتائج ذات صلة">
  <lh-button slot="actions" size="small" type="primary">العودة إلى الصفحة الرئيسية</lh-button>
</lh-empty>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| description | نص وصف الحالة الفارغة | string | — |
| image | عنوان URL للصورة المخصصة (بديل للرسم التخطيطي الافتراضي) | string | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| actions | منطقة الإجراءات السفلية (مجموعة الأزرار) |
