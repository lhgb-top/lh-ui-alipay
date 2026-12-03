# Popconfirm (تأكيد منبثق)

تفاعل تأكيد خفيف، تفادياً لمقاطعة تدفق العمليات بواسطة dialog. يعيد استخدام أزرار
العمليات lh-button (تدير share styles تخطيط `__actions` فقط).

> تكيف المنصة: التحديد عبر placement كـ class جاهز (CSS نقي)؛ وتُتجاهل إثارة
> hover والتأخير على هذا الطرف.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--danger">حذف</button>
    <div class="lh-popconfirm__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 220px;">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning"></span>
        <div class="lh-popconfirm__title" style="font-size: 13px;">هل تريد حذف هذا السجل؟</div>
      </div>
      <div class="lh-popconfirm__actions">
        <button class="lh-button lh-button--default lh-button--small">إلغاء</button>
        <button class="lh-button lh-button--primary lh-button--small">حذف</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-popconfirm
  visible="{{visible}}"
  title="هل تريد حذف هذا السجل؟"
  confirm-text="حذف"
  cancel-text="إلغاء"
  onConfirm="onConfirm"
  onCancel="onCancel"
  onVisibleChange="onVisibleChange"
>
  <lh-button type="danger" onClick="onTrigger">حذف</lh-button>
</lh-popconfirm>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| visible | هل يُعرض (متحكم به) | boolean | `false` |
| type | نوع النبرة (warning / info / danger / success) | string | `warning` |
| title | العنوان | string | — |
| confirm-text | نص زر التأكيد (إن لم يُضبط يُؤخذ من locale) | string | locale |
| cancel-text | نص زر الإلغاء (إن لم يُضبط يُؤخذ من locale) | string | locale |
| confirm-button-type | نوع زر التأكيد (primary / default …) | string | `primary` |
| placement | الموضع | string | `top` |
| trigger | طريقة الإثارة (click فقط فعال على هذا الطرف) | string | `click` |
| disabled | معطّل | boolean | `false` |
| show-icon | إظهار أيقونة النبرة | boolean | `true` |
| popper-class | class مخصّص للطبقة المنبثقة | string | `''` |
| show-after | تأخير الإظهار ms (مبسّط على هذا الطرف إلى الفورية، ويُحتفظ بالعقد) | number | — |
| hide-after | تأخير الإخفاء ms (مبسّط على هذا الطرف إلى الفورية، ويُحتفظ بالعقد) | number | — |
| z-index | مستوى الطبقة (إن لم يُضبط يُؤخذ من التكوين العام) | number | التكوين العام |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المُثير |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onConfirm | تأكيد | — |
| onCancel | إلغاء | — |
| onVisibleChange | تغيّر الإظهار/الإخفاء | `{ visible }` |
| onClose | إغلاق | `{ reason }` |
