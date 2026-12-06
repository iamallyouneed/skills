# Alert·Toast · 상태 메시지와 알림

## 개발

- 저장됨처럼 사용자가 방금 한 행동의 짧은 결과는 토스트나 근처 상태 메시지로 전달한다. 사용자가 읽고 조치해야 하는 오류나 경고는 영향을 받는 위치의 지속 메시지로 제안한다. 응답을 받아야 작업을 이어갈 수 있다면 [Dialog](dialog.md)를 고려한다.
- 중요도와 긴급도에 맞춰 알림 수준을 정한다. 초점을 이동시키지 않는 상태 변화는 적절한 라이브 영역으로 알리고, 나중에도 중요한 정보나 조작은 원래 화면이나 다시 열 수 있는 위치에 남긴다.
- 같은 이벤트의 연속 갱신은 합칠 수 있는지 검토하고, 동시 메시지의 화면 가림과 중복 안내를 확인한다. 입력 검증 오류는 [Inline Error](inline-error.md)를 참고한다.

## 감사

- 저장 성공, 저장 실패, 연결 재시도 상태를 각각 일으킨다. 원래 초점 위치, 메시지의 내용·지속 시간, 닫기 이후 다시 확인하는 경로를 기록한다.
- 키보드와 가능하면 스크린 리더로 메시지를 확인한다. 성공·진행 안내가 중복되거나 현재 작업을 끊는지, 중요 오류가 알림 이후에도 발견 가능한지 확인한다.
- 여러 상태를 빠르게 연속 발생시키고 좁은 화면으로 줄인다. 알림이 다음 버튼을 가리는지, 조치 링크가 필요한 만큼 남는지 살핀다.

## 근거

- **현장 실험** · Iqbal·Horvitz는 직장 Outlook 환경에서 알림을 쓰는 기간과 끈 기간의 상호작용을 관찰했다. 알림은 이메일 상황을 빠르게 파악하는 데 쓰였고, 알림이 없으면 일부 사용자는 직접 더 자주 확인했다. 데스크톱 이메일 알림의 필요성을 다룬 근거다. [CSCW · Notifications and Awareness](https://erichorvitz.com/shamsi_iqbal-eric_horvitz_cscw_2010.pdf)
- **실험** · Stothart 외의 주의 과제에서 전화 알림을 받는 것만으로도 과제 성능이 나빠졌다. 휴대전화 알림 실험이며, 페이지 내부 토스트보다 인터럽트가 강한 사례다. [Journal of Experimental Psychology · Attentional Cost of Receiving a Cell Phone Notification](https://carystothart.com/publications/attentional-cost-cell-phone-notification)
- **설계 지침** · NN/g는 요소 가까이의 상태 표시와 검증, 별도 이벤트의 통지를 목적별로 구분한다. 어떤 메시지를 더 눈에 띄게 만들지 판단할 때 참고한다. [NN/g · Indicators, Validations, and Notifications](https://www.nngroup.com/articles/indicators-validations-notifications/)
- **표준** · 초점 이동 없는 상태 메시지는 보조 기술이 역할·속성을 통해 발견할 수 있어야 한다. [W3C · Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages)
- **표준** · 사라진 메시지의 정보나 기능에 접근할 다른 경로가 없으면 소멸 시간이 사용 시간제한이 될 수 있다. 실제 화면에 2.2.1의 조건과 예외를 대조한다. [W3C · Timing Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable)
