# شبكة Grid

شبكة CSS Grid بنظام 24 عموداً: حاوية `lh-row` + أعمدة `lh-col`.

> اختلاف بين الأطراف: نقاط التوقف المتجاوبة (xs~xl) غير مفتوحة — Mini Program
> لا يملك matchMedia (وكذلك طرف uniapp على MP يُخفَّض ثابتاً إلى xs)؛ ويُؤجل
> تباعد الأعمدة `gutter` (يُمرَّر في طرف uniapp عبر provide/inject، وهذه
> الآلية غير موجودة في Mini Program).

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## إزاحة الأعمدة والمحاذاة

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8" offset="8"><view>offset 8</view></lh-col>
</lh-row>

<lh-row justify="space-between" align="middle">
  <lh-col span="6"><view>…</view></lh-col>
  <lh-col span="6"><view>…</view></lh-col>
</lh-row>
```

## Row Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| justify | الترتيب على المحور الرئيسي (start / center / end / space-between / space-around) | string | `start` |
| align | المحاذاة على المحور المتقاطع (top / middle / bottom؛ center اسم بديل متوافق لـ middle) | string | `top` |
| wrap | التفاف الأسطر | boolean | `true` |

## Row Slots

| المنفذ | الوصف |
| --- | --- |
| default | أعمدة الشبكة (lh-col) |

## Col Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| span | عدد الأعمدة المشغولة (نظام 24 عموداً، 0 = لا يشغل أعمدة ويبقى للتموضع فقط) | number | `24` |
| offset | عدد أعمدة الإزاحة من جهة البداية | number | `0` |
| push | إزاحة للأمام بعدد أعمدة | number | `0` |
| pull | إزاحة للخلف بعدد أعمدة | number | `0` |

## Col Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى العمود |
