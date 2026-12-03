# مرساة Anchor

روابط تنقّل داخل حاوية التمرير، تُميّز القسم الحالي وتدعم القفز عند النقر
(نظير TDesign Indexes / Anchors).

> التكييف مع المنصة (مُسجَّل في تعليق الرأس، والقياس الفعلي ينتظر التعبئة):
> تُقاس إزاحات المراسي دفعة واحدة عبر `my.createSelectorQuery()` (في نطاق
> الصفحة) بجلب rect لكل مرساة عبر `#id` مع rect الحاوية، ثم تُمرَّر إلى الدالة
> الصرفة `computeAnchorOffsets`؛ وعند فشل القياس تُسجَّل القيمة Infinity (فلا
> يتحقق شرط التطابق أبدًا). أما `currentTop` فيأتي من prop باسم `scroll-top`
> (يُعاد كتابته عبر onPageScroll للصفحة). ويتم القفز عند النقر على مستوى الصفحة
> عبر `my.pageScrollTo({ selector: '#<id>', duration })`؛ وداخل scroll-view يتعذّر
> كتابة scroll-top السلف، لذلك يُطلق حدث `select` فقط (حاملًا scrollTop الهدف)
> ليربطه المستخدم من جديد.

<div class="sim-frame">
  <div style="display: flex; gap: 16px;">
    <div class="lh-anchor" style="width: 90px;">
      <div class="lh-anchor__list">
        <div class="lh-anchor__item"><span class="lh-anchor__link lh-anchor__link--active" style="font-size: 12px;">القسم الأول</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">القسم الثاني</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">القسم الثالث</span></div>
      </div>
    </div>
    <div style="flex: 1; font-size: 12px; color: #999;">يُحتسب التمييز الحالي من scroll-top وإزاحات المراسي</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<view class="layout">
  <lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" onSelect="onSelect"></lh-anchor>
  <view id="section-1">…</view>
  <view id="section-2">…</view>
</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: 'القسم الأول' }] },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onSelect(e) { my.pageScrollTo({ scrollTop: e.detail.scrollTop, duration: 300 }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| items | عناصر المرساة (id / title / children؟؛ يعبّر children عن التسلسل، فيُسطَّح عند العرض مع إزاحة حسب level) | array | `[]` |
| direction | الاتجاه (vertical / horizontal) | string | `vertical` |
| scroll-top | إعادة كتابة موضع التمرير (onPageScroll للصفحة) | number | `0` |
| active-id | المرساة المُميَّزة حاليًا (مُتحكَم بها؛ عند عدم التمرير يُحتسب من الإزاحات) | string | `''` |
| container | مُحدِّد الحاوية (وضع scroll-view) | string | `''` |
| duration | مدة القفز (ms) | number | `300` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onSelect | النقر على مرساة | `{ id, index, scrollTop }` (scrollTop هو الموضع الهدف، وفي وضع scroll-view يربطه المستخدم من جديد) |
