# Button · 버튼

저장, 제출, 삭제, 토글처럼 동작을 실행하는 조작부를 다룬다. 다른 위치나 리소스로 이동하는 요소는 [Link](link.md)를 함께 본다.

## 개발

- 기존 디자인 시스템의 버튼 변형을 사용한다. 현재 작업의 주 행동은 눈에 띄는 변형으로 표시하고 보조 행동과 시각적으로 구분한다. 레이블에는 실제 결과가 드러나는 동사를 쓴다. 예를 들어 `저장 후 계속`, `초대 보내기`처럼 작성한다.
- 웹에서 동작에는 기본 `button`을 사용하고 폼 안에서는 `type`을 의도에 맞게 명시한다. 아이콘 전용 버튼에는 접근 가능한 이름을, 상태를 유지하는 토글에는 적절한 눌림 상태를 제공한다.
- 제출이나 저장이 진행 중이면 상태를 표시하고 중복 처리를 방지한다. 실패했을 때 입력을 보존하고 재시도할 위치를 알려준다. 결제 폼의 필드별 적용 조작은 총액이나 사용자가 확인해야 하는 변경에 맞춰 둔다.

## 감사

- 해당 화면의 핵심 과업을 정하고 처음 보이는 상태 및 모바일 폭에서 다음 행동의 버튼을 찾는다. 경쟁하는 버튼의 표시와 문구를 캡처한다.
- 키보드로 초점을 옮겨 `Enter`와 `Space`로 활성화한다. 아이콘 전용이나 토글은 접근성 트리에서 이름과 상태를 확인한다.
- 테스트 데이터에서 저장을 지연시키거나 실패시킨 뒤 연속 활성화와 재시도를 확인한다. 결과 횟수, 진행 표시, 오류 시 입력 보존 여부를 기록한다.

## 근거

- **실험** NN/g는 데스크톱 사용자 71명에게 클릭 가능성을 알리는 단서가 강한 화면과 약한 화면을 무작위로 제시했다. 단서가 약한 화면에서 목표 요소를 찾는 데 평균 22% 더 걸렸다. 여러 시각 단서를 함께 바꾼 탐색 과업의 수치다. [NN/g · Flat UI Elements Attract Less Attention and Cause Uncertainty](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/)
- **사용성 연구** Baymard의 결제 테스트에서는 한 단계에 별도 적용 버튼이 있으면 사용자가 단계 이동 버튼과 혼동하거나 적용을 건너뛰는 일이 있었다. 할인 코드와 계정 정보 편집은 사용자 기대가 달랐다. [Baymard · Checkout UX: Avoid Apply Buttons](https://baymard.com/research-articles/checkout-usability-apply-buttons)
- **현장 실험** 캠페인 등록 페이지에서 CTA 문구와 미디어 조합을 비교했다. 기존 버전의 등록률은 8.26%, 가장 높은 조합은 11.60%였다. 이미지와 문구를 조합한 결과다. [실험 담당자 Dan Siroker 원문](https://www.optimizely.com/field-notes/articles/how-obama-raised-60-million-by-running-a-simple-experiment)
- **설계 지침** GOV.UK는 버튼이 수행하는 일을 레이블에 쓰고 같은 화면에서 주 행동이 여럿처럼 보이는 구성을 피하도록 권한다. [GOV.UK · Button](https://design-system.service.gov.uk/components/button/)
