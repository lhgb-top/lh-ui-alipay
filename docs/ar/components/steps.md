# خطوات Steps

شريط تنقُّل يرشد المستخدم لإنجاز المهام وفق تسلسل معيّن. تمر بيانات الخطوات
عبر prop `items` (مدفوعة بالبيانات، بديلةً عن المكوّنات الفرعية للفتحات)،
ويرسم العنصر الزائف لأنماط share خط الاتصال، ويُخفى العنصر الأخير عبر الصنف
`--line-last`.

> عنصر نهاية الصف عند الالتفاف الأفقي هو تقدير بالارتفاع المتساوي (لا يوجد
> قياس DOM على هذا الطرف)، ولا يوجد التفاف في الوضع العمودي.
> قواعد الأيقونة: icon مخصص > علامة finish (✓) > علامة error (✕) > الرقم.

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish lh-steps__item--line-last">
      <div class="lh-steps__head"><span class="lh-steps__icon lh-iconfont lh-iconfont--check"></span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">تعبئة المعلومات الأساسية</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><span class="lh-steps__icon">2</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">رفع المستندات</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><span class="lh-steps__icon">3</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">بانتظار المراجعة اليدوية</span></div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-steps
  current="{{current}}"
  items="{{items}}"
  clickable
  onInput="onStepInput"
></lh-steps>
```

```ts
Page({
  data: {
    current: 1,
    items: [
      { title: 'الخطوة الأولى', description: 'تعبئة المعلومات الأساسية' },
      { title: 'الخطوة الثانية', description: 'رفع المستندات' },
      { title: 'الخطوة الثالثة', description: 'بانتظار المراجعة اليدوية' },
      { title: 'الخطوة الرابعة', description: 'إكمال التفعيل' },
    ],
  },
  onStepInput(e) { this.setData({ current: e.detail.value }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| current | فهرس الخطوة الحالية (يبدأ من 0) | number | `0` |
| direction | الاتجاه (horizontal / vertical) | string | `horizontal` |
| clickable | إمكانية النقر على الخطوات للتنقُّل | boolean | `false` |
| status | حالة تتجاوز جميع الخطوات (تُشتق من current عند عدم التمرير) | string (wait / process / finish / error) | — |
| items | بيانات الخطوات (title / description / icon) | array | `[]` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onInput | النقر على خطوة قابلة للتنقُّل (مسار current) | `{ value }` |
| onChange | النقر على خطوة قابلة للتنقُّل | `{ index }` |
