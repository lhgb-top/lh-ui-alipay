# قائمة افتراضية VirtualList

قائمة افتراضية بارتفاع ثابت لكميات كبيرة من البيانات: لا تُعرَض إلا عناصر النطاق
المرئي + صفوف المسح الزائد. تُؤخَذ قيمة scrollTop من detail لحدث onScroll الخاص
بـ scroll-view وتُمرَّر إلى النواة المشتركة share computeRange (لا يوجد على هذا
الطرف استماع لـ DOM scroll).

> وضع الارتفاع الثابت (الافتراضي): `item-height` هو المصدر الوحيد لارتفاع
> العنصر.
> وضع الارتفاع الديناميكي (يُفعَّل عبر `estimated-item-height > 0`): تُعرَض
> الشاشة الأولى بالارتفاع المُقدَّر، ويُعاد تعبئة ارتفاع العنصر بالقياس غير
> المتزامن عبر SelectorQuery (share buildVirtualItems / patchMeasuredSize /
> findVirtualRange).
> items مصفوفة مدفوعة بالبيانات (يرسم الحقل label النص): لا يوجد على هذا الطرف
> فتحات نطاقية / دالة عرض #default الخاصة بـ vue؛ ويمكن لمن يريد محتوى عنصر
> مخصص الاستماع إلى `item-tap` لتلقّيه أو تجاوز الأنماط باسم صنف lh-virtual-list
> (مع تفعيل addGlobalClass).
> مخطط التحديد: داخل حاوية scroll-view ذات ارتفاع ثابت يُوضَع عنصر phantom
> نائب (يحتفظ بالارتفاع الإجمالي لإحداث شريط التمرير)، وتتحرك النافذة window
> بترجمة translateY، بينما تُوضع العناصر بشكل مطلق (top = الإزاحة النسبية).

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 160px; overflow: auto; position: relative;">
    <div class="lh-virtual-list__phantom" style="height: 400px; position: relative;">
      <div class="lh-virtual-list__window" style="position: absolute; top: 0; left: 0; right: 0;">
        <div class="lh-virtual-list__item" style="height: 40px;">عنصر القائمة 1</div>
        <div class="lh-virtual-list__item" style="height: 40px;">عنصر القائمة 2</div>
        <div class="lh-virtual-list__item" style="height: 40px;">عنصر القائمة 3</div>
        <div class="lh-virtual-list__item" style="height: 40px;">عنصر القائمة 4</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-virtual-list
  items="{{items}}"
  item-height="{{40}}"
  height="{{300}}"
  onItemTap="onItemTap"
></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: `item-${i}`,
      label: `عنصر القائمة ${i + 1}`,
    })),
  },
  onItemTap(e) { console.log(e.detail.index, e.detail.item) },
})
```

## الارتفاع الديناميكي

```xml
<lh-virtual-list
  items="{{items}}"
  estimated-item-height="{{60}}"
  height="{{300}}"
></lh-virtual-list>
```

عندما تختلف ارتفاعات العناصر، مرِّر `estimated-item-height` (>0) للدخول في وضع
الارتفاع الديناميكي: تُعرَض الشاشة الأولى بالارتفاع المُقدَّر، ثم يُعاد تعبئة
ارتفاع العناصر الحقيقي بعد قياسه عبر SelectorQuery؛ ويعمل `item-height` في الوضع
نفسه كاحتياط للعناصر غير المقاسة.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| items | عناصر البيانات (label يرسم النص، ويعود key عند غيابه إلى index) | array | `[]` |
| item-height | ارتفاع العنصر الواحد px (المصدر الوحيد لارتفاع العنصر في الوضع الثابت؛ احتياط في الوضع الديناميكي) | number | `40` |
| estimated-item-height | ارتفاع العنصر المُقدَّر px (>0 يُفعِّل وضع الارتفاع الديناميكي، يُعرَض بتقدير أولًا ثم يُعاد تعبئته بعد القياس) | number | `0` |
| height | ارتفاع إطار العرض (رقم px أو سلسلة 'NNpx') | string / number | `300` |
| overscan | عدد صفوف المسح الزائد | number | `2` |
| key-field | اسم حقل key | string | `key` |
| label-field | اسم حقل label | string | `label` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onScroll | التمرير | `{ scrollTop, start, end, offsetY, totalHeight }` |
| onItemTap | النقر على عنصر القائمة | `{ index, item }` |
