# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

JWT 인증이 구현된 풀스택 스타터킷 모노레포. Spring Boot 백엔드와 React 프론트엔드로 구성.

## 기술스택

### 프론트엔드
| 분류 | 라이브러리 | 버전 |
|------|-----------|------|
| 런타임 | React | 19.1.0 |
| 언어 | TypeScript | 5.8.3 |
| 빌드 | Vite | 6.3.3 |
| 스타일 | TailwindCSS | 4.1.4 |
| 라우팅 | React Router DOM | 7.5.3 |
| 클라이언트 상태 | Zustand | 5.0.3 |
| 서버 상태 | TanStack React Query | 5.74.4 |
| HTTP | Axios | 1.8.4 |
| 폼 | React Hook Form | 7.54.2 |
| UI 기본 컴포넌트 | Radix UI | label 2.1.8 / slot 1.2.4 |
| 아이콘 | Lucide React | 0.511.0 |

### 백엔드
| 분류 | 라이브러리 | 버전 |
|------|-----------|------|
| 프레임워크 | Spring Boot | 3.4.4 |
| 언어 | Java | 21 |
| 보안 | Spring Security | (Spring Boot 관리) |
| ORM | Spring Data JPA | (Spring Boot 관리) |
| 데이터베이스 | MySQL | (최신) |
| JWT | JJWT | 0.12.6 |
| API 문서 | SpringDoc OpenAPI (Swagger) | 2.8.6 |
| 유틸 | Lombok | (컴파일 타임) |

## 개발 명령어

### 프론트엔드 (`frontend/` 디렉토리)

```bash
npm run dev       # Vite 개발 서버 (포트 5173)
npm run build     # TypeScript 타입 체크 + Vite 빌드
npm run lint      # ESLint 검사
npm run preview   # 빌드 결과물 미리보기
```

### 백엔드 (`backend/` 디렉토리)

```bash
./gradlew bootRun          # Spring Boot 개발 서버 (포트 8080)
./gradlew test             # JUnit 5 테스트 실행
./gradlew test --tests "com.starterkit.SomeTest"  # 단일 테스트 실행
./gradlew build            # JAR 빌드
```

### 동시 실행

백엔드를 먼저 실행한 뒤 프론트엔드를 실행. Vite의 `/api` 프록시가 `localhost:8080`으로 요청을 전달하므로 CORS 없이 개발 가능.

## 아키텍처

### 인증 흐름 (전체 스택)

이중 토큰 방식: **액세스 토큰(15분)** + **리프레시 토큰(7일, HTTP-only 쿠키)**.

1. 로그인/회원가입 → 백엔드가 액세스 토큰(응답 body)과 리프레시 토큰(HTTP-only 쿠키) 발급
2. 프론트엔드 Axios 인터셉터가 모든 요청에 `Authorization: Bearer <token>` 헤더 자동 추가
3. 401 응답 시 `/api/auth/refresh`로 새 액세스 토큰 발급 (요청 큐잉 방식으로 중복 요청 방지)
4. 리프레시 실패 시 Zustand store 초기화 후 `/login`으로 리다이렉트

### 프론트엔드 상태 관리

- **인증 상태**: Zustand (`src/store/authStore.ts`) — 액세스 토큰은 메모리에만, 사용자 객체만 localStorage에 영속화 (XSS 방지)
- **서버 상태**: TanStack React Query
- **라우팅**: React Router v7 — `ProtectedRoute`(인증 필요)와 `PublicOnlyRoute`(비인증 전용) 래퍼로 접근 제어

### 프론트엔드 구조 핵심

- `src/lib/api.ts`: 401 자동 갱신 로직이 포함된 Axios 인스턴스 (API 호출은 반드시 이 인스턴스 사용)
- `src/hooks/`: React Query mutation 래퍼 (`useAuth` 등)
- `src/components/ui/`: Radix UI 기반 기본 컴포넌트 (Button, Card, Input, Label)
- 경로 별칭 `@/`는 `src/`를 가리킴

### 백엔드 구조

레이어드 아키텍처: `controller` → `service` → `repository`

- `security/JwtTokenProvider`: 토큰 생성/검증
- `security/JwtAuthenticationFilter`: 요청마다 토큰 검증하여 SecurityContext 설정
- `config/SecurityConfig`: CORS(localhost:5173), 공개/보호 엔드포인트 설정
- `exception/GlobalExceptionHandler`: 전역 예외 처리 (`@RestControllerAdvice`)
- Swagger UI: `http://localhost:8080/swagger-ui.html`

### 데이터베이스

MySQL + Spring Data JPA. 개발 환경에서는 Hibernate `ddl-auto`로 스키마 자동 관리. `application-dev.yml`과 `application-prod.yml`로 환경 분리.
