# Navbar · 전역 탐색

## 개발

- 먼저 사용자가 자주 이동하는 목적지를 파악한다. 여유 있는 화면에서는 핵심 항목을 드러내고, 작은 화면에서는 중요 항목을 남겨 보조 메뉴를 접을 수 있다. 상위 항목의 라벨은 목적지에서 실제로 쓰는 이름과 맞춘다.
- 현재 위치의 표시와 메뉴의 열림 표시는 각각 유지한다. 사이트 탐색은 링크, 접고 펼치는 트리거는 버튼으로 구현한다. 홈으로 돌아가는 로고는 클릭과 키보드로 접근할 수 있게 한다.
- 고정 헤더는 계속 접근해야 할 탐색이나 대시보드 도구가 있을 때 고려한다. 다른 고정 요소·앵커·포커스와 겹치는지 좁은 폭에서 확인한다.

## 감사

- 상세 페이지에서 홈 복귀와 핵심 메뉴 찾기를 데스크톱·모바일 각각 수행한다. 메뉴의 노출 여부, 최초 클릭 대상, 추가 클릭, 잘못 들어간 목적지를 기록한다.
- 키보드만으로 메뉴 열기·이동·닫기를 실행한다. 열린 상태가 전달되는지, 닫을 때 초점이 논리적 위치로 돌아오는지, 터치에서도 같은 목적지에 접근하는지 확인한다.
- 고정 헤더가 있는 상태에서 긴 페이지를 `Tab`으로 순회하고 내부 앵커로 이동한다. 초점이 간 요소가 헤더나 배너에 완전히 가려진 화면을 캡처한다.

## 근거

- **사용성 연구** · NN/g의 179명·6개 사이트 과업에서 데스크톱 메뉴 사용은 숨김형 27%, 노출형 48%, 혼합형 50%였다. 모바일에서는 숨김형 57%, 혼합형 86%였다. 연구에 쓰인 사이트에서의 메뉴 사용 빈도다. [NN/g · Hamburger Menus](https://www.nngroup.com/articles/hamburger-menus/)
- **사용성 연구** · 화면 속 햄버거 아이콘의 기능을 추측하는 후속 연구에서는 표준 모양과 예상 위치에서 대체로 메뉴로 인식했다. 측정한 것은 아이콘 인식이며, 실제 탐색 과업은 별도다. [NN/g · Hamburger-Menu Icon Recognizability](https://www.nngroup.com/articles/hamburger-menu-icon-recognizability/)
- **사용성 연구** · 50명이 사이트에서 홈으로 돌아가는 과업을 수행했다. 왼쪽 로고가 있는 사이트에서 한 번의 클릭으로 홈에 도달할 가능성이 중앙 로고 사이트보다 높았다. 실제 여러 사이트를 비교한 과업이다. [NN/g · Centered Logos](https://www.nngroup.com/articles/centered-logos/)
- **설계 지침** · 고정 헤더는 계속 필요한 기능에 접근할 수 있게 하되, 화면을 과도하게 차지하거나 읽기를 방해하는 동작을 줄인다. [NN/g · Sticky Headers](https://www.nngroup.com/articles/sticky-headers/)
- **설계 지침** · 접히는 사이트 탐색 예제는 이름이 있는 버튼과 `aria-expanded`로 열림을 표시한다. `Enter` 또는 `Space`로 열고, 열린 목록 안에서 `Escape`를 누르면 닫히고 해당 버튼으로 초점이 돌아온다. [W3C APG · Disclosure Navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)
- **표준** · WCAG 2.2 AA의 초점 가림 최소 기준은 제작자가 배치한 요소가 현재 키보드 초점 요소를 완전히 가리지 않도록 요구한다. [W3C · Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum)
