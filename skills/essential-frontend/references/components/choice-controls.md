# Checkbox·Radio·Switch · 복수·단일·켜기/끄기

## 개발

- 복수로 고르거나 각 항목을 독립 처리할 때는 체크박스, 하나만 고를 때는 라디오, 켜짐/꺼짐으로 설명되는 설정에는 스위치를 고려한다. 적용 시점이 즉시인지 폼 저장 이후인지 화면에서 일관되게 전달한다.
- 그룹 전체의 질문과 각 항목의 라벨을 연결한다. 스위치의 이름은 양쪽 상태에서 유지하고, 상태는 별도 값으로 전달한다. 상품 필터는 같은 항목군의 여러 값이 합집합인지, 서로 다른 항목군이 교집합인지 제품의 검색 규칙에 맞춰 드러낸다.
- 선택이 필수인지, 최종 선택이 없는 상태도 의미가 있는지 판단한다. 설정값은 실제 저장 상태와 맞추고 사용자의 결정을 받아야 하는 경우 선택 과정을 보인다.

## 감사

- 같은 그룹에서 제로·하나·여러 개를 선택한다. 선택 가능한 개수, 표시, 제출 데이터가 일치하는지 확인한다.
- 라벨 클릭·키보드 입력으로 조작하고 보조 기술에 전달되는 그룹 이름과 상태를 확인한다. 라디오에서 방향키 이동이 예상대로 되는지 살핀다.
- 즉시 실행형 설정과 저장형 설정을 각각 바꿔 새로고침한다. 서버 저장이 실패할 때 실제 상태와 화면 표시가 일치하고 복구 경로가 있는지 확인한다.

## 근거

- **실험** · Bargas-Avila 외의 106명 실험에서 복수 선택 체크박스는 목록 상자와 선택 수는 같았지만 초기 속도와 만족도가 높았다. 반복 사용 뒤 시간 차이는 사라졌다. [University of Basel · Multiple Selection Interface Elements](https://edoc.unibas.ch/entities/publication/f474397a-4be7-4ce7-b00e-d4636eafec9e)
- **실험** · 복수 선택 일괄 질문과 항목별 예·아니오 질문을 비교한 설문 실험 16개에서 항목별 질문의 긍정 선택 수와 응답 시간이 더 높았다. 설문 응답 방식에 대한 결과다. [Smyth 외 · Public Opinion Quarterly](https://academic.oup.com/poq/article-abstract/70/1/66/1891521)
- **사용성 연구** · Baymard 상품 필터 테스트에서 같은 필터 유형의 복수 값을 고를 수 없자 사용자가 원하는 여러 후보를 함께 보지 못했다. 연구는 실물 상품 탐색 맥락이다. [Baymard · Combining Filter Options](https://baymard.com/research-articles/allow-applying-of-multiple-filter-values)
- **설계 지침** · GOV.UK는 한 가지를 고르는 라디오 그룹과 질문·항목 라벨의 관계를 설명한다. [GOV.UK · Radios](https://design-system.service.gov.uk/components/radios/)
- **설계 지침** · APG는 스위치를 켜짐·꺼짐 값으로 모델링하고 상태를 바꿔도 라벨을 유지하도록 안내한다. [W3C APG · Switch Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/switch/)
