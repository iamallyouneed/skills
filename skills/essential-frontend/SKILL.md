---
name: essential-frontend
description: Build, refine, redesign, or audit user-facing frontend interfaces with product-specific visual direction, component UX evidence, and browser checks. Use for web apps, landing pages, dashboards, UI components, visual polish, responsive or accessibility issues, and UX audits. 프런트엔드 개발, 시각 개선, UI·UX 감사에 사용한다.
---

# Essential Frontend

제품이 해결하는 과업, 현재 화면, 관련 프로젝트 규칙을 확인한다. 요청의 작업 형태에 맞는 절차로 들어가고, UI의 판단 근거와 실제 렌더링 증거를 연결한다.

| 요청 | 실행 절차 |
|---|---|
| 새 화면·컴포넌트 개발, 기존 UI 동작 수정, 기능 추가 | [개발](references/workflows/build.md) |
| 시각 정리, 리스타일, 리디자인, AI 템플릿 느낌 개선 | [시각 개선](references/workflows/polish.md) |
| 화면·플로우 감사, 사용성·접근성·시각 문제 진단 | [감사](references/workflows/audit.md) |
| 컴포넌트별 UX 근거, A/B 사례, 링크의 주장 확인 | [근거 찾기](references/workflows/evidence.md) |

개발·개선·감사에서는 [컴포넌트 인덱스](references/components/index.md)에서 영향을 받는 카드만 읽는다. 여러 컴포넌트가 함께 나타나는 가입·결제·탐색은 첫 행동부터 완료·복구까지 한 흐름으로 확인한다. 개발과 감사를 모두 요청하면 각각의 결과를 보고하고, 순수 감사에서는 발견·재현·수정 방향을 전달한다.

## 작업 기준

1. 시작할 때 `AGENTS.md`, 프로젝트의 디자인 시스템과 토큰, 관련 컴포넌트와 실제 브라우저 화면을 살핀다. 기존 토큰·콘텐츠·데이터·경로·이벤트가 어느 과업을 지키는지 확인한다. 제공된 사실·이미지·수치는 출처와 연결한다.
2. 우선순위는 사용자 요청과 정상 동작, 적용되는 접근성 기준, 제품의 디자인 의도, 외형상 개선 순이다. 제품의 기존 디자인 계약을 적용하고, 새로운 화면은 필요할 때만 [방향·테마](references/workflows/direction.md)를 읽는다. 통상적인 빈칸은 근거 있는 가정으로 채우고, 제품 방향이나 작업 범위가 크게 바뀌는 때 사용자 판단을 구한다.
3. 검증은 가능한 경우 **실제 렌더 → 실제 과업 한 번 이상 → 결과 확인**까지 한다. 대상에 맞춰 좁은 폭, 변경된 반응형 경계 양쪽, 키보드, 필요한 상태를 본다. [검사 도구](references/workflows/tools.md)는 실행 가능한 수단을 고르는 데 활용한다.
4. 보고할 때 사용자 영향이 큰 문제부터 쓴다. 화면이나 코드에서 확인한 결함, 표준 기준, 시각 취향, 실험 가설의 근거 수준을 명시한다. 확인한 경로와 상태, 생략된 검증의 이유, 필요한 원문 링크를 해당 항목에 붙인다.

자료의 출처와 재배포 표기는 [제3자 출처](THIRD_PARTY.md)에 있다.
