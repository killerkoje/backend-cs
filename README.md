# 백엔드 CS 학습 기록

요청 한 건이 컴퓨터 안에서 어떻게 실행되는지부터 시작해 시스템 설계의 근거를 설명하는 연습을 한다.

## 학습 순서

1. 컴퓨터 구조 · [01. CPU는 덧셈을 어떻게 할까?](01-computer-architecture/01-cpu.md)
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

## 컴퓨터 구조 학습 노트

| 순서 | 핵심 질문 | 복습할 내용 |
| --- | --- | --- |
| 1강 | [CPU는 덧셈을 어떻게 할까?](01-computer-architecture/01-cpu.md) | 명령어 실행과 [CPU 모형 실습](01-computer-architecture/cpu.js) |
| 1강 보충 | [CPU 100%와 RAM 100%는 어떻게 다를까?](01-computer-architecture/01-cores.md) | 사용률, 코어, 병렬 처리, 프로파일링 |
| 2강 | [왜 저장 공간을 여러 계층으로 나눌까?](01-computer-architecture/02-memory.md) | 레지스터, 캐시, RAM, SSD |
| 3강 | [캐시 적중률이 높으면 얼마나 빨라질까?](01-computer-architecture/03-cache.md) | 적중과 미스, 평균 접근 시간 |
| 4강 | [왜 요청하지 않은 데이터까지 가져올까?](01-computer-architecture/04-locality.md) | 시간 지역성, 공간 지역성, 캐시 라인 |
| 5강 | [캐시가 가득 차면 어떤 라인을 내보낼까?](01-computer-architecture/05-replacement.md) | FIFO, LRU, LFU, Random |
| 6강 | [수정한 값을 언제 하위 메모리에 기록할까?](01-computer-architecture/06-write-policy.md) | Write-through, Write-back, Dirty Bit |
| 7강 | [다른 코어가 값을 바꾸면 어떻게 알까?](01-computer-architecture/07-coherence.md) | 캐시 일관성, 무효화, Valid Bit, 코어 간 데이터 전달 |

**다음 진도** · 8강 비트와 바이트, 이진수
