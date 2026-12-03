# أيقونة Icon

لا يدعم Mini Program علامة `<svg>`، لذا تعتمد الأيقونات على **خط iconfont**
(مضمَّن base64، مكتفٍ ذاتياً دون الاعتماد على ملفات خطوط).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> قبل الاستخدام يجب استيراد `@lh-ui/alipay/dist/icon/iconfont.acss` في
> `app.acss` (راجع توثيق التثبيت).

## الحجم

عندما يكون `size` رقماً يُعرض بوحدة px (`fontSize`):

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## اللون

يمر اللون عبر `style` مضمَّن (لا توجد في ACSS دلالة وراثة currentColor،
فلا يمكن نقل اللون عبر class):

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| name | اسم الأيقونة (قائمة `LH_ICON_SVGS_CONST` في share) | string | — |
| size | الحجم (رقم بوحدة px) | number / string | وراثة حجم الخط |
| color | اللون (قيمة CSS color) | string | وراثة اللون |

## ملاحظات

مصدر الأيقونات موجود في `@lh-ui/share` ضمن `src/core/icon/svgs.ts`،
ويُترجم في هذا المستودع عبر `build:iconfont` إلى ttf مضمَّن base64؛
لإضافة أيقونات جديدة عدِّل share ثم أعد تشغيل البناء.
