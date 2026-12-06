# Link · 링크

페이지, 문서, 같은 페이지의 위치 등 목적지로 이동하는 요소를 다룬다. 저장이나 토글처럼 현재 상태를 바꾸는 요소는 [Button](button.md)을 본다.

## 개발

- 기존 디자인 시스템의 링크 색상과 초점 스타일을 사용한다. 웹에서는 목적지가 있는 `a[href]`로 구현하고 본문 링크는 밑줄 같은 시각 단서로 주변 문장과 구분한다.
- 링크 문구의 앞부분에 목적지나 결과를 둔다. 반복되는 `자세히 보기`에는 해당 카드나 제품을 식별할 수 있는 링크 이름을 제공한다. PDF나 새 창처럼 목적지가 사용자의 예상과 다르면 콘텐츠 형식이나 동작을 알린다.
- 검색 결과나 문서 목록에서 이미 읽은 항목을 식별하는 과업이 중요하면 방문 상태의 표현을 검토한다. 고정된 탭·메뉴의 현재 위치 표시는 별도로 유지한다.

## 감사

- 첫 방문에서 본문 링크를 찾고 키보드로 이동해 초점과 실제 목적지를 확인한다. 동일한 문구 또는 링크처럼 보이는 일반 텍스트가 있으면 위치와 화면을 기록한다.
- 접근성 트리에서 같은 문구의 링크들을 확인하고 이름 및 프로그램으로 연결된 문맥으로 목적지를 구분할 수 있는지 점검한다.
- 링크를 열고 돌아온 뒤 같은 목록에서 이전 항목을 식별할 수 있는지 확인한다. 파일 열기나 새 창처럼 문맥이 바뀌는 경우에는 안내 문구와 실제 동작을 함께 확인한다.

## 근거

- **실험** NN/g는 참가자 80명에게 영어 링크의 앞 11자만 제시하고 과업에 맞는 항목을 고르게 했다. 목적지를 직접 드러낸 `Gift Cards`처럼 유용한 정보로 시작하는 문구가 좋은 성과를 냈다. 11자는 영어 링크를 잘라 제시한 실험 조건이다. [NN/g · First 2 Words](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/)
- **사용성 연구** NN/g는 방문했거나 방문하지 않은 링크의 구분이 없는 탐색에서 동일 페이지를 반복해서 여는 등의 문제를 보고했다. 여러 테스트에서 얻은 정성적 관찰이다. [NN/g · Change the Color of Visited Links](https://www.nngroup.com/articles/change-the-color-of-visited-links/)
- **실험** NN/g의 시선추적 실험은 일반 텍스트처럼 보이는 링크 등 약한 클릭 단서를 사용한 화면에서 목표 요소 탐색 부담이 커졌다고 보고했다. 화면의 여러 클릭 단서를 함께 바꾼 비교다. [NN/g · Flat UI Elements Attract Less Attention and Cause Uncertainty](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/)
- **표준** WCAG 2.2의 2.4.4는 링크 텍스트 또는 프로그램으로 파악할 수 있는 문맥을 통해 링크 목적을 결정할 수 있도록 요구한다. 일반 사용자에게 목적지가 모호한 경우에는 예외가 있다. [W3C · Link Purpose in Context](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)
