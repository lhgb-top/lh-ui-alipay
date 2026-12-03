# CollapseItem (عنصر قابل للطي)

عنصر لوحة قابل للطي مستقل (رأس + سهم + منطقة محتوى)، يعمل مع الحاوية
المدفوعة بالبيانات lh-collapse أو يُجمَّع بحرية.

> التكيّف مع المنصة: في wxapp تُرسَل حالة التوسّع من الحاوية عبر relations
> (applyCollapseContext)، ويرفع النقر المفتاحَ عبر relations لتتبدّله
> الحاوية موحدةً؛ أمّا حاوية طرف Alipay فهي مكوّن وحيد مدفوع بالبيانات items
> (بلا واجهة تسجيل relations)، فقد صار هذا المكوّن **مكوّناً تصريحياً
> مستقلاً**: يُرسَل expanded من المستخدم مباشرةً، ويُطلق النقر على الرأس
> toggle { key } ليكتبه المستخدم راجعاً. ولا تُطبَّق انتقالات الارتفاع
> (يُفتح ويُغلق مباشرةً عبر a:if).

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">العنصر الأول <span class="lh-collapse__arrow">▾</span></div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">هذا هو محتوى العنصر الأول القابل للطي.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">العنصر الثاني (حالة الطي) <span class="lh-collapse__arrow">▾</span></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-collapse-item title="العنصر الأول" name="1" expanded="{{expanded}}" onToggle="onToggle">
  محتوى قابل للطي
</lh-collapse-item>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | العنوان (النص الاحتياطي للفتحة title) | string | `''` |
| disabled | تعطيل (لا يمكن تبديله) | boolean | `false` |
| name | المفتاح الفريد (عند عدم تمريره يُرجَّع إلى رقم index) | string / number | — |
| expanded | حالة التوسّع (محكوم، يُطلق toggle عند النقر على الرأس ليكتبه المستخدم راجعاً) | boolean | `false` |
| index | الرقم التسلسلي (مفتاح احتياطي عند عدم تمرير name) | number | `-1` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onToggle | النقر على الرأس | `{ key }` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى اللوحة |
| title | عنوان الرأس (احتياطي للخصائصة title) |
