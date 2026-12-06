# Select·Combobox · 목록에서 한 항목 선택

## 개발

- 적은 후보를 서로 비교하는 일이 중요하면 라디오처럼 동시에 보이는 방식을 우선 검토한다. 값이 정해진 단일 선택은 기존 네이티브 select를 우선 확인하고, 큰 목록에서 이름을 입력해 찾는 과업에는 검색 가능한 combobox를 고려한다.
- 장소·직원·상품처럼 규모가 큰 목록에는 자주 찾는 이름, 동의어, 안정적인 정렬과 빈 결과 상태를 마련한다. 제출 가능한 값만 고르는 입력과 자유로운 문구도 받는 입력을 구별한다.
- 사용자 정의 combobox는 키보드 탐색, 선택과 탐색 상태, 닫기와 복귀, 선택값의 전달을 제공한다. 기본값을 둘 때는 제품 규칙과 지난 선택의 근거를 확인한다.

## 감사

- 짧은 목록과 긴 목록에서 각각 흔한 항목·드문 항목을 찾는다. 모바일에서 선택값과 제목을 보면서 목록을 다룰 수 있는지 확인한다.
- `Tab`, 방향키, `Enter`, `Escape`만으로 열기·탐색·확정·취소를 반복한다. 리스트를 탐색하던 값이 확정 전 폼을 변경하는지, `Escape` 이후 원래 값이 복원되는지 확인한다.
- 직접 입력 가능 여부와 일치하는 값·일치하지 않는 값·결과 없음 상태를 확인한다. 비동기 결과가 갱신되는 동안 초점과 선택값이 예측 가능하게 유지되는지 살핀다.

## 근거

- **사용성 연구** · Baymard 결제 테스트에서는 대안이 너무 많은 목록은 빠르게 훑기 어려웠고, 선택지가 아주 적은 목록은 메뉴를 열어야 하는 추가 조작을 만들었다. 테스트 맥락은 주로 상품과 결제 입력이다. [Baymard · Drop-Down Usability](https://baymard.com/research-articles/drop-down-usability)
- **실험** · Bargas-Avila 외의 106명 복수 선택 실험에서 체크박스는 같은 수의 선택을 하면서 초기 속도와 만족도가 높았다. 반복 뒤 속도 차이가 사라졌다. 소수 항목을 펼쳐 둘 때 참고할 만한 복수 선택 과업의 근거다. [University of Basel · Multiple Selection Interface Elements](https://edoc.unibas.ch/entities/publication/f474397a-4be7-4ce7-b00e-d4636eafec9e)
- **설계 지침** · NN/g는 적당한 수의 고정 선택지, 폼에서 부차적인 선택, 대안의 핵심 비교 필요성을 구분해 드롭다운 채택을 판단한다. [NN/g · Does Your Form Really Need a Dropdown List?](https://www.nngroup.com/articles/dropdown-list/)
- **설계 지침** · APG는 입력을 받는 combobox와 선택 전용 변형의 팝업, 값, 키보드 동작을 설명한다. [W3C APG · Combobox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)
