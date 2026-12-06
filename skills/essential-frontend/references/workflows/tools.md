# 프런트엔드 검사와 캡처

`<skill-dir>`은 이 스킬 폴더의 절대 경로다. 상대 대상을 쓰는 경우 현재 디렉터리는 검사 대상 프로젝트에 둔다. 외부 패키지와 브라우저는 프로젝트나 실행 환경에 설치된 것을 우선한다.

## Hallmark 검사

```text
node <skill-dir>/vendor/hallmark/scripts/sloplint.mjs <target> --scope app --json
node <skill-dir>/vendor/hallmark/scripts/sloplint.mjs <target> --scope app --render --json
```

`--scope`는 `app`, `component`, `page` 중 대상에 맞춘다. 필요하면 `--url <개발 서버의 특정 URL>`로 동적 페이지를 포함한다. 정적 검사는 Node로 실행한다. 이 버전의 렌더 모드는 Puppeteer와 Chrome/Chromium을 사용한다. 별도 위치의 패키지와 브라우저는 `HALLMARK_PUPPETEER`(패키지를 찾을 루트)와 `CHROME_PATH`로 지정할 수 있다. 결과의 `summary.render`를 읽어 실제 실행 여부를 확인한다. [Hallmark 규칙표](../../vendor/hallmark/references/gates.md)에서 문구, 마크업, 렌더 규칙의 뜻을 확인한다. Hallmark 자체 스타일 규칙과 표준·실제 과업의 증거는 각자의 근거로 기록한다.

리디자인 시 기존 연결을 구조적으로 비교할 필요가 있으면 수정 전 `--before`, 수정 뒤 동일한 대상으로 `--kept`를 쓴다. 두 플래그는 각각 실행한다. 기록과 렌더 캡처는 `.hallmark/`에 들어간다. 감사만 할 때 렌더 캡처가 필요하면 임시 폴더에서 실행하거나 프로젝트 밖에 저장하는 브라우저 도구를 쓴다. 이 비교 이후 글 쓰기·등록처럼 유지해야 하는 실제 사용자 과업도 실행한다.

## 실제 CSS 경계 캡처

```text
node <skill-dir>/scripts/check-layout.mjs <local-html-or-url> <capture-directory> [extra-width ...]
```

브라우저에서 읽을 수 있는 `@media`의 폭 조건을 찾고 기본 폭에 `경계−1`, `경계`, `경계+1`을 더한다. 결과는 뷰포트별 스크린샷, 가로 넘침과 페이지 예외를 적은 `report.json`이다. 의미 있는 동작을 거친 상태나 다른 경로는 해당 화면에서 실제 브라우저 도구로 확인한다. 캡처에서 요소 겹침·잘림·대비를 확인한다. 교차 출처 스타일시트처럼 읽을 수 없는 규칙이나 컨테이너 쿼리의 경우 필요한 폭을 추가 인수로 준다.

이 보조 스크립트는 Playwright를 사용한다. 프로젝트에 설치된 `playwright` 또는 `playwright-core`를 자동으로 찾는다. 별도 번들이 있으면 `ESSENTIAL_PLAYWRIGHT`에 패키지 경로를 지정할 수 있다. 필요하면 `CHROME_PATH`에 브라우저 실행 파일을 지정한다.

## Unslop 스냅샷과 전후 영상

```text
node <skill-dir>/vendor/unslop/scripts/snapshot.mjs <source> <scratch>/original.html
node <skill-dir>/scripts/render-story.mjs <scratch>/story.html <scratch>/before-after.mp4
```

기존 소스가 없는 공개 웹 화면이나 사용자가 제공한 로컬 페이지의 시각 참고에는 스냅샷을 쓰고, 동작은 원래 화면에서 검증한다. 스냅샷은 아직 파일이 없는 임시 경로에 HTML 사본과 당시 화면 이미지를 만든다. `--dark` 또는 `--light`로 색상 모드를 선택할 수 있다. 영상은 별도 임시 폴더에 스토리와 결과 경로를 함께 두고 만든다. 스냅샷과 영상은 Playwright가 필요하고 MP4에는 FFmpeg가 필요하다. 직접 작성한 텍스트·미디어와 변경을 허가받은 화면을 사용한다. [Unslop 원본 및 영상 형식](https://github.com/heydamir/unslop/blob/620163eedb3529d9cd23a3994ed8d287d06f760d/skills/unslop/SKILL.md#story-video)
