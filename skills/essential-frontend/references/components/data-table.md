# Data Table · 데이터 표

행과 열에 의미가 있으며 값을 조회하거나 비교하는 표를 다룬다. 읽기 전용 표와 셀 안에서 여러 조작을 실행하는 데이터 그리드는 프로젝트의 키보드 모델에 따라 선택한다.

## 개발

- 기존 표 컴포넌트에서 열 헤더와 행 헤더를 의미에 맞게 연결하고 단위를 제목이나 헤더에 표시한다. 금액·수량처럼 비교하는 수치는 오른쪽으로 맞추고, 글꼴에 지원되면 폭이 일정한 숫자 형태를 활용한다.
- 정확한 값 조회에는 표가 적합하다. 패턴과 추세도 함께 봐야 한다면 표에 대응하는 시각화를 검토한다. 좁은 폭에서는 핵심 비교 열을 우선 노출하거나 가로 스크롤로 열의 대응 관계를 보존한다.
- 정렬 가능한 헤더에는 명확한 조작부를 두고, 현재 정렬 열과 방향을 시각적으로 표시하며 접근성 트리에도 반영한다. 화면 표시 문자열과 정렬에 쓰는 숫자·날짜 값을 구분한다.

## 감사

- 두 행의 수치를 비교하고 특정 값을 찾는다. 행·열 헤더, 단위, 결측값, 숨겨진 열이나 가로 스크롤 때문에 기준을 잃는 조건을 화면과 함께 기록한다.
- 금액·날짜·빈값이 섞인 테스트 데이터로 오름차순과 내림차순을 적용한다. 표시와 실제 순서가 일치하는지 확인하고 키보드 활성화 후 초점 및 정렬 상태 전달을 확인한다.
- 작은 화면과 확대 상태에서 필요한 열과 현재 행을 찾아본다. 가로 스크롤 중 헤더와 셀의 관계가 유지되고, 고정 헤더나 열이 다른 조작부를 가리지 않는지 확인한다.

## 근거

- **실험** 표와 막대그래프를 정확한 값 조회 및 값 사이 관계 확인 과업에서 비교했다. 표 조건은 값 조회 과업의 점수가 상대 관계 과업보다 높았고 그래프 조건은 반대 패턴을 보였다. 화면 형식 선택을 과업과 연결할 근거다. [Information & Management · Efficacy of Tables versus Bar Graphs](https://www.sciencedirect.com/science/article/pii/037872069290053I)
- **실험** 표와 그래프로 데이터 사이 관계를 판단하는 과업을 비교한 연구에서 그래프는 평균적으로 효율이 높았지만 세부 과업에 따른 성과 차이도 더 컸다. 판단하려는 관계의 유형에 따라 효과가 달랐다. [Frontiers in Psychology · Flexibility in Data Interpretation](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2013.00980/full)
- **사용성 연구** NN/g의 탐색 과업 조사에서 참가자가 신용카드를 비교할 때 동일 속성을 나란히 보여주는 표를 유용하게 평가한 사례가 있었다. 한 참가자의 신용카드 탐색에서 확인한 정성 사례다. [NN/g · Different Information-Seeking Tasks](https://www.nngroup.com/articles/information-seeking-expectations/)
- **설계 지침** USWDS는 금액·수량의 오른쪽 정렬, 좁은 화면에서의 스택·스크롤, 표시와 분리된 정렬 값에 대한 예시를 제공한다. [USWDS · Table](https://designsystem.digital.gov/components/table/)
- **설계 지침** W3C APG는 표 헤더에 정렬 버튼을 두고 현재 정렬된 열의 헤더에 정렬 상태를 전달하는 예시를 제공한다. [W3C APG · Sortable Table](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/)
