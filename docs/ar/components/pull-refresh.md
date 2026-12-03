# تحديث بالسحب PullRefresh

تحديث بالسحب: آلة حالات الإيماءة pulling → loosing → loading → success، تستهلك آلة
الحالات واشتقاق النصوص كلها المنطق النقي في `@lh-ui/share/lib/core/pull-refresh/logic`.

> **اختلاف المنصة (مُسجَّل)**: scroll-view على هذا الطرف **لا يملك قدرة refresher**،
> لذا يُخفَّض المكوّن إلى «حاوية تحديث محكومة» — يضبط المستخدم
> `model-value=true` داخل `onPullDownRefresh` على مستوى الصفحة، فيُعرض رأس
> loading؛ وبعد سحب البيانات يُضبط `false`، ثم تظهر رسالة success قصيرة (500ms)
> قبل إعادة الضبط. أما uniapp/wxapp فيستخدنان تعيين أحداث refresher الخاصة
> بـ scroll-view (راجع وثائق كل طرف)؛ وأطراف web الثلاثة تستخدم إيماءات touch.

## الاستخدام الأساسي (تشغيل على مستوى الصفحة)

```xml
<lh-pull-refresh model-value="{{refreshing}}" head-height="{{50}}">
  <view a:for="{{items}}" a:key="*this" class="item">عنصر {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  /** تحديث بالسحب على مستوى الصفحة: بعد الإطلاق يُضبط refreshing=true */
  onPullDownRefresh() {
    this.setData({ refreshing: true })
    setTimeout(() => {
      const times = this.data.times + 1
      this.setData({
        times,
        items: [1, 2, 3].map((i) => i + times * 3),
        refreshing: false, // بعد انتهاء السحب يُضبط false، ويُعاد الضبط تلقائياً بعد رسالة النجاح
      })
    }, 800)
  },
})
```

يجب تفعيل التحديث بالسحب في الصفحة عبر `miniapp/mini.project.json` أو `style`
الصفحة (المعاينة عبر «التحديث بالسحب» في أدوات مطوّر Alipay). ويمثّل
`onPullDownRefresh` الخاص بالصفحة المصدر الحقيقي الوحيد للإطلاق على هذا الطرف
(استخدام مُسجَّل على مستوى الصفحة).

## رأس مخصّص

تستبدل الفتحة المسماة `head` نص التنبيه الافتراضي:

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>جاري التحميل…</text></view>
  <view>المحتوى</view>
</lh-pull-refresh>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | أثناء التحديث (متحكم به: onPullDownRefresh الصفحة / يضبطه جانب العمل على true) | `boolean` | `false` |
| head-height | ارتفاع الرأس / ارتفاع الالتقاط px | `number` | `50` |
| pulling-text | تنبيه السحب (إن لم يُمرَّ يُؤخذ من الحزمة اللغوية pullRefresh.pulling) | `string` | `''` |
| loosing-text | تنبيه الإفلات (إن لم يُمرَّ يُؤخذ من الحزمة اللغوية pullRefresh.loosing؛ يُعرض بشكل ثابت فقط على هذا الطرف) | `string` | `''` |
| loading-text | تنبيه أثناء التحديث (إن لم يُمرَّ يُؤخذ من الحزمة اللغوية pullRefresh.loading) | `string` | `''` |
| success-text | تنبيه النجاح (إن لم يُمرَّ يُؤخذ من الحزمة اللغوية pullRefresh.success) | `string` | `''` |
| disabled | تعطيل (لا يُعرض الرأس) | `boolean` | `false` |

## Slots

| الاسم | الوصف |
| --- | --- |
| default | محتوى الصفحة |
| head | رأس مخصّص (يُعرض في حالتي loading / success) |

## إمكانية الوصول

تعكس العقدة الجذرية `aria-busy` حالة التحديث.
