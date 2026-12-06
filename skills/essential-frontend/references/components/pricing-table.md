# 요금제 비교 · 플랜, 결제 주기, 총액

## 개발

- 플랜별 가격의 단위·기간·결제 주기를 동일한 위치에 둔다. 월 환산을 보여주면 실제 결제 금액과 주기를 함께 보인다. 필수 수수료나 비용 차이를 비교 단계에서 이해할 수 있게 한다.
- 기능명, 한도, 플랜별 지원 여부를 같은 행과 같은 표현으로 배치한다. 긴 표에서는 플랜 이름과 현재 결제 주기를 놓치지 않는 구성인지 확인한다. 작은 화면에서는 세로 카드와 차이 중심 비교를 과업에 맞춰 선택한다.
- 추천에는 적용되는 사용자 유형이나 플랜 차이를 함께 보인다. 비교표의 조작과 구조는 [Data Table](data-table.md), 클릭 이후 퍼널은 [Button](button.md)을 참고한다.

## 감사

- 월간과 연간을 전환하고 각 플랜을 골라 결제 직전까지 간다. 비교 화면의 예상 총액과 결제 금액을 각각 기록한다.
- 주어진 요구에 맞는 최저 비용 플랜을 찾는다. 동일한 기능의 제한이나 배제 항목을 가로·세로로 추적할 수 있는지 좁은 화면에서도 확인한다.
- 실험 시 가입 클릭 외에 결제 완료, 선택한 플랜의 적합성, 가격 관련 이탈·오류를 확인한다. 할인이나 주기 변경을 함께 실험할 경우 변화의 단위를 명확히 기록한다.

## 근거

- **사용성 연구** · Baymard 비교표 테스트에서는 스크롤 시 상품명과 가격이 사라질 때 참가자들이 열의 대상을 확인하러 되돌아갔다. 고정 열 제목은 스크롤 중 비교에 도움이 됐다. 상품 사양표의 관찰이므로 구독 요금제에는 적용 가설로 쓴다. [Baymard · Comparison Feature for Scanning](https://baymard.com/research-articles/user-friendly-comparison-tools)
- **현장 실험** · StubHub가 티켓 수수료를 탐색 초기에 공개하자 뒤에 공개한 조건보다 구매 수와 구매 티켓의 가격대가 낮았다. 티켓 거래 사이트에서 비용 노출 시점의 행동 효과를 측정한 결과다. [Blake 외 · Price Salience and Product Choice](https://faculty.haas.berkeley.edu/stadelis/AIP.pdf)
- **메타분석** · 선택 과부하 연구의 63개 조건을 종합했을 때 평균 효과는 거의 0이었고 조건별 편차가 컸다. 옵션 수를 줄이는 결정을 화면에 그대로 적용할 때는 판단을 유보할 근거다. [Scheibehenne 외 · Journal of Consumer Research](https://bear.warrington.ufl.edu/brenner/mar7588/Papers/scheibehenne-jcr2010.pdf)
- **메타분석** · Chernev 외는 연구 53개의 효과 추정 99개에서 선택지 복잡성, 과업 난도, 선호 불확실성, 결정 목표에 따라 선택 과부하가 달라짐을 보고했다. 요금제에서는 항목 수와 비교 난도를 따로 다룬다. [Chernev 외 · Journal of Consumer Psychology](https://chernev.com/wp-content/uploads/2017/02/ChoiceOverload_JCP_2015.pdf)
