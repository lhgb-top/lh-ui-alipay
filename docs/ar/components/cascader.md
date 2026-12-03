# اختيار متسلسل Cascader

منتقي متسلسل: مُشغّل + أعمدة لوحة (النقر يوسّع المستوى التالي) + نتائج بحث،
وتُحسب أعمدة اللوحة والوسوم ونص الصدى جميعها مسبقاً في طبقة logic وتُمرَّر
إلى setData.

> ملاحظات المنصة: الطبقة المنبثقة هي CSS مسبق الإعداد من نوع «طبقة اعتراض
> خارج المستوى + لوحة بتموضع absolute نسبةً بالمُشغّل» (بدون قياس DOM)؛
> و`cascading` للتوسّع عند المرور لا يحمل معنىً على الطرف لغياب hover،
> فيتوسّع الأبناء جميعاً **بالنقر**؛ وتسير الأعمدة المتعددة ونتائج البحث في
> تمرير عمودي عبر scroll-view. والتنقل بلوحة المفاتيح (أسهم الاتجاه /
> Enter / Escape) لا يتوافر على الطرف لغياب أحداث لوحة المفاتيح فلا
> يُطبَّق. ولون النص النائب يسري كقيمة مضمّنة (قواعد `::placeholder` في
> share تُستبعد أثناء تنقية ACSS).

<div class="sim-frame">
  <div style="padding: 12px;">
    <div class="lh-cascader lh-cascader--visible" style="position: relative; display: inline-block; min-width: 220px;">
      <div class="lh-cascader__input">
        <span class="lh-cascader__input-inner">تشجيانغ / هانغتشو</span>
      </div>
      <span class="lh-iconfont lh-iconfont--arrow-down"></span>
      <div class="lh-cascader-panel" style="position: absolute; top: 100%; left: 0; display: flex; min-width: 420px;">
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>تشجيانغ</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>جيانغسو</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>هانغتشو</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>نينغبو</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item"><span>حي شيهو</span></div>
          <div class="lh-cascader-panel__item"><span>حي بنجيانغ</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-cascader
  options="{{cascaderOptions}}"
  value="{{value}}"
  onInput="onCascaderInput"
  onChange="onCascaderChange"
></lh-cascader>
```

```ts
Page({
  data: {
    value: ['zhejiang', 'hangzhou'],
    cascaderOptions: [
      {
        value: 'zhejiang',
        label: 'تشجيانغ',
        children: [
          { value: 'hangzhou', label: 'هانغتشو', children: [{ value: 'xihu', label: 'حي شيهو' }] },
          { value: 'ningbo', label: 'نينغبو' },
        ],
      },
      { value: 'jiangsu', label: 'جيانغسو' },
    ],
  },
  onCascaderInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onCascaderChange(event) {
    console.log('change', event.detail?.value, event.detail?.path)
  },
})
```

في النمط الفردي يوسّع النقر على عنصر له أبناء المستوى التالي أولاً، ولا
يُطلق `input` / `change` إلا عند اختيار المستوى الأخير، عندئذٍ تُغلق اللوحة.
وعندما يكون `show-all-levels` بقيمة false يُصدّي المُشغّل المستوى الأخير فقط؛
وعندما يكون `emit-path` بقيمة false تُخرج value في `input` / `change` قيمة
المستوى الأخير فقط. ومعامل الاستدعاء `path` في `change` هو مسار العقدة
المختارة.

## اختيار أي مستوى

```xml
<lh-cascader options="{{cascaderOptions}}" check-strictly></lh-cascader>
```

في ظل `check-strictly` يكفي النقر على أي مستوى لاختياره (دون توسيع مسبق).

## التحديد المتعدد وطي الوسوم

```xml
<lh-cascader options="{{cascaderOptions}}" multiple collapse-tags></lh-cascader>
```

يُعرض التحديد المتعدد على هيئة وسوم (`collapse-tags` يطويها إلى الأول مع
عدّاد `+N`)، وتكون value في `input` مصفوفة قيم للمستوى الأخير.

## قابل للبحث

```xml
<lh-cascader options="{{cascaderOptions}}" filterable></lh-cascader>
```

يُفتح صندوق بحث داخل اللوحة (غير حساس لحالة الأحرف، بحد أقصى 50 نتيجة
افتراضياً)، وتُجمَّع النتائج بالمسار الكامل وفق `separator`.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | القيمة المختارة (فردي: مصفوفة مسار؛ متعدد: مصفوفة قيم المستوى الأخير؛ = modelValue على بقية الأطراف) | array | `[]` |
| options | بيانات الخيارات (تدعم أسماء الحقول البديلة عبر item-config) | array | `[]` |
| size | الحجم (عند عدم تمريره يُؤخذ من التكوين العام، وإلا يُحل medium) | string | التكوين العام |
| disabled | هل يكون معطّلاً | boolean | `false` |
| clearable | هل يمكن مسحه | boolean | `true` |
| placeholder | نص نائب (عند عدم تمريره يُؤخذ من الحزمة اللغوية) | string | الحزمة اللغوية `cascader.placeholder` |
| readonly | للقراءة فقط | boolean | `false` |
| show-all-levels | هل يُعرض الصدى بكل المستويات | boolean | `true` |
| check-strictly | عدم رابط الأب بالابن (اختيار أي مستوى) | boolean | `false` |
| emit-path | هل يُخرج input / change المسار الكامل | boolean | `true` |
| multiple | تحديد متعدد | boolean | `false` |
| cascading | التوسّع عند المرور (لا يوجد hover على الطرف، يُهمَل) | boolean | `true` |
| separator | الفاصل (تجميع الصدى / الوسوم) | string | `/` |
| collapse-tags | طي الوسوم | boolean | `false` |
| filterable | قابل للبحث | boolean | `false` |
| item-config | تعيين أسماء الحقول (value / label / children / disabled / leaf) | object | `{}` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onInput | مزامنة القيمة (دلالات v-model، ويتطلب الوضع المحكوم كتابة value راجعة) | `{ value }` |
| onChange | اختيار / مسح | `{ value, path }` (عند المسح `path: null`) |
