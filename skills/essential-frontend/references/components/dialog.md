# Dialog · 모달 · 다이얼로그

현재 화면 위에서 질문하거나 작업하는 레이어를 다룬다. Drawer나 Sheet도 배경을 잠그는 동작을 할 때 같은 모달 요건을 적용한다.

## 개발

- 현재 작업에서 반드시 답이 필요한 결정에 모달을 사용한다. 사용자가 배경을 계속 보거나 조작해야 한다면 비모달 패널을, 결과를 알리기만 한다면 기존 인라인·상태 알림 패턴을 검토한다.
- 프로젝트의 대화상자 구현을 사용하고 제목·초기 초점·닫기 동작을 설계한다. 모달이 열린 동안 배경을 비활성화하고 탭 순서를 내부에 둔다. 닫히면 트리거로 초점을 돌려주고, 트리거가 제거되었으면 과업의 다음 위치로 보낸다.
- 취소와 확인 결과를 구분하고 복구하기 어려운 변경은 무엇이 바뀌는지 설명한다. 긴 내용은 좁은 화면에서 스크롤할 수 있게 하고 제목과 작업 버튼을 찾을 수 있도록 배치한다.

## 감사

- 키보드로 대화상자를 열어 접근성 이름, 초기 초점, `Tab`과 `Shift+Tab`의 이동 범위를 확인한다. 닫기 버튼과 `Escape`를 각각 시험해 초점 복귀 위치를 기록한다.
- 작은 화면에서 내용이 길거나 키보드가 열린 조건으로 실행한다. 시작 내용, 오류 메시지, 닫기·확인 조작부에 접근할 수 있는지 영상 또는 화면으로 남긴다.
- 실제 과업에서 레이어가 뜨는 시점과 반복 노출을 확인한다. 취소 시 입력이 보존되는지 확인하고, 파괴적인 확인은 테스트 데이터에서만 실행한다.

## 근거

- **사용성 연구** NN/g는 연달아 나타난 팝업 때문에 참가자가 모바일 웹 과업을 중단한 사례를 보고했다. 사용성 테스트에서 관찰한 정성 사례다. [NN/g · Popups: 10 Problematic Trends and Alternatives](https://www.nngroup.com/articles/popups/)
- **관찰 연구** Google+ 팀이 모바일 웹의 앱 다운로드 전면 화면을 작은 배너로 바꾼 뒤 모바일 웹 일일 활성 사용자가 17% 늘었다고 공개했다. 앱 설치 안내를 바꾼 한 서비스의 전후 보고다. [Google Search Central · App Download Interstitials](https://developers.google.com/search/blog/2015/07/google-case-study-on-app-download-interstitials)
- **실험** Anderson 외는 반복된 보안 경고에 대한 습관화를 뇌영상과 마우스 추적 실험에서 관찰했다. 연구 조건은 반복 노출되는 보안 경고다. [Anderson 외 · Why Do People Ignore Security Warnings?](https://neurosecurity.net/media/Anderson_et_al._CHI_2015.pdf)
- **설계 지침** W3C APG 모달 패턴은 이름, 초점의 진입·순환·복귀, 닫기 조작, 배경 비활성화와 상황별 초기 초점 배치를 설명한다. [W3C APG · Modal Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
