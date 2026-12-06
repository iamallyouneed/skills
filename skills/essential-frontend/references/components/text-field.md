# Text Field · 라벨과 입력

## 개발

- 입력값이 있는 상태에서도 보이는 라벨을 둔다. 형식 예시나 제한은 필요한 경우 보조 문구로 지속 표시한다. 여러 입력에 공통으로 적용되는 규칙은 과업을 시작하기 전에 보여준다.
- 예상 길이를 아는 짧은 값은 입력칸 폭으로도 힌트를 줄 수 있다. 좁은 화면과 긴 입력을 지원한다. 브라우저의 `type`, `inputmode`, `autocomplete`는 입력 의미에 맞춰 선택한다. 우편번호처럼 앞자리 0이나 문자를 허용해야 하는 식별자는 텍스트로 유지한다.
- 기입한 값은 사소한 입력 오류나 서버 재시도 시에도 보존한다. 검증 시점과 제출 오류는 [Inline Error](inline-error.md)를 참고한다.

## 감사

- 미입력, 입력 중, 자동완성 후, 오류 네 상태를 열어 라벨과 형식 예시가 필요한 순간 계속 보이는지 확인한다. 값을 지우지 않고 입력 목적을 알아볼 수 있는지 살핀다.
- 모바일에서 이메일, 전화번호, 우편번호 등 실제 값으로 입력해 키보드와 브라우저 제안이 맞는지 확인한다. 붙여넣기와 적절한 자동완성도 확인한다.
- 필드 라벨 클릭과 키보드 탐색을 비교하고 접근성 트리의 이름·설명을 확인한다. 서버 오류 후 돌아왔을 때 기입값 유지 여부를 확인한다.

## 근거

- **실험** · Seckler 외는 65명 대상 시선 추적 실험에서 기존 웹 폼과 20개 지침을 묶어 개선한 폼을 비교했다. 개선안은 작성 시간이 짧고 제출 시도가 적었으며 시선 움직임도 줄었다. 여러 변경을 적용한 결과다. [CHI · Designing Usable Web Forms](https://edoc.unibas.ch/server/api/core/bitstreams/a4d3ea7f-518a-4ca4-b13a-f799f6781740/content)
- **사용성 연구** · Baymard 모바일 테스트에서 placeholder가 라벨을 대신하는 입력칸은 입력 후 라벨이 사라져 사용자가 입력 목적을 다시 떠올리거나 값을 지우고 확인해야 하는 경우가 있었다. [Baymard · Never Use Inline Labels](https://baymard.com/research-articles/mobile-forms-avoid-inline-labels)
- **사용성 연구** · Baymard 모바일 결제 연구는 잘못된 터치 키보드로 문자를 입력하거나 키보드를 전환하는 마찰을 사례로 보여준다. 필요한 키의 종류와 실제 입력 화면을 함께 확인한다. [Baymard · Mobile Checkout](https://baymard.com/research-articles/mobile-checkout)
- **설계 지침** · GOV.UK는 지속 표시 라벨과 알려진 입력값 길이에 맞는 폭을 제안한다. 예시·힌트와 라벨을 지원하는 실제 컴포넌트 구현도 제공한다. [GOV.UK · Text Input](https://design-system.service.gov.uk/components/text-input/)
