# تثبيت Affix

يثبّت عناصر الصفحة في موضع محدد (نظير المكوّن Sticky في TDesign / Ant Design Mini).

> مساران على المنصة (مُسجَّلان في تعليق الرأس، والقياس الفعلي ينتظر التعبئة):
> `offset-top` وحده يسلك **CSS sticky** (`position: sticky; top: Npx` بتعيين inline،
> بلا أي قياس)؛ أما `offset-bottom > 0` أو تحديد target فيُفعّل **الوضع الدقيق** —
> تُقاس المساحة الاحتياطية في مرحلة ready كنتقاط مرجعي، ويقول المستخدم بتغذية مدخل
> التمرير عبر إعادة كتابة prop باسم `scroll-top` (onPageScroll للصفحة أو onScroll
> لـ scroll-view)، ثم يُمرَّر إلى الدالة الصرفة `isAffixFixed` في share. وعند
> خروج العنصر عن التدفّق بـ fixed تُحفظ المساحة الاحتياطية بنفس الارتفاع عبر style
> inline (لا يوجد BEM احتياطي في share، ويُمنع إنشاء صنف).
>
> القيد: لا يستطيع المكوّن مراقبة حاوية التمرير السلف، فلا يعمل المسار الدقيق دون
> ربط `scroll-top`.

<div class="sim-frame">
  <div style="height: 120px; overflow: auto; border: 1px solid #eee; position: relative;">
    <div style="height: 40px;"></div>
    <div class="lh-affix" style="position: sticky; top: 8px;">
      <span class="lh-tag lh-tag--primary" style="font-size: 12px;">عنصر مُثبَّت</span>
    </div>
    <div style="height: 160px;"></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-affix offset-top="{{48}}" onFixedChange="onFixedChange">
  <lh-tag type="primary">عنصر مُثبَّت</lh-tag>
</lh-affix>
```

```ts
Page({
  onFixedChange(e) { console.log(e.detail.fixed) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| offset-top | إزاحة من الأعلى (px؛ تعيين هذا وحده يفعّل CSS sticky) | number | `0` |
| offset-bottom | إزاحة من الأسفل (>0 يفعّل الوضع الدقيق) | number | `0` |
| disabled | تعطيل التثبيت | boolean | `false` |
| scroll-top | إعادة كتابة موضع التمرير (مدخل التمرير للوضع الدقيق، يربطه المستخدم) | number | `0` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المحتوى المُثبَّت |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onFixedChange | تغيّر حالة التثبيت | `{ fixed }` |
