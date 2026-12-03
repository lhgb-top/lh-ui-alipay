# نموذج Form

حاوية نموذج (lh-form) + عنصر نموذج (lh-form-item) مع إمكانيات جمع البيانات
والتحقق والإرسال. لا توجد provide/inject في Mini Program: يُمرَّر model /
rules / إعداد التسمية من form عبر relations إلى كل form-item، وخصائص
form-item نفسها تحظى بالأولوية.

> التحقق: ينتظر `validate()` (يُستدعى عبر selectComponent) كل عنصر ثم يجمع
> كائن «الحقل → نص الخطأ» ويطلق حدث `validate`، ويعني الكائن الفارغ اجتياز
> كل العناصر (لا تُعتمد دلالة reject الخاصة بـ plus).
> إعادة التعيين: لا يعدِّل `resetFields()` model الخارجي مباشرة (البيانات
> المتحكم بها من مسؤولية المستخدم) — بل يطلق resetField لكل عنصر ابـن،
> ويطلق form-item حدث `reset` حاملاً initialValue، وبناءً عليه يعيد المستخدم
> كتابة model.

<div class="sim-frame">
  <div class="lh-form">
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>اسم المستخدم</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="أدخل اسم المستخدم" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>العمر</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="أدخل العمر" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;">الاتفاق</div>
      <div class="lh-form-item__content">تُحمل عناصر تحكم النموذج في الفتحة الافتراضية</div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-form id="lh-form" model="{{model}}" rules="{{rules}}" label-width="{{80}}">
  <lh-form-item label="اسم المستخدم" prop="name">
    <lh-input value="{{model.name}}" placeholder="أدخل اسم المستخدم" onInput="onNameInput"></lh-input>
  </lh-form-item>

  <lh-form-item label="العمر" prop="age">
    <lh-input-number value="{{model.age}}" onInput="onAgeInput"></lh-input-number>
  </lh-form-item>

  <lh-form-item label=" ">
    <lh-button type="primary" onClick="onValidate">تحقق</lh-button>
    <lh-button onClick="onReset">إعادة تعيين</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', age: null, agree: false },
    rules: {
      name: [
        { required: true, message: 'أدخل اسم المستخدم' },
        { min: 2, max: 8, message: 'يجب أن يكون الطول بين حرفين و8 أحرف' },
      ],
      age: [{ required: true, message: 'أدخل العمر' }],
    },
  },
  onNameInput(e) { this.setData({ 'model.name': e.detail.value }) },
  onAgeInput(e) { this.setData({ 'model.age': e.detail.value }) },
  onValidate() {
    const form = this.selectComponent('#lh-form')
    form.validate().then((errors) => {
      // الكائن الفارغ يعني اجتياز كل العناصر
    })
  },
  onReset() {
    const form = this.selectComponent('#lh-form')
    form.resetFields()
    // model بيانات متحكم بها، تُعاد كتابتها من الطبقة الخارجية
    this.setData({ model: { name: '', age: null, agree: false } })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model | نموذج البيانات (تُقرأ قيم الحقول وفق مسار prop) | object | `{}` |
| rules | قواعد التحقق: { اسم الحقل: LhFormRule[] } | object | — |
| inline | تخطيط سطري | boolean | `false` |
| label-position | موضع التسمية (left / right / top / bottom) | string | `right` |
| label-width | عرض التسمية (الأرقام بوحدة px) | string / number | — |
| show-message | إظهار نص خطأ التحقق | boolean | `true` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | قائمة lh-form-item |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onValidate | اكتمال التحقق | `{ errors }` (الحقل → نص الخطأ، الكائن الفارغ يعني اجتياز كل العناصر) |
| onReset | اكتمال إعادة التعيين | — |

## أساليب المثيل (عبر selectComponent)

| الطريقة | الوصف | القيمة المُعادة |
| --- | --- | --- |
| validate() | التحقق من جميع الحقول (غير متزامن، بدون قصر) | `Promise<Record<string, string>>` |
| validateField(prop) | التحقق من حقل واحد | `Promise<Record<string, string>>` |
| resetFields() | إعادة تعيين جميع الحقول (يُطلق resetField لكل عنصر ابـن) | — |

## عنصر النموذج Form.Item

`lh-form-item` هو حاوية عنصر النموذج: التسمية (نجمة حمراء للحقول الإلزامية)
+ المحتوى (تحمل عناصر التحكم في الفتحة الافتراضية) + نص الخطأ. عند غياب form
الأصل يُستعمل الإعداد الاحتياطي؛ وخصائص rules / labelWidth / labelPosition
الخاصة بالعنصر تحظى بالأولوية على ما يُمرَّر من مستوى form.

```xml
<lh-form-item label="اسم المستخدم" prop="name" required>
  <lh-input value="{{model.name}}" onInput="onNameInput"></lh-input>
</lh-form-item>
```

### Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| prop | اسم الحقل (يدعم مسار a.b، ويُؤخذ القيمة وفق مسار model) | string | — |
| label | نص التسمية | string | — |
| rules | قواعد مستوى الحقل (عند عدم التمرير يُتراجع إلى rules[prop] من مستوى form) | array | `[]` |
| required | حقل إلزامي (تُضاف نجمة حمراء؛ ويشارك في تركيب التحقق) | boolean | `false` |
| label-width | عرض التسمية (عند عدم التمرير يُتراجع إلى مستوى form) | string / number | — |
| label-position | موضع التسمية (عند عدم التمرير يُتراجع إلى مستوى form) | string | — |
| show-message | إظهار نص خطأ التحقق (يعمل في الوقت نفسه على مستوى form) | boolean | `true` |
| value | أخذ قيمة مستقل (عند تمريره يحظى بالأولوية على أخذ القيمة وفق مسار prop من model الخاص بـ form) | any | — |

### Slots

| المنفذ | الوصف |
| --- | --- |
| default | عنصر تحكم النموذج |

### Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onValidate | اكتمال التحقق من الحقل | `{ prop, error, valid }` |
| onReset | إعادة تعيين الحقل | `{ prop, initialValue }` |

### بنية القاعدة LhFormRule

| الحقل | الوصف |
| --- | --- |
| required | حقل إلزامي |
| message | نص الخطأ |
| trigger | علامة توقيت التحفيز (blur / change……، لا يفسرها core، وتُرشِّحها طبقة العرض وفق الأحداث) |
| type | تحقق نوعي مدمج (string / number / boolean / array / email / url؛ تُتخطى القيم الفارغة) |
| pattern | تحقق بالتعبير النمطي (يعمل فقط مع قيم السلاسل) |
| min / max | الحد الأدنى / الأقصى للقيمة؛ وللسلاسل / المصفوفات يكون طولاً |
| len | الطول الدقيق (string / array) |
| validator | مُحقِّق مخصص: يُعيد نص الخطأ، ويدعم عدم التزامن (Promise) |
