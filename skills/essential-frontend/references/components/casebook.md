# UI·UX·마케팅 기본 사례집

각 사례의 수치와 결과는 원문에 나온 조건에 해당한다. 적용 예시는 그 근거를 다른 화면이나 캠페인에서 활용하는 방법이다.

## UI 디테일

### 1. 겹친 모서리의 중심 맞추기

사방 간격이 같은 라운드 사각형의 경우, 안쪽 반경은 바깥 반경에서 두 요소 사이 간격을 뺀 값으로 잡는다. 바깥 반경 `24px`, 간격 `8px`이면 안쪽 반경은 `16px`이다. 이미지가 들어간 카드나 선택 영역이 들어간 툴바에서 모서리 사이의 간격을 일정하게 맞출 때 쓴다. [Apple WWDC · Design for spatial user interfaces](https://developer.apple.com/videos/play/wwdc2023/10076/?time=793)

### 2. 아이콘의 시각적 중심 맞추기

아이콘의 실루엣이나 시각적 무게 때문에 중심이나 높이가 다르게 느껴지면 내부 여백과 크기를 미세 조정한다. 재생 삼각형을 가운데에 놓은 뒤 눈으로 균형을 확인하거나, 툴바 아이콘을 같은 줄에 놓고 크기를 비교한다. [Apple HIG · Icons](https://developer.apple.com/design/human-interface-guidelines/icons)

### 3. 아이콘 크기와 클릭 영역 크기 조절하기

`16×16px` 아이콘을 `32×32px` 버튼 안에 배치할 수 있다. 웹의 WCAG 2.2 AA 포인터 대상 기준은 기본 `24×24 CSS px`이며, 작은 대상의 간격 등 예외 조건이 있다. 모바일의 닫기·더보기처럼 조작부가 밀집한 곳에서 실제 클릭 영역을 확인한다. [W3C · Understanding SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

### 4. 금액·수량 열을 오른쪽으로 정렬하기

금액이나 수량을 비교하는 표에서는 열을 오른쪽 정렬하고 폭이 같은 숫자 형태를 쓴다. 웹에서는 폰트가 지원하는 경우 `font-variant-numeric: tabular-nums`를 적용하면 자릿수 폭이 맞는다. 가격표, 정산 내역, 실시간 수치에 유용하다. [U.S. Web Design System · Table](https://designsystem.digital.gov/components/table/)

### 5. 제출 오류에서 입력칸으로 바로 연결하기

폼 제출 오류가 있으면 페이지 상단에 오류 요약을 띄우고 키보드 초점을 옮긴다. 요약의 각 오류를 잘못된 입력칸에 연결하고 입력칸 옆에도 같은 메시지를 보여준다. 배송·신청처럼 필드가 여러 개인 폼에 적용할 수 있다. [GOV.UK Design System · Error summary](https://design-system.service.gov.uk/components/error-summary/)

## UX 연구

### 6. 비회원 결제의 위치와 라벨

Baymard의 사용성 테스트에서 비회원 결제 옵션이 로그인 아래에 묻히거나 키보드에 가려지자 일부 참가자는 로그인이 필수라고 여겼다. 계정 선택 화면에서 `비회원으로 주문하기`를 명시적으로 제공하고, 참가자가 도움 없이 찾아 다음 단계로 넘어가는지 확인한다. [Baymard · Make Guest Checkout Prominent](https://baymard.com/research-articles/make-guest-checkout-prominent)

### 7. 입력 중 오류를 띄우는 시점

Baymard의 결제 폼 테스트에서 필드에 들어오자마자 뜨는 오류는 참가자를 당황하게 했고, 오류를 수정한 참가자는 메시지가 바로 사라지길 기대했다. 이메일 같은 형식 검사는 입력을 마치고 필드를 벗어났을 때 처음 실행하고, 오류가 뜬 뒤에는 값이 고쳐지면 바로 해제한다. [Baymard · Usability Testing of Inline Form Validation](https://baymard.com/research-articles/inline-form-validation)

### 8. 시각적 복잡성과 첫인상

Tuch 외 연구진은 첫 실험에서 실제 사이트 스크린샷 119장의 시각적 매력도를 평가하게 했다. 두 실험을 종합했을 때 덜 복잡하고 해당 유형에서 익숙한 구조의 화면이 더 매력적으로 평가됐다. 랜딩 페이지 첫인상을 테스트할 때 정보 배치를 고정하고 장식과 이미지 밀도를 비교할 수 있다. 측정 결과는 시각적 매력도다. [Google Research · 논문 원문](https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/)

### 9. 화면을 유지한 채 로딩 성능 개선하기

Rakuten 24는 랜딩 페이지 한 곳의 디자인과 기능을 고정하고 트래픽을 한 달간 절반씩 배정했다. Core Web Vitals를 개선한 버전은 해당 실험에서 전환율이 상대적으로 33.13% 높았다. 자체 랜딩에서 첫 화면 이미지나 로딩 방식을 바꾸고 실사용 성능과 구매·문의 완료를 함께 측정한다. [Rakuten 24 팀의 실험 보고](https://web.dev/case-studies/rakuten)

## 마케팅 실험

### 10. 레스토랑 메뉴의 가격 표기

코넬 연구진은 미국의 한 레스토랑 점심시간에 달러 기호가 붙은 가격, 숫자만 쓴 가격, 글자로 풀어 쓴 가격을 비교했다. 해당 레스토랑에서는 숫자만 있는 메뉴를 받은 손님의 지출이 두 비교군보다 높았다. 자기 메뉴에서 재현할 때는 실제 가격과 메뉴를 고정하고 가격 표기만 바꾼 뒤 1인당 지출을 비교한다. [Cornell · Effects of Menu-price Formats on Restaurant Checks](https://ecommons.cornell.edu/entities/publication/1ca7d603-ee0c-4721-9003-91ca4f87cfa2)

### 11. 검색 광고에 바로가기 링크 추가하기

Bing은 검색 광고에 견적이나 할인 안내로 바로 가는 링크를 추가했다. 초기 실험에서 매출은 늘었고 이용 지표와 로딩 성능은 악화됐다. 이후 상단 광고의 평균 노출 수를 줄인 조합에서 매출 개선과 이용 지표 영향 상쇄를 보고했다. 여러 목적지로 이어지는 광고라면 바로가기의 클릭·전환과 페이지 경험을 함께 측정한다. [Kohavi 외 · Controlled Experiments at Scale, Figure 1](https://exp-platform.com/Documents/2013%20controlledExperimentsAtScale.pdf#page=2)

### 12. 첫 방문자용 버튼과 사진 조합

오바마 캠페인은 랜딩에서 버튼 문구와 이미지·영상 조합을 실험했다. `Learn More`와 가족사진을 조합한 안의 이메일 등록률은 11.60%였고 기존 안은 8.26%였다. 두 변경을 함께 적용한 결과다. 서비스 랜딩에서 버튼만 검증하려면 사진을 고정하고 문의 완료까지 측정한다. [실험 담당자 Dan Siroker의 원문](https://www.optimizely.com/field-notes/articles/how-obama-raised-60-million-by-running-a-simple-experiment)

### 13. 장바구니 알림 발송 시간

무작위 현장 실험에서 장바구니 이탈 후 30분~1시간에 보낸 알림은 같은 시점의 미발송 그룹보다 구매율이 낮았고, 1~3일 뒤에 보낸 알림은 해당 시점의 미발송 그룹보다 구매율이 높았다. 발송 시점별 효과를 보려면 무작위로 빠른 발송, 늦은 발송, 미발송에 배정하고 동일한 관찰 기간의 구매율을 비교한다. [Journal of Marketing · The Double-Edged Effects of E-Commerce Cart Retargeting](https://journals.sagepub.com/doi/10.1177/0022242920959043)

### 14. 이메일 제목에 수신자 이름 넣기

Stanford·Chicago 연구진의 주요 무작위 실험에서 오픈율은 9.05%에서 10.80%, 영업 리드 비율은 0.39%에서 0.51%로 올랐다. 자체 이메일에서는 제목만 바꾸고 본문·오퍼·발송 시간을 고정한다. 판단 지표는 캠페인 목적에 따라 문의·신청·구매로 잡을 수 있다. [Marketing Science · Personalization in Email Marketing](https://pubsonline.informs.org/doi/10.1287/mksc.2017.1066)

### 15. 브랜드 검색 광고의 추가 효과

eBay의 대규모 현장 실험에서 브랜드 키워드 광고의 단기 추가 효과는 측정되지 않았다. 일반 키워드 광고는 신규·비정기 이용자에게서 구매 효과가 나타났다. 브랜드 키워드 광고의 효과를 알아보려면 노출 여부를 통제하고 전체 주문과 매출을 함께 비교한다. [Blake, Nosko, Tadelis · NBER 논문](https://www.nber.org/papers/w20171)
