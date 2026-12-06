# Tooltip · Popover · 툴팁 · 팝오버

기존 요소의 짧은 설명에는 Tooltip을, 사용자가 열고 안에서 조작하거나 추가 내용을 읽는 레이어에는 Popover를 검토한다. 배경을 잠가야 하는 경우는 [Dialog](dialog.md)를 본다.

## 개발

- 핵심 행동 이름, 필수 입력 조건, 보이지 않으면 과업을 진행하기 어려운 설명은 화면에 직접 둔다. Tooltip은 기본 레이블을 보완하는 1–2문장 정도의 설명으로 사용한다.
- Tooltip은 포인터와 키보드 초점으로 열 수 있게 하고 초점은 트리거에 둔다. 터치에서는 설명을 직접 노출하거나 누를 수 있는 보조 조작부를 제공한다. Popover에는 목적에 맞는 패턴을 사용해 열림 상태와 닫기·초점 동작을 연결한다.
- 좁은 화면과 확대에서 글이나 조작부를 가리는지 확인한다. 마우스를 트리거에서 도움말로 옮겨도 사라지지 않게 하고, 필요한 경우 초점이나 포인터를 옮기지 않고 닫을 수 있게 한다.

## 감사

- 동일한 항목을 포인터, 키보드, 터치로 확인한다. 설명을 열고 읽거나 팝오버 조작을 완료할 수 있는지, 접근성 트리에서 트리거의 이름과 보조 설명을 확인한다.
- 화면 가장자리에서 열고 확대한다. 잘림, 핵심 조작부 가림, 트리거에서 본문으로 포인터를 옮길 때 닫히는 문제를 기록한다.
- 상호작용이 있는 팝오버를 열고 닫으며 키보드 이동과 초점 위치를 기록한다. 마우스 오버 전용 동작에 중요한 정보가 묶여 있는지도 확인한다.

## 근거

- **실험** Rey와 Diehl은 학생 111명이 동적 그래프를 읽을 때 노드 이름을 한꺼번에 보여주는 레이블과 가리킨 노드 이름만 표시하는 Tooltip을 비교했다. 레이블 조건의 이해도 성과가 더 좋았다. 교육용 그래프의 비교 과업이다. [Rey·Diehl · Controlling Presentation Speed, Labels, and Tooltips](https://doi.org/10.1027/1864-1105/a000021)
- **실험** Adnan 외는 시계열 시각화에서 Tooltip, 강조 표시, 조합, 상호작용 없음 조건을 비교했다. 일부 추세 탐지 과업에서 Tooltip이 사용 편의성 평가를 높였고, 영향은 그래프 표현과 과업에 따라 달랐다. [Adnan 외 · Investigating Time Series Visualisations](https://eprints.whiterose.ac.uk/103831/13/Investigating%20time%20series%20visualisations%20to%20improve%20the%20user%20experience.pdf)
- **실험** ToolClips 연구에서는 조작부에 붙인 짧은 영상과 텍스트 도움말로 익숙하지 않은 소프트웨어 과업을 수행하게 했다. 별도의 온라인 도움말 시스템을 사용한 조건보다 더 많은 과업을 완료했다. [Autodesk Research · ToolClips](https://www.research.autodesk.com/publications/toolclips-an-investigation-of-contextual-video-assistance-for-functionality-understanding/)
- **설계 지침** NN/g는 Tooltip에 추가 설명을 두고 필수 정보는 화면에 표시하는 방식을 권한다. 터치로 접근하는 팝업 팁과 데스크톱 Tooltip의 입력 차이도 설명한다. [NN/g · Tooltip Guidelines](https://www.nngroup.com/articles/tooltip-guidelines/)
- **표준** WCAG 2.2의 1.4.13은 포인터 오버 또는 초점으로 표시된 추가 콘텐츠에 닫기 가능, 포인터 진입 가능, 유지 요건을 적용한다. 브라우저가 제어하는 표시 등 예외와 닫기 요건 예외가 있다. [W3C · Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus)
