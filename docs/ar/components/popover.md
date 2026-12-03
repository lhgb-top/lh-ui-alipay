# Popover (مربع منبثق)

مُثير (الفتحة الافتراضية) + طبقة منبثقة على شكل فقاعة (عنوان / محتوى). الإظهار محكوم
بالكامل.

> تكيف المنصة: التحديد عبر placement كـ class جاهز (CSS نقي) بلا قياس DOM؛
> إثارة hover/focus والتأخير هي دلالات الفأرة وتُتجاهل على هذا الطرف.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">انقر لإظهار الفقاعة</button>
    <div class="lh-popover__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 200px;">
      <div class="lh-popover__title">عنوان الفقاعة</div>
      <div class="lh-popover__content" style="font-size: 13px;">هذا محتوى الفقاعة</div>
      <div class="lh-popover__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-popover visible="{{visible}}" title="عنوان الفقاعة" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">انقر لإظهار الفقاعة</lh-button>
  <view>محتوى الفقاعة (الفتحة الافتراضية)</view>
</lh-popover>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| visible | هل يُعرض (متحكم به) | boolean | `false` |
| placement | الموضع (top / bottom / left / right و -start/-end) | string | `top` |
| trigger | طريقة الإثارة (click فقط فعال على هذا الطرف) | string | `click` |
| title | العنوان | string | — |
| width | العرض | number / string | — |
| disabled | معطّل | boolean | `false` |
| arrow | إظهار السهم | boolean | `true` |
| popper-class | class مخصّص للطبقة المنبثقة | string | — |
| show-after | تأخير الإظهار ms (مبسّط على هذا الطرف إلى الفورية، ويُحتفظ بالعقد) | number | — |
| hide-after | تأخير الإخفاء ms (مبسّط على هذا الطرف إلى الفورية، ويُحتفظ بالعقد) | number | — |
| z-index | مستوى الطبقة (إن لم يُضبط يُؤخذ من التكوين العام) | number | التكوين العام |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المُثير ومحتوى الفقاعة (يُعرض محتوى الفتحة الافتراضية في الموضعين معاً، ويتقدّم title كعنوان) |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onVisibleChange | تغيّر الإظهار/الإخفاء | `{ visible }` |
| onClose | إغلاق | — |
