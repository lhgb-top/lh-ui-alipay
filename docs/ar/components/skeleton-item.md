# SkeletonItem (عنصر الهيكل)

كتلة هيكلية نائبة لعرض واحد (متغيرات text / rect / circle)، تُستخدم بشكل
مستقل لتجميع مشاهد الهيكل حسب الحاجة؛ أما الهياكل المتكاملة (صفوف + صورة
رمزية) فاستخدم lh-skeleton.

> تكيف هذا الطرف: تُعاد استخدام الأنماط من share styles/skeleton (تُولَّد
> acss بواسطة build-styles تحت اسم skeleton المستعار، وهي من نفس مصدر
> lh-skeleton).

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 180px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--rect" style="width: 96px; height: 60px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--circle" style="width: 48px; height: 48px;"></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-skeleton-item variant="rect" style="width: 96px; height: 60px;"></lh-skeleton-item>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| variant | شكل الكتلة النائبة (text / rect / circle) | string | `text` |
| animated | تفعيل الحركة (shimmer) | boolean | `true` |
