# 제품의 시각 방향 · 테마와 구성

## 방향을 잡는 순서

1. **기존 재료부터**. 프로젝트의 `DESIGN.md`, 브랜드 토큰, 제약을 우선한다. 사용자·핵심 과업·사용할 수 있는 이미지나 실제 제품 화면·근거 있는 사실을 파악한다. 디자인을 시작할 조건이 갖춰져 있으면 바로 진행한다. 작은 단위의 작업에는 해당 요소의 스타일만 결정한다.
2. **정체성과 위계**. 새 화면에서는 제품의 특징을 한 줄로 쓰고, 어떤 느낌과 재료가 어울리는지 짧게 정한다. 첫 화면의 기억할 만한 한 지점은 제품 그 자체에서 고른다. 예를 들어 서비스 대시보드는 실제 차트나 핵심 행에서 색을 쓰고, 나머지 조작부는 계층이 잘 보이게 만든다. 임의 통계·고객 로고·추천사는 제공된 근거가 있을 때 쓴다.
3. **테마와 구성**. Hallmark의 테마는 타입·색·표면·이미지 처리의 출발점이다. 현재 프로젝트에서 방향이 이미 결정되어 있으면 그 시스템을 쓴다. 테마가 유용할 때는 후보를 몇 가지 보고 실제 콘텐츠와 과업에 맞는 하나만 연다. 섹션과 순서, 조작 중심은 사용자 과업과 가용 콘텐츠에서 결정한다. 직접 설계하는 경우에도 대비와 포커스, 반응형 검증은 동일하게 적용한다.

## 필요한 참조만 열기

- 랜딩 페이지의 구성은 [목표별 구조](../../vendor/hallmark/references/anatomy.md)에서 해당 과업, [레이아웃](../../vendor/hallmark/references/layout.md)에서 필요한 부분을 본다. 별도 컨셉을 잡을 때는 [Hallmark의 직접 설계](../../vendor/hallmark/references/direction.md)를 참고한다.
- 기존 브랜드를 해석할 때는 [브랜드 참조 절차](../../vendor/hallmark/references/brand-truth.md), 재사용할 디자인 계약을 문서화하는 요청에는 [`DESIGN.md` 가이드](../../vendor/hallmark/references/design-md.md)를 참고한다.
- 상세한 폼·피드백 동작은 [상호작용과 상태](../../vendor/hallmark/references/interaction-and-states.md), 반응형 배치에는 [반응형 가이드](../../vendor/hallmark/references/responsive.md)를 추가로 본다. [이미지 사용](../../vendor/hallmark/references/imagery.md)과 [타이포·표면·디테일](../../vendor/hallmark/references/craft.md)은 시각 재료가 실제로 필요한 경우 활용한다.

## 테마 도구

스킬 루트 기준 [카탈로그](../../vendor/hallmark/references/themes/index.json)에 Hallmark의 텍스트 테마 50개와 태그가 있다.

```text
node <skill-dir>/vendor/hallmark/scripts/theme.mjs deal --genre modern-minimal --prompt "<brief>"
node <skill-dir>/vendor/hallmark/scripts/theme.mjs draw --material product --job <job> --theme <slug>
```

선택한 `vendor/hallmark/references/themes/<slug>.md`를 읽는다. CLI가 출력한 `.jpg` 경로에 대응하는 테마 예시는 [Hallmark 갤러리](https://www.usehallmark.com/)에서 확인한다. 기존 프로젝트에 Hallmark의 CSS를 적용하려면 현재 토큰과 충돌을 확인하고, 테마 파일을 참고해 필요한 값만 사용하거나 새 프로젝트에서 `scaffold <slug> --dir <target>`을 활용한다. `scaffold`는 CSS를 쓰는 명령이다.

장르와 테마는 구현 지시의 일부다. 현장 실험이나 보편적 사용성 사실은 [컴포넌트별 근거](../components/index.md)와 실제 과업에서 확인한다.
