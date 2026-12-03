# Upload 업로드

이미지 선택과 업로드입니다(Ant Design Mini ImageUpload / Vant Upload와 동일한
유형).

> 플랫폼 적응(헤더 주석에 등록): 파일 모델 `LhAlipayUploadFile { uid, name, size, path, status, percent, url?, error? }`(`path`는 `my.chooseImage`의 로컬 임시 경로로 브라우저 File.raw를 대체); 이미지 선택은 `my.chooseImage`를 거칩니다(`count` / `size-type` / `source-type`을 그대로 전달, count는 max-count 남은 할당량으로 클램프, 꽉 차면 `exceed` 발생); `accept`는 네이티브 매개변수에 매핑하지 않습니다(이 API에는 accept 없음), 엔드 내 `isFileRejected` 검증만 하며 MIME은 확장자로 추론합니다(`guessFileMime`); accept→크기→path 3단계 검증과 동시 중복 제거, 거부 상세 내역은 `reject` 이벤트로 전달됩니다. **업로드는 자리 표시자입니다**: 선택 즉시 `ready`로 큐에 들어가고 `change` 이벤트가 파일 목록을 전달하며, 실제 업로드는 사용 측이 구현합니다(`selectComponent().patchFile(uid, patch)`로 상태를 다시 기록 가능). 미리보기는 `my.previewImage`를 따릅니다; 드래그 업로드 / 이미지 자르기는 지원하지 않습니다(`dragOver`는 항상 false지만 클래스명 계약은 유지).
>
> share의 브라우저 File API 함수(`createUploadFile(file: File)` / `exceedsMaxSize(file: File)`)는 구조 브리지로 재사용합니다(`{ size }` / `{name, type}` 인수), 판정은 여전히 share 원본이며 복사본 없음.

<div class="sim-frame">
  <div class="lh-upload" style="display: flex; gap: 8px; flex-wrap: wrap;">
    <div class="lh-upload__file" style="width: 72px; height: 72px; border-radius: 4px; background: #f3efe8; position: relative;">
      <span class="lh-upload__file-remove" style="position: absolute; top: 2px; right: 2px; font-size: 11px;">×</span>
    </div>
    <div style="width: 72px; height: 72px; border: 1px dashed #ccc; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #999;">+</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-upload
  file-list="{{fileList}}"
  max-count="{{3}}"
  accept="image/*"
  trigger-text="이미지 선택"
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

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| file-list | 제어되는 파일 목록(전달 시 제어; 미전달 시 컴포넌트가 자체 관리) | array | — |
| accept | 수용 유형(예: `image/*`; 엔드 내 검증용, API에 전달하지 않음) | string / string[] | — |
| max-size | 파일당 크기 상한(바이트, 기본 share 상수 5MB; 유효한 유한수가 아니면 무제한) | number | share 상수 |
| max-count | 최대 수량(0은 무제한) | number | `0` |
| disabled | 비활성화 | boolean | `false` |
| deletable | 삭제 버튼 표시 | boolean | `true` |
| count | my.chooseImage 1회당 이미지 수 | number | `5` |
| size-type | 이미지 선택 크기 유형(그대로 전달) | array | `['original', 'compressed']` |
| source-type | 이미지 선택 출처(그대로 전달) | array | `['camera', 'album']` |
| preview | 파일 탭 시 미리보기(my.previewImage) | boolean | `true` |
| hint | 힌트 문구 | string | `''` |
| trigger-text | 트리거 문구(미전달 시 언어 팩 '파일 선택' 사용) | string | `''` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 트리거 추가 콘텐츠(trigger-text와 병렬) |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 파일 목록 변화 | `{ fileList }` |
| onExceed | 최대 수량 초과 | `{ limit, count, fileList }` |
| onReject | 파일 거부됨(유형 / 크기 / 중복) | `{ type, size, duplicate }` |
| onRemove | 파일 삭제 | `{ file, fileList }` |
| onPreview | 미리보기 | `{ file, urls, current }` |
| onError | chooseImage 호출 실패 | `{ error }` |
