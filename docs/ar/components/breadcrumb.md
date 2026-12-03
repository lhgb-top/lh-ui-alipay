# مسار التنقل Breadcrumb

يعرض مسار الصفحة الحالية، ويتيح العودة سريعًا إلى أي صفحة سابقة. تمرّ بيانات
العناصر عبر prop باسم `items` (مدفوعة بالبيانات، بديلة عن المكوّنات الفرعية
الفتحات).

> قفز الرابط مدفوع بالحدث: النقر على عنصر غير أخير يحمل `to` يُطلق
> `item-click { index, item, to }`، وينفّذ المستخدم `my.navigateTo` بنفسه (لا
> يقترن المكوّن بواجهات برمجة التنقل). والنقر على علامة الحذف يوسّط الكل (حالة
> داخلية expanded، وبعد التوسيع يفقد maxItems أثره).

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">الرئيسية</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">إدارة الأنشطة</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">تفاصيل النشاط</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-breadcrumb items="{{items}}" onItemClick="onItemClick"></lh-breadcrumb>
```

```ts
Page({
  data: {
    items: [
      { label: 'الرئيسية', to: '/pages/index/index' },
      { label: 'إدارة الأنشطة', to: '/pages/index/index' },
      { label: 'تفاصيل النشاط' },
    ],
  },
  onItemClick(e) {
    // يستجيب فقط العنصر غير الأخير الحامل لـ to (العنصر الأخير هو الموضع الحالي)
    if (e.detail.to) my.navigateTo({ url: e.detail.to })
  },
})
```

## الطي

```xml
<lh-breadcrumb items="{{longItems}}" max-items="{{3}}"></lh-breadcrumb>
```

قاعدة الطي: العنصر الأول + علامة الحذف + آخر `maxItems - 1` عنصرًا؛ وأقل من 2
يعني عدم الطي.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| items | بيانات عناصر مسار التنقل (label / to) | array | `[]` |
| separator | حرف الفاصل | string | `/` |
| max-items | أقصى عدد للعناصر الظاهرة (أقل من 2 لا يُطوى) | number | `0` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onItemClick | النقر على عنصر غير أخير يحمل to | `{ index, item, to }` |
