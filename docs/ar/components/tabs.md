# علامات التبويب Tabs

تفصل مجموعات البيانات ذات الصلة لكن من فئات مختلفة في المحتوى. تمر بيانات
علامات التبويب عبر prop `items` (مدفوعة بالبيانات، بديلةً عن المكوّنات الفرعية
للفتحات)، ويحمل محتوى اللوحة الفتحة الافتراضية ويُعرَض شرطيًا وفق اسم العلامة
النشطة.

> دلالات التحكم: التبديل بين العلامات يطلق حدثَي `input` / `tab-change` فقط،
> وعلى الطرف الخارجي إعادة كتابة `model-value`. التنقُّل بلوحة المفاتيح (مفاتيح
> الاتجاه / Home / End / Delete) لا يُطبَّق على هذا الطرف لعدم وجود أحداث لوحة
> المفاتيح.

<div class="sim-frame">
  <div class="lh-tabs lh-tabs--line">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active">إدارة المستخدمين</div>
      <div class="lh-tabs__tab">إدارة التكوين</div>
      <div class="lh-tabs__tab">إدارة الأدوار</div>
    </div>
    <div class="lh-tabs__content">محتوى اللوحة يُعرَض شرطيًا وفق activeName</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-tabs model-value="{{activeName}}" items="{{items}}" onInput="onTabInput">
  <view a:if="{{activeName === 'user'}}">لوحة إدارة المستخدمين</view>
  <view a:if="{{activeName === 'config'}}">لوحة إدارة التكوين</view>
</lh-tabs>
```

```ts
Page({
  data: {
    activeName: 'user',
    items: [
      { name: 'user', label: 'إدارة المستخدمين' },
      { name: 'config', label: 'إدارة التكوين' },
      { name: 'role', label: 'إدارة الأدوار', disabled: true },
    ],
  },
  onTabInput(e) { this.setData({ activeName: e.detail.value }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | اسم العلامة النشطة حاليًا (v-model مُتحكَم فيه) | string | — |
| items | بيانات العلامات (name / label / disabled) | array | `[]` |
| type | المظهر (line خطي / card بطاقة) | string | `line` |
| closable | هل يمكن إغلاق العلامة | boolean | `false` |
| addable | هل يُعرض زر الإضافة | boolean | `false` |
| tab-position | موضع العلامات (top / bottom) | string | `top` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى اللوحة (يُعرض شرطيًا من قبل المُستخدِم وفق اسم العلامة النشطة) |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onInput | تغيُّر العلامة النشطة (قناة v-model) | `{ value }` |
| onTabChange | تغيُّر العلامة النشطة | `{ name }` |
| onTabRemove | إغلاق علامة | `{ name }` (عند إغلاق العلامة النشطة يُطلق input / tab-change تبعًا) |
| onTabAdd | النقر على زر الإضافة | — |
