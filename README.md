# 백엔드 CS 학습 기록

![예매 요청 한 건으로 보는 백엔드 구조](images/overview.png)

요청 한 건이 컴퓨터 안에서 어떻게 실행되는지부터 시작해 시스템 설계의 근거를 설명하는 연습을 한다.

## 학습 순서

1. [컴퓨터 구조](01-computer-architecture/README.md) · [01. CPU는 덧셈을 어떻게 할까?](01-computer-architecture/part-1-cpu/01-cpu.md)
2. [운영체제 · 1~13강](02-operating-system/README.md)
3. [동시성과 병렬성 · 1~10강](03-concurrency/README.md)
4. [네트워크 · 1~14강 완료](04-network/README.md)
5. [Node.js 런타임 · 1강 이론 완료](05-nodejs-runtime/README.md)
6. [자료구조와 알고리즘 · 1~7강 이론 완료, 종합 복습 10문제 완료](06-data-structures/README.md)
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
| [PART 3 · 네트워크 및 용량 산정](01-computer-architecture/part-3-capacity/README.md) | 8강 · 비트와 바이트, 대역폭, 저장 용량 | Q10~12 · 13.5/20 |
| [PART 4 · 인터럽트와 DMA](01-computer-architecture/part-4-io/README.md) | 10~11강 · 폴링, 인터럽트, 리눅스 NAPI, DMA 데이터 전송 | Q13~14 · 10.5/15 |
| [PART 5 · 실무 아키텍처](01-computer-architecture/part-5-design/README.md) | 종합 적용 · 병목 분석과 설계 선택 | Q15 · 13.5/20 |

[종합 테스트 결과 및 실습 4개](01-computer-architecture/review.md) · 기록 점수 64.5/100

## 운영체제 · 이론 1~13강 완료

| 영역 | 학습 내용 |
| --- | --- |
| [PART 1 · 실행과 스케줄링](02-operating-system/part-1-process/README.md) | 1~5강 · 커널, 프로세스, 스레드, 컨텍스트 스위칭, 스케줄링 |
| [PART 2 · 메모리 관리](02-operating-system/part-2-memory/README.md) | 6~8강 · 스택과 힙, GC, 가상 메모리, 페이징과 스왑 |
| [PART 3 · 입출력](02-operating-system/part-3-io/README.md) | 9~12강 · 시스템 콜, FD, 블로킹, I/O 다중화와 libuv |
| [PART 4 · 프로세스 간 통신](02-operating-system/part-4-ipc/README.md) | 13강 · IPC, 소켓, 공유 메모리, 메시지 큐 |

[운영체제 종합 테스트와 실습 4개 완료](02-operating-system/README.md)

## 동시성과 병렬성 · 1~10강 완료

| 영역 | 학습 내용 |
| --- | --- |
| [PART 1 · 동시 실행과 재고](03-concurrency/part-1-basics/README.md) | 1~2강 · 동시성, 병렬성, 경쟁 상태, 원자적 UPDATE |
| [PART 2 · 잠금과 허용량](03-concurrency/part-2-locks/README.md) | 3~6강 · Mutex, 분산 락, 세마포어, 데드락, 낙관적·비관적 락 |
| [PART 3 · 비동기 실행과 풀](03-concurrency/part-3-runtime/README.md) | 7~8강 · 이벤트 루프, Worker Thread, DB 연결 예산 |
| [PART 4 · 중복 요청 방지](03-concurrency/part-4-idempotency/README.md) | 9강 · 멱등성 키, 처리 상태와 재시도 |

[10강 · 쿠폰 발급과 예매 설계 실습, 종합 테스트 복습](03-concurrency/README.md)

## 네트워크 · 1~14강 완료

[네트워크 강의별 목차와 복습](04-network/README.md) · [14강 장애 분석 6문제와 복습](04-network/part-14-architecture/README.md)

백엔드 설계에 필요한 원리를 우선한다. 각 설계 선택에 대해 필요한 이유, 동작 방식, 적용 조건, 비용을 설명하고 AI가 제안한 수치와 가정을 직접 검산한다.

## Node.js 런타임 · 1강 이론 완료

[1강 · DB 요청 100건으로 보는 비동기 처리](05-nodejs-runtime/part-1-runtime/README.md) · [종합 문제 10개와 복습](05-nodejs-runtime/review.md)

## 자료구조와 알고리즘 · 1~7강 이론 완료, 종합 복습 10문제 완료

[강의별 목차](06-data-structures/README.md) · [5강 균형 트리와 DB 인덱스](06-data-structures/part-5-balanced-trees/README.md) · [6강 그래프와 최단 경로](06-data-structures/part-6-graph/README.md) · [7강 정렬 알고리즘](06-data-structures/part-7-sorting/README.md) · [종합 복습](06-data-structures/review.md)
