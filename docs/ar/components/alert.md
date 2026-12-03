# تنبيه Alert

لعرض رسائل تنبيهية مهمة داخل الصفحة. تُرسَم الأيقونة الدلالية كرسم iconfont
(Mini Program لا يدعم svg).

> `visible` خاصية مُتحكَم بها: النقر على زر الإغلاق يطلق حدث `close` فقط،
> وتقرّر الطبقة الخارجية أمر الإخفاء (نفس دلالة التحكم في dialog).

<div class="sim-frame">
  <div class="lh-alert lh-alert--info" style="margin-bottom: 12px;">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--info"></span>
    <div class="lh-alert__content">
      <div class="lh-alert__title">عنوان رسالة المعلومات</div>
      <div class="lh-alert__description">هذا نص وصفي</div>
    </div>
  </div>
  <div class="lh-alert lh-alert--success lh-alert--plain" style="margin-bottom: 12px;">
    <div class="lh-alert__content"><div class="lh-alert__title">نمط بسيط</div></div>
  </div>
  <div class="lh-alert lh-alert--warning">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--warning"></span>
    <div class="lh-alert__content"><div class="lh-alert__title">قابل للإغلاق</div></div>
    <span class="lh-alert__close lh-iconfont lh-iconfont--close"></span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-alert type="success" title="تنبيه نجاح" description="نص وصفي" show-icon></lh-alert>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| visible | هل يُعرض (مُتحكَم به) | boolean | `true` |
| type | النوع الدلالي (info / success / warning / danger) | string | `info` |
| title | العنوان | string | — |
| description | النص الفرعي (يمكن أيضًا استخدام الفتحة الافتراضية) | string | — |
| closable | هل يمكن الإغلاق | boolean | `false` |
| show-icon | هل تُعرض الأيقونة الدلالية | boolean | `false` |
| plain | هل يكون النمط فاتحًا بسيطًا | boolean | `false` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | النص الفرعي (بديل لـ description prop، يُكتفى بأحدهما) |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onClose | النقر على زر الإغلاق | — |
