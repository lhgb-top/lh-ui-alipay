# إدخال الوسوم InputTag

إدخال وسوم عبر صف وسوم + حقل إدخال مضمَّن (يوفره كلٌّ من TDesign / Vant).

> تكيف هذا الطرف: يتم إرسال enter عبر مفتاح الإتمام في لوحة المفاتيح
> الناعمة (onConfirm)، ويُكشَف comma / space عبر فحص الحرف الأخير من قيمة
> الإدخال (لا توجد أحداث مفاتيح في Mini Program)؛ التنقُّل بلوحة المفاتيح
> وحذف الوسم الأخير عبر backspace غير مدعومَين. أمَّا حدث update:model-value
> الخاص بـ wxapp فيُحمَّل على هذا الطرف عبر change (الشرطة مع النقطتين لا
> يمكن ربطها في AXML).

<div class="sim-frame">
  <div class="lh-input-tag">
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">国风</div><div class="lh-input-tag__tag-close">✕</div></div>
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">水墨</div><div class="lh-input-tag__tag-close">✕</div></div>
    <input class="lh-input-tag__input" placeholder="أدخل ثم اضغط مفتاح الإتمام" readonly />
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="أدخل ثم اضغط مفتاح الإتمام"
  onChange="onChange"
  onAdd="onAdd"
  onRemove="onRemove"
></lh-input-tag>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | الوسوم الحالية (مُتحكَم بها: عند غير الفارغة تُزامَب في المرآة) | string[] | `[]` |
| trigger | مفتاح إطلاق الإرسال (enter / comma / space) | string | `enter` |
| placeholder | العنصر النائب | string | `''` |
| max | الحد الأقصى للوسوم (القيمة غير الموجبة تعني بلا تحديد) | number | `0` |
| allow-duplicate | السماح بالوسوم المكررة | boolean | `false` |
| readonly | للقراءة فقط (لا يُعرض حقل الإدخال ولا زر الإغلاق) | boolean | `false` |
| disabled | تعطيل | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onChange | تغيُّر الوسوم | `{ value }` |
| onAdd | إضافة وسم | `{ tag }` |
| onRemove | حذف وسم | `{ tag }` |
