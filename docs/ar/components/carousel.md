# عرض دوار Carousel

عرض دوار أفقي: تغليف لـ `swiper` الأصلي (دون كتابة الإيماءات يدوياً)، مع تعيين
autoplay / interval / circular وتوحيد إرسال change في مخرج واحد، ونقاط dots
مرسومة ذاتياً (bottom في تدفق المستند / overlay متراكبة). تستهلك رياضيات
ترقيم الصفحات `@lh-ui/share/lib/core/carousel/logic`.

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    الصفحة الأولى
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات مطوّر Alipay</p>

> **ملاحظات المنصة (مسجّلة)**: AXML الأصلي في Alipay لا يدعم الفتحات ذات النطاق،
> فيُكتب محتوى الصفحات مباشرةً كـ `swiper-item` أصلي داخل الفتحة الافتراضية
> (شكل تمريري)، ويُمرَّر عدد الصفحات عبر `count` لرسم dots ذاتياً — وذلك على
> خلاف نهج أطراف web الثلاثة «أبناء متعددون في الفتحة الافتراضية يعدّون الصفحات
> تلقائياً» ونهج uniapp «العناصر مدفوعة بالبيانات»؛ `show-arrow` شكل خاص بسطح
> المكتب على web ولا يُعرض على هذا الطرف؛ وتمرّ أحداث swiper الأصلية بصيغة
> camelCase `onChange`.

## الاستخدام الأساسي

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">الصفحة الأولى</view></swiper-item>
  <swiper-item><view class="page">الصفحة الثانية</view></swiper-item>
  <swiper-item><view class="page">الصفحة الثالثة</view></swiper-item>
</lh-carousel>
```

## العرض التلقائي وعدم التكرار

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">الصفحة الأولى</view></swiper-item>
  <swiper-item><view class="page">الصفحة الثانية</view></swiper-item>
  <swiper-item><view class="page">الصفحة الثالثة</view></swiper-item>
</lh-carousel>
```

## محكوم (model-value)

تسير أحداث الكتابة الراجعة موحدةً عبر `bindChange` (النهج المعتمد في هذا
المستودع: لا يمكن ربط اسم حدث update:model-value الذي يحوي شرطةً ونقطتين
بربط camelCase في AXML).

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bindChange="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | رقم الصفحة الحالية (محكوم؛ عدم تمريره يعني وضعاً غير محكوم يسير ذاتياً) | `number` | — |
| count | عدد الصفحات (لرسم dots ذاتياً؛ يُكتب محتوى الصفحات كـ swiper-item مباشرةً في الفتحة الافتراضية) | `number` | `0` |
| autoplay | فاصل العرض التلقائي بالمللي ثانية (0 / عدم التمرير = بدون عرض تلقائي) | `number` | `0` |
| loop | التكرار الدائري (تعيين circular الخاص بـ swiper) | `boolean` | `true` |
| indicator | شكل المؤشر | `"dots" \| "none"` | `'dots'` |
| indicator-position | موضع المؤشر | `"bottom" \| "overlay"` | `'bottom'` |
| height | الارتفاع px | `number` | `200` |
| show-arrow | أسهم التنقل الجانبية لسطح المكتب على web (لا تُعرض على هذا الطرف، يُحتفظ بالموضع للعقد فقط) | `boolean` | `false` |
| disabled | تعطيل (شفافية رمادية وإيقاف العرض التلقائي) | `boolean` | `false` |
| aria-label | اسم سهولة الوصول (عند عدم تمريره يُؤخذ من نص بث رقم الصفحة) | `string` | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| change | تبديل الصفحة (توحيد autoplay / اللمس / current البرمجي في مخرج واحد) | `{ value }` |
| input | كتابة راجعة لرقم الصفحة المحكوم (يُطلق مع change عند تمرير model-value) | `{ value }` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default (الافتراضي) | محتوى صفحة العرض الدوار: كتابة `swiper-item` أصلي مباشرةً، كل عنصر يمثل صفحة |

## إمكانية الوصول

- العنصر الجذر `aria-role="region"` + `aria-roledescription="carousel"`،
  والاسم القابل للوصول يُؤخذ من `aria-label` أو من نص بث رقم الصفحة؛ وكل نقطة
  من dots تحمل `aria-label="n / total"`
