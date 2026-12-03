# بحث Search

صندوق البحث: غلاف بدلالة البحث حول input (الشكل + مفتاح البحث + زر الإلغاء).
إطلاق مفاعل debounce (تُدمج عدة عمليات إدخال متعددة في النافذة في إعادة كتابة
واحدة لـ `modelValue`)، وأسماء الأصناف وإظهار/إخفاء المسح كلها تستهلك المنطق
النقي في `@lh-ui/share/lib/core/search/logic`؛ والإدخال عبر input أصلي
(`confirm-type="search"`، ويُعاد تعيين `onConfirm` إلى حدث `search`).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">أدخل كلمة مفتاحية</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات مطوّر Alipay</p>

> **اختلاف المنصة (مُسجَّل)**: يُستقبَل مفتاح البحث عبر `confirm-type="search"`
> + `onConfirm` الخاص بـ input الأصلي (في أطراف web الثلاثة يكون مفتاح Enter)؛
> ولا يُعرض زر المسح في حالة القراءة فقط / التعطيل كذلك (الاشتقاق من الدوال
> النقية مُتطابق). ويذهب ربط الأحداث المخصّصة وفق صيغة camelCase في Alipay
> (`bindInput` / `bindSearch` وغيرها).

## الاستخدام الأساسي

```xml
<lh-search
  model-value="{{value}}"
  placeholder="أدخل كلمة مفتاحية"
  aria-label="ابحث عن منتج"
  bindInput="onInput"
  bindSearch="onSearch"
  bindClear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## زوايا قائمة وزر إلغاء

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="إلغاء" bindCancel="onCancel" />
```

لا يُعرض زر الإلغاء إلا عند تمرير سلسلة غير فارغة في `cancel-text` (يُطلق حدث
`cancel` عند النقر عليه).

## التعطيل والقراءة فقط

```xml
<lh-search model-value="كلمة ثابتة" disabled="{{true}}" />
<lh-search model-value="كلمة للقراءة فقط" readonly="{{true}}" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | كلمة البحث (متحكم بها) | `string` | `''` |
| placeholder | نص العنصر النائب | `string` | `''` |
| shape | الشكل | `"round" \| "square"` | `'round'` |
| clearable | إظهار زر المسح عند وجود قيمة | `boolean` | `true` |
| disabled | تعطيل | `boolean` | `false` |
| readonly | للقراءة فقط (قابل للتركيز دون إدخال) | `boolean` | `false` |
| max-length | الحد الأقصى لطول الإدخال (0 = بدون اقتطاع) | `number` | `0` |
| cancel-text | نص زر الإلغاء (بدون تمرير / سلسلة فارغة = لا يُعرض) | `string` | `''` |
| aria-label | اسم لإمكانية الوصول (إن لم يُمرَّ يُؤخذ من placeholder / القيمة) | `string` | `''` |

## Events

| الحدث | الوصف | detail |
| --- | --- | --- |
| input | تغيّر كلمة البحث (إعادة الكتابة بعد دمج debounce؛ مسار v-model) | `{ value }` |
| search | إرسال البحث (input أصلي confirm-type=search) | `{ value }` |
| cancel | النقر على زر الإلغاء | — |
| clear | النقر على زر المسح (إعادة كتابة سلسلة فارغة بعد المسح) | — |
| focus | التركيز | — |
| blur | فقد التركيز (يُرسَل المحفّز debounce المعلَّق قبل فقد التركيز) | — |

## إمكانية الوصول

العقدة الجذرية `aria-role="searchbox"`، وعند عدم تمرير `aria-label` يُؤخذ
الترتيب الاحتياطي `aria-label > placeholder > القيمة`؛ ويحمل زر المسح
`aria-label="مسح"` مستقلاً.
