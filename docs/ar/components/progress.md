# شريط التقدم Progress

شريط تقدم خطّي: مسار + مقطع مملوء + نص النسبة المئوية، مع إمكانية ضبط اللون / الحالة /
سُمك الخط.

> تكيف المنصة: `type="circle"` يُرسَم فعلياً عبر **canvas 2d** (حلقة أساسية + قوس
> التقدّم، ويُقيّد dpr الإحداثيات المنطقية؛ وفي غياب عقدة canvas 2d في المكتبة
> الأساسية القديمة يُتجاوز بصمت). لا يحلّل `strokeStyle` الخاص بـ canvas قيم
> `var(--lh-*)` — اللون الصريح `color` له الأولوية، وعند عدم الضبط يُؤخذ ثابت
> fallback للون الفاتح وفق status، **ولون القوس لا يتبدّل مع الوضع الداكن
> `.dark`** (للوضع الداكن مرر `color` صراحةً). لا يقبل `color` سوى سلسلة نصية
> (لا يمكن ربط دالة في AXML)، ولا يُدعم شكل الدالة ولا نص `format` المخصّص على
> هذا الطرف، ويبقى النص مثبّتاً على تقريب النسبة المئوية.

<div class="sim-frame">
  <div style="padding-top: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 70%; background-color: var(--lh-color-primary, #4d7cff);"></div>
      </div>
      <div class="lh-progress__text">70%</div>
    </div>
    <div class="lh-progress lh-progress--success">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%;"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
    <div class="lh-progress lh-progress--exception">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 55%;"></div>
      </div>
      <div class="lh-progress__text">55%</div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-progress percentage="{{percent}}"></lh-progress>
<lh-button size="small" onClick="onAdd">+10%</lh-button>
```

```ts
Page({
  data: { percent: 30 },
  onAdd() {
    const next = Math.min((this.data.percent as number) + 10, 100)
    this.setData({ percent: next })
  },
})
```

تُحصر النسبة المئوية بين 0 و100 عبر `clampPercent` من share؛ وعند بلوغ `percentage`
100 تُشتق الحالة تلقائياً إلى `success`.

## لون وحالة مخصّصان

```xml
<lh-progress percentage="70" color="#7232dd"></lh-progress>
<lh-progress percentage="55" status="exception"></lh-progress>
<lh-progress percentage="75" status="warning"></lh-progress>
```

لون سلسلة `color` له الأولوية على لون الحالة؛ وعند تحديد `status` صراحةً لا
يُطبَّق الاشتقاق التلقائي `success` عند 100.

## سُمك الخط وإخفاء النص

```xml
<lh-progress percentage="60" stroke-width="16"></lh-progress>
<lh-progress percentage="60" show-text="{{false}}"></lh-progress>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| percentage | نسبة التقدّم (0-100، محصورة) | number | `0` |
| type | النوع (line / circle، حيث circle يُرسَم فعلياً عبر canvas 2d) | string | `line` |
| status | الحالة (normal / success / warning / exception؛ 100 يعني success تلقائياً) | string | `normal` |
| color | لون شريط التقدّم (سلسلة نصية، لا يُدعم شكل الدالة) | string | — |
| stroke-width | سُمك الخط (في شكل line يمثل الارتفاع px) | number | `6` |
| width | عرض لوحة circle (لا يُستهلك في شكل line، ويُحتفظ به لمواءمة API) | number | `126` |
| show-text | هل يُعرض نص النسبة المئوية | boolean | `true` |

## Events

المكوّن عرضي بحت، بلا أحداث مُخرجة.
