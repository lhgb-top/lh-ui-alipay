# شريط الفهرس IndexBar

شريط فهرس بنمط دفتر العناوين: فهرس أحرف جانبي + تحديد موضع مرساة المجموعات.
يستهلك تحويل التنشيط عبر scroll-spy (`resolveActiveIndex`) وتحويل اللمس
(`hitIndexBar`) المنطق الصرف بالكامل من
`@lh-ui/share/lib/core/index-bar/logic`. حامل التمرير في هذا الطرف هو
scroll-view يُعرَض ذاتيًا بواسطة المكوّن (تحديد موضع المرساة عبر
`scroll-into-view` + قيادة scroll-spy عبر `onScroll`؛ ويتم قياس المرساة عبر
createSelectorQuery داخل نطاق المكوّن).

> **اختلاف المنصة (مُسجَّل)**: أحداث هذا الطرف بصيغة camelCase
> (onScroll / onSelect / onTap)، وتحديد موضع المرساة موحَّد عبر
> scroll-into-view، ويتم القياس عبر createSelectorQuery (نطاق المكوّن)؛
> بينما تستخدم أطراف web الثلاثة DOM scrollTo؛ بالنسبة إلى wxapp راجع وثائقها.

## الاستخدام الأساسي

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" onSelect="onSelect">
  <lh-index-bar-group a:for="{{['A', 'B', 'C']}}" a:key="*this" index="{{item}}">
    <lh-index-bar-item a:for="{{groups[item]}}" a:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## لون تمييز مخصص

```xml
<lh-index-bar index-list="{{['أ', 'ب', 'ج']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="أ"><lh-index-bar-item>أ-1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="ب"><lh-index-bar-item>ب-1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="ج"><lh-index-bar-item>ج-1</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| index-list | مصفوفة عناصر الفهرس (عند عدم التمرير تكون A-Z افتراضيًا بـ 26 عنصرًا؛ المصفوفة الفارغة لا تعرض شريطًا جانبيًا) | `string[] \| null` | A-Z |
| sticky | تثبيت رأس مجموعة المرساة في الأعلى (مُسجَّل: هذا الطرف يحافظ على مقاربة CSS) | `boolean` | `true` |
| sticky-offset-top | إزاحة التثبيت px (لسد مكان شريط التنقل) | `number` | `0` |
| highlight-color | لون تمييز الفهرس النشط (إذا لم يُمرَّر يُؤخذ من رمز indexBar.highlightColor) | `string` | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| select | النقر / اللمس على عنصر فهرس الشريط الجانبي | `{ index: string }` |

## Slots

| المنفذ | الوصف | الحمولة |
| --- | --- | --- |
| default | محتوى المجموعات (أزواج lh-index-bar-group / lh-index-bar-item) | — |
| item | عرض عنصر فهرس مخصص | `index` |

## LhIndexBarGroup Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| index | مفتاح فهرس المجموعة (محاذًا مع عناصر indexList، مطلوب) | `string` | — |

## LhIndexBarItem Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| disabled | تعطيل (تخفيض التباين) | `boolean` | `false` |

## إمكانية الوصول

العقدة الجذرية `aria-role="navigation"` + `aria-label="شريط الفهرس"`.
