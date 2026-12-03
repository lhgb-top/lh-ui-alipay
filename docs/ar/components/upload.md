# رفع الملفات Upload

اختيار الصور ورفعها (من نفس فئة Ant Design Mini ImageUpload / Vant Upload).

> تكيف المنصة (مُسجَّل في التعليق التمهيدي): نموذج الملف `LhAlipayUploadFile { uid,
> name, size, path, status, percent, url?, error? }` (`path` هو المسار المحلي
> المؤقت من `my.chooseImage`، بديلاً عن File.raw في المتصفح)؛ ويتم اختيار الصور
> عبر `my.chooseImage` (تُمرَّر `count` / `size-type` / `source-type` كما هي،
> ويُقص count على الحصة المتبقية من max-count، ويُطلَق `exceed` عند اكتمال العدد)؛
> ولا يُعرَّض `accept` على معامل أصلي (لا تملك هذه الواجهة accept)، بل يدخل في
> تحقق `isFileRejected` داخل الطرف فقط، ويُستدل على MIME من اللاحقة
> (`guessFileMime`)؛ وثلاثة تحققات accept ← الحجم ← تكرار path بشكل متزامن،
> وتُرمى تفاصيل الرفض مع حدث `reject`. **الرفع هو وضع مؤقت**: مجرد الاختيار
> يُدخل الحالة `ready` في القائمة + حدث `change` يحمل قائمة الملفات، أما الرفع
> الحقيقي فيُنفِّذه المُستخدِم (يمكن إعادة كتابة الحالة عبر
> `selectComponent().patchFile(uid, patch)`). والمعاينة عبر `my.previewImage`؛
> ورفع السحب / قص الصور غير مدعوم (`dragOver` يبقى false دائمًا لكن عقد الصنف
> محفوظ).
>
> دوال واجهة File الخاصة بالمتصفح في share (`createUploadFile(file: File)` /
> `exceedsMaxSize(file: File)`) يُعاد استخدامها عبر هيكلة جسرية (`{ size }` /
> `{name, type}` كمدخلات)، ويبقى التحكُّم من المصدر الأصلي لـ share دون نسخ.

<div class="sim-frame">
  <div class="lh-upload" style="display: flex; gap: 8px; flex-wrap: wrap;">
    <div class="lh-upload__file" style="width: 72px; height: 72px; border-radius: 4px; background: #f3efe8; position: relative;">
      <span class="lh-upload__file-remove" style="position: absolute; top: 2px; right: 2px; font-size: 11px;">×</span>
    </div>
    <div style="width: 72px; height: 72px; border: 1px dashed #ccc; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #999;">+</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-upload
  file-list="{{fileList}}"
  max-count="{{3}}"
  accept="image/*"
  trigger-text="اختيار صورة"
  onChange="onChange"
  onExceed="onExceed"
  onReject="onReject"
></lh-upload>
```

```ts
Page({
  data: { fileList: [] },
  onChange(e) { this.setData({ fileList: e.detail.fileList }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| file-list | قائمة الملفات المُتحكَم فيها (تمريرها يجعلها مُتحكَمًا فيها؛ ودون تمرير يحتفظ المكوّن بنفسه) | array | — |
| accept | الأنواع المقبولة (مثل `image/*`؛ لتحقق الطرف فقط، ولا تُمرَّر إلى الواجهة) | string / string[] | — |
| max-size | الحد الأعلى لحجم الملف الواحد (بالبايت، افتراضيًا ثابت share بقيمة 5MB؛ والقيمة غير العددية تُعتبر بلا حد) | number | ثابت share |
| max-count | الحد الأقصى للعدد (0 يعني بلا حد) | number | `0` |
| disabled | تعطيل | boolean | `false` |
| deletable | عرض زر الحذف | boolean | `true` |
| count | عدد الصور في كل مرة عبر my.chooseImage | number | `5` |
| size-type | نوع حجم الصورة المختارة (يُمرَّر كما هو) | array | `['original', 'compressed']` |
| source-type | مصدر اختيار الصورة (يُمرَّر كما هو) | array | `['camera', 'album']` |
| preview | النقر على الملف للمعاينة (my.previewImage) | boolean | `true` |
| hint | نص التلميح | string | `''` |
| trigger-text | نص المُحفِّز (إذا لم يُمرَّر يؤخذ من حزمة اللغات «اختيار ملف») | string | `''` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى إضافي للمُحفِّز (بجانب trigger-text) |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onChange | تغيُّر قائمة الملفات | `{ fileList }` |
| onExceed | تجاوز الحد الأقصى للعدد | `{ limit, count, fileList }` |
| onReject | رفض الملف (نوع / حجم / تكرار) | `{ type, size, duplicate }` |
| onRemove | حذف الملف | `{ file, fileList }` |
| onPreview | معاينة | `{ file, urls, current }` |
| onError | فشل استدعاء chooseImage | `{ error }` |
