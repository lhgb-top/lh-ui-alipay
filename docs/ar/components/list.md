# قائمة List

تحميل تلقائي عند بلوغ القاع (تدفُّق صفحاتي): الحامل هو `scroll-view`
(`scroll-y` + `lower-threshold` + `onScrollToLower`)، وتستهلك آلة الحالة
وبوابة بلوغ القاع المنطق الصرف من
`@lh-ui/share/lib/core/list/logic`؛ مؤشِّر التحميل يدمج `lh-spinner`،
بينما تأتي نصوص finished / error من حزمة لغات share.

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">العنصر الأول للمناظر</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">العنصر الثاني للطيور والزهور</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">العنصر الثالث للشخصيات</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">لا يوجد المزيد</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات مطوّر Alipay</p>

> **اختلاف المنصة (مُسجَّل)**: حامل التمرير هو `scroll-view` يُعرَض ذاتيًا
> بواسطة المكوّن (prop الخاص بـ `height` يحدد ارتفاع الحاوية)؛ وفي سيناريوهات
> التمرير على مستوى الصفحة يقوم المُستخدِم بقيادتها بنفسه (يعمل المكوّن في
> وضع مُتحكَم). لا تسري `empty-text` / فتحة empty على هذا الطرف لأن عدد
> المحتوى غير قابل للحصول عليه (لا تستطيع بيئة تشغيل Mini Program جلب قائمة
> العقد الفرعية للفتحة الافتراضية)؛ إذا لزمت حالة الفراغ استخدم `finished`
> مع `lh-empty` يُعرَض ذاتيًا.

## الاستخدام الأساسي

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  onLoad="onLoadMore"
>
  <view a:for="{{items}}" a:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['العنصر الأول للمناظر', 'العنصر الثاني للطيور والزهور'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // سحب البيانات: إلحاق العناصر وضبط loading=false؛ عند الانتهاء ضبط finished=true؛ عند الفشل ضبط error=true
      this.setData({ items: this.data.items.concat(['العنصر الثالث للشخصيات']), loading: false })
    }, 800)
  },
})
```

## إعادة المحاولة عند الفشل

تعمل حالة `error` على عرض «فشل التحميل، انقر لإعادة المحاولة» في الأسفل،
وبعد النقر يُعيد المكوّن كتابة `update:error` ويُطلق `load` من جديد (يقوم
المُستخدِم بسحب البيانات).

```xml
<lh-list height="{{200}}" error="{{error}}" onLoad="onLoadMore">
  <view a:for="{{items}}" a:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| loading | جاري التحميل (يُعرض محتوى فتحة loading في الأسفل، ولا يُكرَّر بلوغ القاع أثناءه) | `boolean` | `false` |
| finished | اكتمل التحميل (يُعرض «لا يوجد المزيد» في الأسفل، ويُوقَف الاستماع لبلوغ القاع) | `boolean` | `false` |
| error | فشل التحميل (يُعرض مدخل إعادة المحاولة في الأسفل، ويُعاد إطلاق load عند النقر) | `boolean` | `false` |
| offset | مقدار بلوغ القاع المسبق px (يُرسَل إلى lower-threshold في scroll-view) | `number` | `100` |
| immediate-check | فحص فوري بعد التركيب (عند إمكان بلوغ القاع في الشاشة الأولى يُطلَب load مباشرة) | `boolean` | `true` |
| height | ارتفاع حاوية التمرير px (0 = غير محدَّد، ويُترك لقيود حاوية المُستخدِم) | `number` | `0` |
| empty-text | نص حالة الفراغ (لا يسري على هذا الطرف، يُحتفظ به فقط كموضع للعقد) | `string` | — |
| aria-label | اسم إمكانية الوصول | `string` | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| load | بلوغ القاع (أو الفحص الفوري عند التركيب): يُحدِّث المُستخدِم loading/finished/error بعد سحب البيانات | — |
| update:error | إعادة الكتابة عند النقر على إعادة المحاولة في حالة error (`{ value: false }`) | `{ value }` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default (الافتراضية) | محتوى عناصر القائمة |
| loading | تلميح أثناء التحميل (افتراضيًا `lh-spinner`) |
| finished | تلميح بلوغ النهاية (افتراضيًا «لا يوجد المزيد» من حزمة اللغات) |
| error | تلميح الفشل (افتراضيًا «فشل التحميل، انقر لإعادة المحاولة»، ويُعاد إطلاق load عند النقر) |

## إمكانية الوصول

العقدة الجذرية `aria-role="feed"`، وعند عدم تمرير `aria-label` تقوم دالة
`getListAria` في share core بتوليد إعلان احتياطي حسب الحالة (جاري التحميل /
بلوغ النهاية / إعادة المحاولة بعد الفشل).
