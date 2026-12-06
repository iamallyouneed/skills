# Inline Error · 오류 발견과 복구

## 개발

- 형식 오류는 사용자가 값을 입력할 기회를 준 뒤 검사한다. 첫 검사 시점은 입력 완료나 포커스 이탈, 제출 등을 필드 성격에 맞춰 고른다. 이미 표시된 오류는 고쳤을 때 곧바로 해제한다.
- 오류는 해당 입력 근처에 표시하고 어떤 값이 왜 잘못됐는지, 어떻게 고칠 수 있는지 짧게 쓴다. 색에 더해 문구로 표시하고 오류와 필드를 프로그램적으로 연결한다.
- 긴 폼이 제출 실패하면 기입값을 유지한다. 여러 오류를 요약하는 경우 항목에서 각 입력으로 이동하게 하고, 전반적인 서버 실패는 폼 수준 상태로 알려준다.

## 감사

- 처음 들어간 필드, 오타 입력 직후, 필드 이탈, 제출, 오류 해결의 순서로 재현한다. 오류가 생기고 사라지는 정확한 시점을 기록한다.
- 화면 하단에서 제출 실패를 발생시킨 뒤 키보드로 오류 발견·필드 이동·수정·재제출을 끝낸다. 첫 오류로 이어지는 경로와 기존 입력값을 확인한다.
- 잘못된 필드가 여러 개인 경우와 서버에서 응답하지 않는 경우를 비교한다. 메시지만 읽고 고치는 방법을 알 수 있는지, 초점이 예상 위치에 있는지 확인한다.

## 근거

- **실험** · Wroblewski 팀의 제한된 가입 폼 실험에서 인라인 검증 조건은 제출 때 오류를 보여준 조건보다 성공률이 높고 완료 시간이 짧았다. 실험 과업은 기본 가입 폼이었고, 결과를 실제 가입 전환으로 환산할 수 없다. [A List Apart · Inline Validation in Web Forms](https://alistapart.com/article/inline-validation-in-web-forms/)
- **사용성 연구** · Baymard 테스트에서는 입력 시작 전 뜨는 오류가 혼란을 줬고, 참가자는 입력을 고친 뒤 남아 있는 오류를 다시 확인했다. 첫 검증과 재검증 시점을 구분할 근거다. [Baymard · Inline Form Validation](https://baymard.com/research-articles/inline-form-validation)
- **설계 지침** · GOV.UK 오류 요약은 첫 초점을 요약에 주고 항목에서 해당 입력으로 연결한다. 각 입력 옆 오류와 요약의 문구를 맞춘다. [GOV.UK · Error Summary](https://design-system.service.gov.uk/components/error-summary/)
- **표준** · 자동으로 발견한 입력 오류는 어떤 항목이 잘못됐는지와 오류 설명을 텍스트로 제공한다. [W3C · Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification)
