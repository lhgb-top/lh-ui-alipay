# Avatar (صورة رمزية)

صورة رمزية بثلاث هيئات: صورة أو أيقونة أو نص، مع تراجع تلقائي درجة درجة عند فشل
التحميل.

> الفروق داخل المنصة: تُحمَّل الصور عبر `<image mode>`، وليس لـ `fit` قيمة
> `scale-down` ما يعادلها تمامًا، فيُعتمَد aspectFit الأقرب دلاليًا (انحراف
> مُسجَّل).

<div class="sim-frame">
  <div style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__text">水</span></div>
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__icon lh-iconfont lh-iconfont--user"></span></div>
    <div class="lh-avatar lh-avatar--large lh-avatar--square"><span class="lh-avatar__text">墨</span></div>
    <div class="lh-avatar lh-avatar--small lh-avatar--circle"><span class="lh-avatar__text">A</span></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-space size="medium">
  <lh-avatar src="https://…/avatar.png" alt="水墨"></lh-avatar>
  <lh-avatar icon="user"></lh-avatar>
  <lh-avatar text="水墨"></lh-avatar>
</lh-space>
```

## الحجم والشكل

```xml
<lh-avatar text="صغير" size="small"></lh-avatar>
<lh-avatar text="كبير" size="large"></lh-avatar>
<lh-avatar text="مربع" shape="square"></lh-avatar>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| src | عنوان الصورة؛ عند الفراغ يُرجَع بالترتيب إلى الأيقونة ثم النص | string | — |
| alt | النص البديل عند فشل تحميل الصورة، ويُستخدم في الوقت نفسه اسمًا لإمكانية الوصول | string | — |
| icon | اسم الأيقونة (تُعرض عند فراغ src أو فشل تحميله) | string | — |
| text | محتوى الصورة الرمزية النصية (يُعرض أول حرف) | string | — |
| shape | الشكل (circle / square) | string | `circle` |
| size | الحجم (mini / small / medium / large / x-large؛ السلسلة الفارغة تلجأ إلى التكوين العام) | string | التكوين العام أو `medium` |
| fit | نمط اقتصاص الصورة (contain / cover / fill / none / scale-down) | string | `cover` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onError | فشل تحميل الصورة ( يكون المكوّن قد رجع بالفعل إلى الأيقونة / النص) | — |
