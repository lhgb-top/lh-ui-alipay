# معاينة الصورة ImagePreview

معاينة الصورة: **تُخفَّض إلى غلاف رفيع من API الأصلية** — لا يرسم هذا الطرف
القناع / طبقة الصورة / منطقة الإيماءات بنفسه، بل تُكتسب التحجيم والتمرير
مجاناً من القدرة الأصلية `my.previewImage`؛ ويحمل جسم المكوّن فقط الفتحة
default (موضع تغليف المُطلق) + الأسلوبين `open` / `close`، وتتساوى واجهة
API مع عقد الأطراف الستة.

> **اختلاف المنصة (مُسجَّل)**: ترسم أطراف web الثلاثة المعاينة بنفسها
> (portal + إيماءات)، بينما تُخفَّض أطراف Mini Program الثلاثة إلى غلاف
> `previewImage` الأصلي (المصدر الحقيقي نفسه لحساب الفهرس في share core).
> معامل `current` في `my.previewImage` الخاص بـ Alipay هو **فهرس ضمن urls
> (number)** وليس سلسلة URL كما في WeChat (ويُمرَّر مباشرةً بعد تطبيع فهرس
> `open(index)` في هذا الطرف عبر `resolveImagePreviewIndex` من share).
> استدعاءا `success` / `fail`: success → إعادة كتابة `model-value` وإطلاق
> حدث `change`؛ fail → تنبيه صامت كاحتياط (يُرجَّح تأكيد توقيت إطلاق
> الاستدعاء عملياً في أدوات مطوّري Alipay، R3). `close()` هو اختلاف طرفي:
> لا توجد واجهة برمجية لإغلاق المعاينة الأصلية في Alipay، فيكتفي `close()`
> بضبط `model-value = -1` وإطلاق حدث `close`. `show-index` / `show-close` /
> `close-on-press-overlay` / `swipe-duration` / `min-zoom` / `max-zoom` هي
> **خصائص احتلالية**: تُصرَّح لمواءمة واجهة API عبر الأطراف الستة، ولا
> تستهلكها المعاينة الأصلية، ومُسجَّلة على أنها غير فعّالة.

## الاستخدام الأساسي

يغلِّف المكوّن المُطلق (الفتحة default)، وتُستدعى المعاينة الأصلية عبر
الأساليب:

```xml
<lh-image-preview
  id="preview"
  images="{{images}}"
  model-value="{{current}}"
  onChange="onChange"
  onClose="onCloseEvent"
>
  <lh-button size="small" onTap="onOpenFirst">معاينة الصورة</lh-button>
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg', 'c.jpg'], current: -1 },
  onOpenFirst() {
    this.selectComponent('#preview').open(0)
  },
  onChange(e) {
    this.setData({ current: e.detail.index })
  },
  onCloseEvent() {
    this.setData({ current: -1 })
  },
})
```

## تحديد الفهرس الابتدائي

يُطبَّع فهرس `open(index)` عبر `resolveImagePreviewIndex` في share: عندما
يكون `loop=true` (الافتراضي) تُلتف الفهارس الخارجة وفق باقي قسمة العدد
الكلي (شاملة السالبة)، وعندما يكون `loop=false` تُحصر بين الصورة الأولى /
الأخيرة:

```ts
this.selectComponent('#preview').open(2) // الفتح من الصورة الثالثة
this.selectComponent('#preview').open(4) // 3 صور: loop يلتف إلى الفهرس 1، وبدونه يُحصر عند الأخيرة
```

## الإغلاق

```ts
this.selectComponent('#preview').close()
```

اختلاف طرفي: لا توجد API أصلية للإغلاق في Alipay، فاكتفى `close()` بإعادة
كتابة الحالة المتحكم بها (`model-value = -1`) وإطلاق حدث `close`، وراجع
التسجيل في تعليقات رأس المكوّن.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| images | قائمة عناوين الصور | `string[]` | `[]` |
| model-value | الفهرس الحالي (متحكم به؛ -1 = مغلق) | `number` | `-1` |
| loop | تقليب الصفحات بشكل حلقي | `boolean` | `true` |
| show-index | عرض مؤشر الفهرس (احتلالية، لا تستهلكها المعاينة الأصلية) | `boolean` | `true` |
| swipe-duration | مدة حركة الانتقال بالتمرير ms (احتلالية، لا تستهلكها المعاينة الأصلية) | `number` | `300` |
| close-on-press-overlay | النقر على القناع يُغلق (احتلالية، لا تستهلكها المعاينة الأصلية) | `boolean` | `true` |
| show-close | عرض زر الإغلاق (احتلالية، لا تستهلكها المعاينة الأصلية) | `boolean` | `true` |
| min-zoom | الحد الأدنى للتحجيم بإصبعين (احتلالية، تدير المعاينة الأصلية التحجيم بنفسها) | `number` | `1` |
| max-zoom | الحد الأقصى للتحجيم بإصبعين (احتلالية، تدير المعاينة الأصلية التحجيم بنفسها) | `number` | `3` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| change | يُطلق عند نجاح استدعاء المعاينة الأصلية (مسار نجاح open) | `{ index: number }` |
| close | يُطلق عند استدعاء `close()` | `{}` |

## أساليب

تُستدعى بعد الحصول على مثيل المكوّن عبر `selectComponent`:

| الطريقة | الوصف | المعامل |
| --- | --- | --- |
| open | استدعاء المعاينة الأصلية بعد تطبيع الفهرس (افتراضي 0؛ loop يلتف / بدونه يُحصر) لـ `my.previewImage`، وعند النجاح تُعاد كتابة `model-value` ويُطلق `change` | `index?: number` |
| close | الإغلاق (اختلاف طرفي: لا توجد API أصلية للإغلاق، يُضبط `model-value = -1` ويُطلق `close`) | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | موضع تغليف المُطلق (يربط المستخدم منطق النقر، ولا يعترضه المكوّن) |
