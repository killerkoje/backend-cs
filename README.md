# 백엔드 CS 학습 기록

요청 한 건이 컴퓨터 안에서 어떻게 실행되는지부터 시작해 시스템 설계의 근거를 설명하는 연습을 한다.

## 학습 순서

1. 컴퓨터 구조 · [01. CPU는 덧셈을 어떻게 할까?](01-computer-architecture/part-1-cpu/01-cpu.md)
2. 운영체제
3. 동시성과 병렬성
4. 네트워크
5. Node.js 런타임
6. 자료구조와 알고리즘
7. 데이터베이스
8. 성능 공학
9. 소프트웨어 아키텍처
10. 분산 시스템
11. Docker와 Kubernetes
12. 시스템 디자인

매 수업은 이론 → 직접 구현 → 실험 → 결과 분석 → 면접 꼬리 질문 순으로 진행한다.

## 컴퓨터 구조 · 이론 1~11강 및 종합 테스트

강의 번호는 학습 순서이고 PART는 종합 테스트 영역이다. 각 폴더의 README에 개념과 문제를 정리했다.

| 영역 | 수업 | 종합 테스트 |
| --- | --- | --- |
| [PART 1 · CPU와 메모리](01-computer-architecture/part-1-cpu/README.md) | 1~2강, 9강 · 코어, 메모리 계층, 클럭과 IPC | Q1~4 · 첫 채점 11.5/20 |
| [PART 2 · CPU 캐시](01-computer-architecture/part-2-cache/README.md) | 3~7강 · 지역성, 교체, 쓰기, 일관성 | Q5~9 · 첫 채점 15.5/25 |
| [PART 3 · 네트워크 및 용량 산정](01-computer-architecture/part-3-capacity/README.md) | 8강 · 비트와 바이트, 대역폭, 저장 용량 | Q10~12 · 다음 풀이, 20점 |
| [PART 4 · 인터럽트와 DMA](01-computer-architecture/part-4-io/README.md) | 10~11강 · 폴링, 인터럽트, 리눅스 NAPI, DMA 데이터 전송 | Q13~14 · 미응시, 15점 |
| [PART 5 · 실무 아키텍처](01-computer-architecture/part-5-design/README.md) | 종합 적용 · 병목 분석과 설계 선택 | Q15 · 미응시, 20점 |

**다음 학습** · [PART 3 문제 풀기](01-computer-architecture/part-3-capacity/test.md) → PART 4~5 → 취약 개념 복습과 종합 실습 → 운영체제

백엔드 설계에 필요한 원리를 우선한다. 각 설계 선택에 대해 필요한 이유, 동작 방식, 적용 조건, 비용을 설명하고 AI가 제안한 수치와 가정을 직접 검산한다.
