# Spinner (مؤشر دوّار)

مؤشر تحميل دوّار خفيف (الشكل المضمَّن لخدمة loading، وتوفّر Vant / TDesign
مكوّنًا مستقلًا كذلك).

> تكيف هذا الطرف: حلقة SVG المرسومة بالحد في share تُختزَل إلى حلقة view +
> border (ثلاثة جوانب بلون currentColor + الجانب الآخر شفاف ≈ قوس 72%)،
> وتُعاد استخدام حركة الدوران من صنف share `lh-spinner__circle` (الإطار
> المفتاحي `lh-spinner-rotate`)؛ ولا تحتوي أنماط share على أصناف تعديل
> للأحجام، بل يأتي القطر عبر النمط المضمَّن `LH_SPINNER_SIZE_PX` (mini=12 /
> small=14 / medium=20 / large=26 / x-large=40).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 16px;">
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 14px; height: 14px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 20px; height: 20px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 26px; height: 26px;"></div></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-spinner></lh-spinner>
<lh-spinner size="large" color="#2B4C7C"></lh-spinner>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| size | الحجم (mini / small / medium / large / x-large، والقيم غير المعروفة تُجمَّع إلى medium) | string | `medium` |
| color | اللون (يُترك فارغًا ليرث currentColor) | string | — |

## Events

المكوّن عرضي بحت، لا يطلق أحداثًا.
