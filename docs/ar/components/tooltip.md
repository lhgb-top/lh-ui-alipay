# Tooltip (تلميح)

فقاعة نصية خفيفة، يمر المحتوى عبر prop `content`. الإظهار محكوم بالكامل.

> تكيف المنصة: يتم التحديد عبر placement كصنف جاهز (CSS نقي)؛ وإثارة hover
> ومعنى showDelay / hideDelay هما دلالات الفأرة وتُتجاهل على هذا الطرف.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">انقر لإظهار التلميح</button>
    <div class="lh-tooltip__popper lh-tooltip__popper--top" style="position: absolute; top: calc(100% + 8px); left: 0;">
      <div class="lh-tooltip__content" style="font-size: 13px;">هذا تلميح نصي</div>
      <div class="lh-tooltip__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-tooltip visible="{{visible}}" content="هذا تلميح نصي" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">انقر لإظهار التلميح</lh-button>
</lh-tooltip>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| visible | هل يُعرض (مُتحكَم فيه) | boolean | `false` |
| content | المحتوى النصي | string | — |
| placement | الموضع (top / bottom / left / right مع -start / -end) | string | `top` |
| trigger | طريقة الإثارة (يصلح click فقط على هذا الطرف) | string | `click` |
| effect | السمة (dark / light) | string | `dark` |
| max-width | أقصى عرض | number / string | — |
| show-delay | تأخير الإظهار ms (يُبسَّط على هذا الطرف إلى التفعيل الفوري، مع إبقاء العقد) | number | — |
| hide-delay | تأخير الإخفاء ms (يُبسَّط على هذا الطرف إلى التفعيل الفوري، مع إبقاء العقد) | number | — |
| disabled | تعطيل | boolean | `false` |
| z-index | المستوى الطبقي (إذا لم يُضبط يُؤخذ من التكوين العام) | number | التكوين العام |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المُحفِّز (المحتوى عبر prop content) |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onVisibleChange | تغيُّر الإظهار / الإخفاء | `{ visible }` |
| onClose | الإغلاق | — |
