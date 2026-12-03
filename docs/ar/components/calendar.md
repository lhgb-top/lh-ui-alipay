# تقويم Calendar

عرض تقويمي يدعم ثلاثة أنماط للاختيار: فردي / نطاق / متعدد. والقيمة على هيئة
**سلسلة نصية**: single ← `yyyy-MM-dd`؛ range ← `start ~ end`؛ multiple ← تواريخ
متعددة مفصولة بفواصل.

> يُعرض وضع اللوحة الافتراضي مباشرةً (visible افتراضيًا true)؛ وفي وضع input
> تتموضع اللوحة absolute أسفل حقل الإدخال، ويُتحكَم في إظهارها عبر `visible`.
> التنقّل بين السنوات والأشهر وانتقاء نصف النطاق في range حالات داخلية في المكوّن
> لا تُكشف للخارج. ويُشكّل min-date / max-date النطاق القابل للاختيار (تُطبَّع
> النطاقات المعكوسة عبر normalizeCalendarSpan في share).

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__header">
        <span class="lh-calendar__title">نوفمبر 2026</span>
        <div class="lh-calendar__actions">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__nav">‹</span>
            <span class="lh-calendar__nav">اليوم</span>
            <span class="lh-calendar__nav">›</span>
          </div>
        </div>
      </div>
      <div class="lh-calendar__row">
        <span class="lh-calendar__weekday">ح</span>
        <span class="lh-calendar__weekday">ن</span>
        <span class="lh-calendar__weekday">ث</span>
        <span class="lh-calendar__weekday">ر</span>
        <span class="lh-calendar__weekday">خ</span>
        <span class="lh-calendar__weekday">ج</span>
        <span class="lh-calendar__weekday">س</span>
      </div>
      <div class="lh-calendar__row">
        <div class="lh-calendar__cell lh-calendar__cell--outside">1</div>
        <div class="lh-calendar__cell">2</div>
        <div class="lh-calendar__cell">3</div>
        <div class="lh-calendar__cell">4</div>
        <div class="lh-calendar__cell lh-calendar__cell--today lh-calendar__cell--selected">5</div>
        <div class="lh-calendar__cell">6</div>
        <div class="lh-calendar__cell">7</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-calendar value="{{value}}" onChange="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: '' },
  onChange(e) { this.setData({ value: e.detail.value }) },
})
```

## اختيار النطاق

```xml
<lh-calendar
  value="{{value}}"
  selection="range"
  min-date="2026-11-01"
  max-date="2026-11-30"
  first-day-of-week="{{1}}"
  onChange="onChange"
></lh-calendar>
```

قيمة range على الهيئة `2026-11-01 ~ 2026-11-05`؛ النقرة الأولى تدخل تمييز نصف
النطاق، والنقرة الثانية تُخرج القيمة بعد التطبيع.

## وضع حقل الإدخال

```xml
<lh-calendar
  input-mode
  visible="{{visible}}"
  value="{{value}}"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-calendar>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | القيمة المرتبطة (هيئة سلسلة نصية، انظر عقد رأس الملف) | string | — |
| selection | نمط الاختيار (single / range / multiple) | string | `single` |
| min-date | الحد الأدنى للاختيار (`yyyy-MM-dd`) | string | — |
| max-date | الحد الأعلى للاختيار (`yyyy-MM-dd`) | string | — |
| first-day-of-week | أول يوم في الأسبوع (0=الأحد … 6=السبت) | number | `0` |
| input-mode | نمط التفعيل بحقل الإدخال | boolean | `false` |
| visible | هل تُعرض اللوحة (مُتحكَم بها في وضع input) | boolean | `true` |
| z-index | الطبقة (للوحة في وضع input، تُستخدم التكوين العام عند عدم التعيين) | number | التكوين العام |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onChange | تغيّر نتيجة الاختيار | `{ value }` |
| onSelect | النقر على تاريخ | `{ value, year, month, day }` |
| onVisibleChange | تغيّر الإظهار والإخفاء (وضع input) | `{ visible }` |
