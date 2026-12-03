# توقيع Signature

لوحة التوقيع: `<canvas type="2d">` يحتضن الرسم النقي لـ share core/signature
(touch → تسوية `toSignaturePoint` → `drawSmoothSegment` تزايدي مُنعّش، وعند
رفع القلم يُكمَّل الذيل عبر `drawStroke`، ويمر undo عبر لقطة + `redrawSnapshot`
لإعادة الرسم الكاملة). يدعم لون القلم / سُمك الخط / لون الخلفية / الخطوط
الإرشادية / الممحاة، مع نص الحالة الفارغة ودلالات aria كاملة.

> **اختلاف المنصة (مُسجَّل)**: قوالب Mini Program لا تدعم لوحة DOM (سلسلة
> أحداث pointer في share الموجَّهة لطرف web غير متاحة)، ويستهلك هذا الطرف
> الدوال النقية نفسها عبر canvas 2d؛ وسلسلة الحصول على سياق canvas مُحاذاة مع
> lh-chart / lh-circle-progress / lh-qrcode في هذا المستودع
> (`SelectorQuery.fields({ node: true })` + محاذاة البكسل الفيزيائي DPR).
> **قياس نقطة الوقوع غير المتزامن**: يقيس `onTouchStart` إحداثيات page للوحة
> عبر `.fields({ rect: true })`، وتبقى إطارات move قبل اكتمال القياس ساكنة
> (وبعد تمرير الصفحة يبطل المخزَّن وتُعاد قياس نقطة الوقوع). **قيود ألوان
> canvas**: لا يحلّل `strokeStyle` قيم `var(--lh-*)`، وعند عدم تمرير
> `pen-color` صراحةً يُؤخذ ثابت fallback مُطابق للتوكن الفاتح (لون قلم canvas
> لا يتبدّل مع الوضع الداكن `.dark`، وللحصول على قلم داكن مرر `pen-color`
> صراحةً). **فروق التصدير**: في طرف web يُعيد `toDataURL` dataURL بشكل
> متزامن، بينما `Canvas.toDataURL` في Mini Program يُنفَّذ عبر قدرة الطرف
> (شكل القيمة المُعادة يُعتَمد فيه على القياس الفعلي بأدوات المطوّر R3)،
> ويوائم المكوّن مساريْ «نقل سلسلة مباشر / Promise then»، ويُعاد url عبر حدث
> `export` بشكل موحَّد. **تخفيض الممحاة**: تُنفَّذ `eraser` في طبقة المكوّن عبر
> `globalCompositeOperation = 'destination-out'`؛ وتحمل لقطة share النقاط
> points فقط دون نمط الجرة، وعند إعادة رسم undo يُطبَّق تركيب موحَّد وفق
> **eraser الحالي**، وتُعاد رسم جرات الممحاة التاريخية بلون الحبر العادي (للحصول
> على دلالة مسح دقيقة استخدم `clear()` ثم أعد التوقيع).

## الاستخدام الأساسي

```xml
<lh-signature
  id="signature"
  onStart="onStart"
  onSigning="onSigning"
  onEnd="onEnd"
></lh-signature>
```

عند وضع القلم يُطلَق `start` (`detail: { x, y }` هي إحداثيات اللوحة)، وأثناء
الحركة يُطلق `signing` (نفس detail)، وعند رفع القلم يُطلق `end`.

## الأساليب

تُستدعى أساليب المكوّن عبر `selectComponent`:

```ts
Page({
  onUndo() {
    this.selectComponent('#signature').undo() // التراجع عن آخر جرة
  },
  onClear() {
    this.selectComponent('#signature').clear() // مسح اللوحة
  },
  onExport() {
    // الافتراضي للنوع 'image/png'؛ وquality هو جودة الضغط من 0 إلى 1 (فعّال مع jpeg)
    this.selectComponent('#signature').toDataURL('image/png', 0.92)
  },
})
```

تُعاد نتيجة `toDataURL` عبر حدث `export` (قياس اختلاف الطرف في الملاحظة أعلاه):

```xml
<lh-signature id="signature" onExport="onExported"></lh-signature>
```

```ts
onExported(e) {
  // e.detail = { url: 'data:image/png;base64,…', type: 'image/png' }
  console.log(e.detail.url)
}
```

يُستخدم `isEmpty()` للاستعلام عمّا إذا لم يكن هناك جرّات (معيار اللقطة + حلّ
`isCanvasBlank` على مستوى البكسل).

## الخطوط الإرشادية ولون الخلفية

```xml
<lh-signature guideline="{{true}}"></lh-signature>
<lh-signature background-color="#F7F3EC" pen-color="#B23A3A" line-width="{{5}}"></lh-signature>
```

الخط الإرشادي هو خط متقطّع أفقي يقع في الثلثين السفليين من اللوحة؛ ويملأ لون
الخلفية اللوحة بأكملها (ويمثّل في الوقت نفسه لون الخلفية لتحديد الحالة الفارغة).

## التعطيل والممحاة

```xml
<lh-signature disabled="{{true}}"></lh-signature>
<lh-signature eraser="{{true}}"></lh-signature>
```

في الحالة المعطّلة يُضاف المُعدِّل الجذري `--disabled` (`pointer-events: none` +
تظليل رمادي)، ولا يُطلق أي حدث عند وضع القلم؛ وفي حالة الممحاة يُضاف
`--eraser` ويُرسم بأسلوب التركيب الخاص بالمسح.

## إمكانية الوصول

العقدة الجذرية `aria-role="img"` + `aria-label`؛ وتأتي دلالتا الحالتين الفارغة
/ غير الفارغة من طبقة logic («لوحة التوقيع، يُرجى التوقيع» / «لوحة التوقيع،
يوجد محتوى موقع»)، ويمرّ نص الحالة الفارغة عبر مسار الحزمة اللغوية
(`signature.placeholder`، والاحتياطي «يرجى التوقيع»، ويسري تلقائياً بعد إضافة
المفتاح في share).

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| pen-color | لون القلم (إن لم يُمرَّ يُؤخذ من ثابت fallback الخاص بـ canvas) | `string` | `''` |
| line-width | سُمك الخط px | `number` | `3` |
| background-color | لون الخلفية (إن لم يُمرَّ تكون اللوحة شفافة) | `string` | `''` |
| disabled | تعطيل الرسم | `boolean` | `false` |
| guideline | الخط الإرشادي المرجعي | `boolean` | `false` |
| height | ارتفاع اللوحة px | `number` | `200` |
| eraser | وضع الممحاة (مسح المسار) | `boolean` | `false` |

## الأحداث

| اسم الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| start | وضع القلم | `{ x: number, y: number }` |
| signing | أثناء الحركة (مرتفع التردد) | `{ x: number, y: number }` |
| end | رفع القلم (جرة واحدة تدخل اللقطة) | `{}` |
| export | إعادة نتيجة `toDataURL` (اختلاف المنصة) | `{ url: string, type: string }` |

## الأساليب

| اسم الأسلوب | الوصف | المعاملات |
| --- | --- | --- |
| toDataURL | تصدير اللوحة كـ dataURL، تُعاد النتيجة عبر حدث `export` | `(type?: string, quality?: number)` |
| clear | مسح اللوحة (تصفير اللقطة + إعادة رسم القاعدة) | لا يوجد |
| undo | التراجع عن آخر جرة (إخراج اللقطة من المكدس + إعادة الرسم الكامل) | لا يوجد |
| isEmpty | هل لا توجد جرّات (يُعيد `boolean`) | لا يوجد |

## Slots

لا توجد فتحات (اللوحة هي كامل العرض).
