# صورة Image

حاوية صورة: نمط القص، والتحميل الكسول، واحتلال الفشل، والمعاينة الأصلية.

> اختلاف بين الأطراف: المعاينة تذهب عبر API `my.previewImage` الأصلية
> (عارض التحجيم المرسوم ذاتياً في طرف plus يعتمد على teleport + document،
> وهو غير متوفر في Mini Program، فلا يُسلَّم)؛ ويتم القص عبر `<image mode>`.

<div class="sim-frame">
  <div style="display: flex; gap: 12px;">
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__inner" style="width: 100%; height: 100%; background: linear-gradient(135deg, #9db8d9, #3a5a8c);"></div>
    </div>
    <div class="lh-image lh-image--error" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__error" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#8A8A8A;">احتلال alt</div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-image
  class="demo-img"
  src="https://…/ink-1.jpg"
  alt="منظر جبلي"
  fit="cover"
></lh-image>
```

```css
/* demo-img: يعطي المستخدم حجم المكوّن */
.demo-img { width: 120px; height: 90px; border-radius: 8px; }
```

## المعاينة عند النقر والتحميل الكسول

```xml
<lh-image
  src="https://…/ink-1.jpg"
  alt="منظر جبلي"
  preview
  preview-src-list="{{['https://…/ink-1.jpg', 'https://…/ink-2.jpg']}}"
></lh-image>

<lh-image src="https://…/ink-2.jpg" alt="منظر جبلي" lazy></lh-image>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| src | عنوان الصورة | string | — |
| alt | النص البديل (اسم الوصول + نص احتلال فشل التحميل) | string | — |
| fit | نمط القص (contain / cover / fill / none / scale-down) | string | `cover` |
| preview | إمكانية المعاينة عند النقر (my.previewImage) | boolean | `false` |
| preview-src-list | قائمة صور المعاينة (عند عدم التمرير تُخفَّض إلى [src]) | string[] | `[]` |
| lazy | تحميل كسول (`lazy-load` الأصلية لعنصر `<image>`) | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onError | فشل تحميل الصورة (بعد أن يكون المكوّن قد بدَّل إلى احتلال alt) | — |
| onClick | النقر على الصورة | — |
