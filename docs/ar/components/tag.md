# وسم Tag

وَسْم يُستخدم للوسم والاختيار.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">وسم</span>
    <span class="lh-tag lh-tag--success">نجاح</span>
    <span class="lh-tag lh-tag--warning">تحذير</span>
    <span class="lh-tag lh-tag--danger">خطر</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">زوايا دائرية</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">محدَّد</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-tag type="primary">وسم</lh-tag>
<lh-tag type="success">نجاح</lh-tag>
<lh-tag type="warning">تحذير</lh-tag>
<lh-tag type="danger">خطر</lh-tag>
```

## قابل للغلق

```xml
<lh-tag closable type="primary" onClose="onClose">قابل للغلق</lh-tag>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| type | النوع (default / primary / success / warning / danger / info) | string | `default` |
| size | الحجم | string | التكوين العام أو `medium` |
| closable | قابل للغلق | boolean | `false` |
| disabled | معطّل (لا يُطلق close) | boolean | `false` |
| round | زوايا دائرية | boolean | `false` |
| hit | شكل مُحدَّد | boolean | `false` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | نص الوسم |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onClose | النقر على زر الإغلاق | — |
