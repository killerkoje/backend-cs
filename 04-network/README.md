# Chapter 04 · 네트워크

![두 서버에서 같은 TCP 포트 번호를 쓰는 경우](images/network.png)

13강까지 학습하고 14강의 주문 처리 흐름을 살펴봤다. 다음은 네트워크 장애 분석 실습이다.

| 강의 | 핵심 질문 |
| --- | --- |
| [1강 · IP, Port, 소켓과 FD](part-1-ip-port/README.md) | 한 포트에서 수천 개의 TCP 연결을 어떻게 구분할까? |
| [2강 · 패킷과 TCP/IP 계층](part-2-packets/README.md) | HTTP 요청에 어떤 정보가 붙을까? |
| [3강 · TCP와 UDP](part-3-transport/README.md) | 앞선 데이터가 유실되면 다음 데이터를 읽을 수 있을까? |
| [4강 · 연결 수립과 종료](part-4-handshake/README.md) | API 요청 100번에 TCP 연결은 몇 개 필요할까? |
| [5강 · DNS와 TTL](part-5-dns/README.md) | 서버 IP를 바꿔도 기존 서버에 요청이 오는 이유는? |
| [6강 · HTTP와 HTTPS](part-6-https/README.md) | 로드밸런서가 TLS를 종료하면 내부 통신은 어떻게 보호할까? |
| [7강 · HTTP 메서드와 상태 코드](part-7-http-api/README.md) | 결제 요청에 504가 돌아왔을 때 다시 시도해도 될까? |
| [8강 · HTTP 버전과 QUIC](part-8-http-versions/README.md) | 한 응답이 유실되면 다른 요청도 기다려야 할까? |
| [9강 · Keep-Alive와 커넥션 재사용](part-9-keep-alive/README.md) | 유휴 연결을 언제 닫아야 자원 고갈과 재연결 비용을 줄일 수 있을까? |
| [10강 · 프록시와 리버스 프록시](part-10-proxy/README.md) | 외부 요청과 PG사 호출은 각각 어디에서 관리할까? |
| [11강 · L4·L7 로드밸런싱](part-11-load-balancing/README.md) | TCP 연결을 균등하게 분산해도 서버별 부하가 다른 이유는? |
| [12강 · 실시간 통신](part-12-realtime/README.md) | 서버가 다른 사용자에게 채팅을 전파하고 재접속 시 누락분을 어떻게 복구할까? |
| [13강 · CDN과 캐시](part-13-cdn/README.md) | 인기 상품 캐시 만료 시 DB 조회 폭증을 어떻게 막을까? |
| [14강 · 네트워크 아키텍처](part-14-architecture/README.md) | 주문부터 결제와 알림까지 어떤 경로를 거칠까? |

[전체 학습 목차](../README.md)
