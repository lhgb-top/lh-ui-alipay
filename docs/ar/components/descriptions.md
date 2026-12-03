# قائمة الوصف Descriptions

قائمة تُعرض فيها المعلومات كأزواج مفتاح/قيمة في مجموعات (نظيرتها في plus /
uniapp، ولم توفّرها المكتبات الثلاث على طرف Mini Program — عنصر تميّز هذا
المستودع).

> التكيّف مع المنصة: `column` خاصية ثابتة (لا توجد استعلامات وسائط/حاوية في
> Mini Program، فلا يتوافر التخفيض الاستجابي الموجود في plus، والافتراضي
> 3)؛ ولا يُحتفظ بحقلَي `direction` / `size` من العقد على الطرف؛
> ويُستبدل dl/dt/dd بـ view مع فئات share BEM؛ والتخطيط الصف هو flex
> مضمّن مع أساس basis بنسب مئوية، وتُسلسَل الأنماط عبر styleToString.

<div class="sim-frame">
  <div class="lh-descriptions">
    <div class="lh-descriptions__header">معلومات المستخدم</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">اسم المستخدم</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">رقم الهاتف</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">138****0001</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">مكان الإقامة</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">هانغتشو</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-descriptions title="معلومات المستخدم" border items="{{items}}"></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: 'اسم المستخدم', value: 'lhgb' },
      { label: 'ملاحظات', value: 'عرض عبر الأعمدة', span: 3 },
    ],
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | العنوان (تُعرض منطقة العنوان فقط عند تمريره) | string | — |
| column | عدد الأعمدة في كل صف (قيمة ثابتة بلا تخفيض استجابي؛ والقيمة غير الصالحة تُرجَّع إلى 1) | number | `3` |
| border | نمط الإطار | boolean | `false` |
| items | العناصر (label / value / span) | array | `[]` |

## بنية العنصر

| الحقل | الوصف | النوع |
| --- | --- | --- |
| label | الوسم | string |
| value | المحتوى (تُطبَّع number إلى سلسلة) | string / number |
| span | عدد الأعمدة الشاغلة (يُحصر إلى column، ويلف عبر الصفوف) | number |

## Events

المكوّن من نوع العرض البحت، بلا أحداث صادرة.
