# BreadcrumbItem (عنصر مسار التنقل)

عنصر مستقل في مسار التنقل (رابط / نص + فاصل + علامة حذف مطوية)، يُستخدم مع حاوية
lh-breadcrumb المدفوعة بالبيانات أو يُجمَّع بشكل مستقل.

> التكييف مع المنصة: معاملات الموضع في wxapp (index / isLast / isHidden /
> ellipsisBefore / separator) تُمرَّر من الحاوية عبر علاقات parent؛ وحاوية هذه
> المنصة مكوّن مفرد مدفوع بعناصر items (بلا واجهة لتسجيل relations)، فعُدِّل
> هذا المكوّن ليستخدم **props تصريحية مستقلة**. ويُحوَّل قفز الرابط إلى حدث click
> يتكفّل به المستخدم، وعندما لا يكون `to` فارغًا يستدعي المكوّن my.navigateTo
> داخليًا؛ والنقر على علامة الحذف يُطلق expand ليعيد المستخدم كتابة حالة التوسيع
> للحاوية.

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">الرئيسية</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">مركز الطلبات</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">تفاصيل الشحن</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-breadcrumb-item label="مركز الطلبات" to="/pages/order/order" index="{{1}}" onCLick="onItemClick"></lh-breadcrumb-item>
<lh-breadcrumb-item label="الصفحة الحالية" index="{{2}}" is-last="{{true}}"></lh-breadcrumb-item>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| label | نص العنصر (النص الاحتياطي للفتحة الافتراضية) | string | `''` |
| to | عنوان القفز (يُعرض كرابط عندما لا يكون فارغًا وليس عنصرًا أخيرًا) | string | `''` |
| separator | الفاصل | string | `/` |
| index | رقم ترتيب العنصر (يُستخدم في معامل استدعاء click) | number | `-1` |
| is-last | العنصر الأخير (الصفحة الحالية، يُعرض كنص) | boolean | `true` |
| is-hidden | إخفاء عند الطي (يتخطّيه a:if في العرض) | boolean | `false` |
| ellipsis-before | تُعرض علامة الحذف المطوية قبل هذا العنصر | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onClick | النقر على الرابط | `{ to, index }` |
| onExpand | النقر على زر علامة الحذف | `{}` |
