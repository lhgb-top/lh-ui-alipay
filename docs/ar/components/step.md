# Step (خطوة)

عقدة خطوات مستقلة (أيقونة دائرة + عنوان / وصف)، تُستخدم مع حاوية lh-steps
المدفوعة بالبيانات أو تُجمَّع بشكل مستقل.

> تكيف هذا الطرف: المعاملات الموضعية في wxapp (index / status / clickable /
> lineLast) يُمرِّرها الحاوية عبر علاقات parent؛ أما حاوية طرف Alipay فهي
> مكوّن مفرد مدفوع بالبيانات items (بلا واجهة لتسجيل relations)، لذا أصبح
> هذا المكوّن **خصائص تصريحية مستقلة**، ويطلق النقر حدث select مباشرةً ليعيد
> المستخدم كتابة current للحاوية.

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish">
      <div class="lh-steps__head"><div class="lh-steps__icon">✓</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">تقديم الطلب</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><div class="lh-steps__icon">2</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">الدفع</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><div class="lh-steps__icon">3</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">الشحن</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait lh-steps__item--line-last">
      <div class="lh-steps__head"><div class="lh-steps__icon">4</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">الاستلام</div></div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-step title="الدفع" description="في انتظار الدفع" index="{{1}}" status="process" clickable onSelect="onSelect"></lh-step>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | العنوان | string | `''` |
| description | نص الوصف | string | `''` |
| icon | أيقونة مخصصة (أعلى أولوية في سلسلة الاحتياط؛ ثم ✓ لـ finish و ✕ لـ error ثم الرقم بالترتيب) | string | `''` |
| index | رقم الخطوة (يبدأ من 0؛ يُستخدم في احتياطي الأيقونة ومعامل استدعاء select) | number | `-1` |
| status | حالة الخطوة (wait / process / finish / error) | string | `wait` |
| clickable | قابل للنقر (يطلق select عند النقر) | boolean | `false` |
| line-last | عنصر نهاية الصف (يُزال خط الاتصال عبر الصنف --line-last) | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onSelect | النقر (عند تفعيل clickable) | `{ index }` |
