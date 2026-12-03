# هيكل Skeleton

احتلال مكان المحتوى: عندما يكون `loading` بقيمة true يُعرض شكل صورة رمزية
نائب + صفوف نصية (حركة shimmer)، وإلا يُعرض المحتوى الحقيقي للفتحة الافتراضية.

> تكيف هذا الطرف: عناصر الهيكل ليست مكوّنات فرعية مستقلة، بل تُعرض الصفوف
> مباشرةً داخل قالب الحاوية عبر أصناف تعديل + عروض مضمَّنة (لتقليل مستويات
> تداخل المكوّنات المخصصة)؛ الفتحة المسماة `#item` (لتخصيص الصفوف حسب الرقم)
> غير مدعومة على هذا الطرف، إذ تُعرض سلسلة صفوف نصية ثابتة ويُقصَّر الصف
> الأخير تلقائيًا إلى 60%.

<div class="sim-frame">
  <div class="lh-skeleton" style="display: flex; gap: 12px; padding: 12px;">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton-item--animated lh-skeleton__avatar" style="width: 40px; height: 40px; flex-shrink: 0;"></div>
    <div class="lh-skeleton__content" style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-skeleton></lh-skeleton>
```

## الصورة الرمزية وعدد الصفوف

```xml
<lh-skeleton avatar rows="{{4}}"></lh-skeleton>
```

يعرض `avatar` شكلًا نائبًا دائريًا (عنصر CSS صرف)، ويتحكم `rows` في عدد
الصفوف النصية، مع قصر الصف الأخير تلقائيًا.

## الهيكل ⇄ المحتوى الحقيقي

```xml
<lh-button size="small" onClick="onToggle">تبديل loading</lh-button>

<lh-skeleton loading="{{loading}}" rows="{{2}}" avatar>
  <view>محتوى حقيقي، يُعرض عندما يكون loading بقيمة false.</view>
</lh-skeleton>
```

```ts
Page({
  data: { loading: true },
  onToggle() {
    this.setData({ loading: !this.data.loading })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| loading | عرض الهيكل (عندما يكون false يُعرض محتوى الفتحة الافتراضية) | boolean | `true` |
| rows | عدد الصفوف النصية (يُقصَّر الصف الأخير تلقائيًا) | number | `3` |
| avatar | عرض شكل الصورة الرمزية النائب | boolean | `false` |
| animated | تفعيل الحركة (shimmer) | boolean | `true` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المحتوى الحقيقي الذي يُعرض عندما يكون `loading` بقيمة false |

## Events

المكوّن عرضي بحت، لا يطلق أحداثًا.
