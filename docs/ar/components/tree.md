# شجرة Tree

شجرة مدفوعة بالبيانات: التوسيع / التحديد / التحديد بعلامة كلها مدفوعة بمجموعات
المفاتيح (`expanded-keys` / `selected-keys` / `checked-keys`)، ويحمل تسلسل
التحديد (الأبناء + العودة إلى الأجداد) دوالَّ share core الصرفة.

> اختلاف المنصة (مُسجَّل): سهم التوسيع هو الحرف ▸ + صنف الدوران `--expanded`؛
> وصندوق التحديد عنصر CSS صرف (يُرسم التحديد / الخط الأفقي للتحديد الجزئي عبر
> العنصر الزائف `::after` لـ `__checkbox`). التحميل الكسول (استدعاء load) والتمرير
> الافتراضي والتنقُّل بلوحة المفاتيح غير مدعومة على هذا الطرف (الخصائص لا تقبل
> الدوال / لا أحداث لوحة مفاتيح)؛ وتعتمد القوائم الطويلة على `max-height` +
> scroll-view كاحتياط.

<div class="sim-frame">
  <div class="lh-tree" style="padding: 12px; font-size: 13px;">
    <div class="lh-tree-node" style="padding-left: 8px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">القسم أ</span>
    </div>
    <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 26px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">فريق التطوير</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
      <span class="lh-tree-node__label">الواجهة الأمامية</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--indeterminate"></span>
      <span class="lh-tree-node__label">الواجهة الخلفية</span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-tree
  data="{{treeData}}"
  default-expanded-keys="{{['1']}}"
  onExpand="onExpand"
  onSelect="onSelect"
></lh-tree>
```

```ts
Page({
  data: {
    treeData: [
      {
        key: '1',
        label: 'القسم أ',
        children: [
          { key: '1-1', label: 'فريق التطوير', children: [{ key: '1-1-1', label: 'الواجهة الأمامية' }] },
          { key: '1-2', label: 'فريق المنتج' },
        ],
      },
    ],
  },
  onExpand(event) {
    console.log('expand', event.detail?.key, event.detail?.expandedKeys)
  },
  onSelect(event) {
    console.log('select', event.detail?.key, event.detail?.selectedKeys)
  },
})
```

يؤدي النقر على جسم العقدة إلى التوسيع والتحديد معًا (يتحكم `expand-on-click-node`
في جزء التوسيع، والافتراضي true)؛ بينما يقتصر النقر على السهم على تبديل التوسيع.
وفي الوضع المُتحكَم فيه تُمرَّر مصفوفات `expanded-keys` / `selected-keys` /
`checked-keys`، وإلا تعمل الحالة الداخلية للمكوّن (`default-*` قيم ابتدائية).

## التحديد وتفكيك رابط الأب-الابن

```xml
<lh-tree
  data="{{treeData}}"
  show-checkbox
  default-checked-keys="{{['1-1-1']}}"
  onCheck="onCheck"
></lh-tree>

<lh-tree data="{{treeData}}" show-checkbox check-strictly></lh-tree>
```

يُفترض تسلسل الأب-الابن افتراضيًا (يُرسَم التحديد الجزئي كخط أفقي بعنصر CSS
زائف)؛ وتحت `check-strictly` يكون كل عنصر مستقلاً بحالتين فقط.

## حاوية التمرير

```xml
<lh-tree data="{{treeData}}" max-height="200"></lh-tree>
```

بعد ضبط `max-height` يُعرَض scroll-view بتمرير عمودي كاحتياط للقوائم الطويلة.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| data | بيانات الشجرة (key / label / children / disabled / isLeaf؟؛ وعند عدم تمرير isLeaf يُستدل على حالة الورقة من وجود children) | array | `[]` |
| show-checkbox | هل يُعرض صندوق التحديد | boolean | `false` |
| multiple | هل التحديد متعدد (عند false يكون النقر تحديدًا حصريًا) | boolean | `false` |
| expand-on-click-node | هل يؤدي النقر على جسم العقدة إلى التوسيع | boolean | `true` |
| default-expanded-keys | مفاتيح التوسيع الابتدائية (غير مُتحكَم فيها) | array | `[]` |
| expanded-keys | مفاتيح التوسيع (تمرير مصفوفة يجعلها مُتحكَمًا فيها) | array | — |
| default-selected-keys | مفاتيح التحديد الابتدائية | array | `[]` |
| selected-keys | مفاتيح التحديد (تمرير مصفوفة يجعلها مُتحكَمًا فيها) | array | — |
| default-checked-keys | مفاتيح التحديد بعلامة الابتدائية | array | `[]` |
| checked-keys | مفاتيح التحديد بعلامة (تمرير مصفوفة يجعلها مُتحكَمًا فيها) | array | — |
| check-strictly | تفكيك رابط الأب-الابن | boolean | `false` |
| disabled | تعطيل الشجرة بأكملها | boolean | `false` |
| max-height | أقصى ارتفاع للحاوية (يُكمَّل الرقم إلى px؛ ويُفعِّل ضبطه scroll-view) | number / string | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onExpand | تبديل التوسيع | `{ key, expanded, expandedKeys }` |
| onSelect | تبديل التحديد | `{ key, node, selectedKeys }` |
| onCheck | تبديل التحديد بعلامة | `{ key, node, checkedKeys }` |
