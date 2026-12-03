# إشارات Mentions

حقل إدخال الإشارات @: كتابة @ في نهاية النص تُطلق لوحة المرشحين، وعند
الاختيار يُعاد كتابة `prefix + label + مسافة` (يوفره كلٌّ من TDesign /
Ant Design Mini).

> تكيف هذا الطرف: لا يمكن قراءة موضع المؤشِّر (لا يحمل onInput الخاص بـ
> input في MP المؤشِّر)، لذا يُعتبر المؤشِّر دائمًا في نهاية النص (يُدعم
> فقط «إطلاق @ في نهاية النص»، بنفس مقاربة فرع MP في uniapp)؛ ويُستحسَن
> وضع اللوحة داخل شجرة المكوّن بتموضع fixed مضمَّن + قياس SelectorQuery +
> حسابات share popper الصرفة؛ التنقُّل بلوحة المفاتيح غير مدعوم (لا توجد
> أحداث للوحة المفاتيح في MP). أمَّا حدث update:model-value الخاص بـ wxapp
> فيُحمَّل على هذا الطرف عبر change (الشرطة مع النقطتين لا يمكن ربطها في
> AXML).

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="مرحبًا @أحمد " readonly />
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-mentions
  model-value="{{value}}"
  options="{{options}}"
  placeholder="أدخل @ لإطلاق الإشارة"
  onChange="onChange"
  onSelect="onSelect"
></lh-mentions>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | النص الحالي (يتضمن أجزاء @) | string | `''` |
| options | الأعضاء المرشحون (تُكتَب label في النص، و value هو معرّف الآلة؛ ويمكن تعطيل العناصر) | array | `[]` |
| prefix | حرف الإطلاق | string | `@` |
| placeholder | العنصر النائب | string | `''` |
| disabled | تعطيل | boolean | `false` |
| multiline | متعدد الأسطر (شكل textarea) | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onChange | تغيُّر النص | `{ value }` |
| onSelect | اختيار المرشح | `{ option }` |
| onVisibleChange | إظهار / إخفاء اللوحة | `{ visible }` |
