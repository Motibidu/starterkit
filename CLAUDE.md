# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

JWT 인증이 구현된 풀스택 스타터킷 모노레포. Spring Boot 백엔드와 React 프론트엔드로 구성.

## 개발 명령어

### 프론트엔드 (`frontend/` 디렉토리)

```bash
npm run dev       # Vite 개발 서버 (포트 5173)
npm run build     # TypeScript 타입 체크 + Vite 빌드
npm run lint      # ESLint 검사
```

### 백엔드 (루트 또는 `backend/` 디렉토리)

```bash
./gradlew.bat bootRun                                        # Spring Boot 개발 서버 (포트 8080), Windows
./gradlew.bat test                                           # 전체 테스트
./gradlew.bat test --tests "com.starterkit.SomeTest"         # 단일 테스트
./gradlew.bat clean build                                    # 클린 빌드 (패키지 이동 후 반드시 실행)
```

백엔드를 먼저 실행한 뒤 프론트엔드를 실행. Vite의 `/api` 프록시가 `localhost:8080`으로 요청을 전달하므로 CORS 설정 없이 개발 가능.

### 환경 변수

백엔드는 `application-dev.yml` 기준으로 동작하며 기본값이 설정되어 있음:
- DB: `localhost:3306/starterkit_dev` (username: `root`, password: `1234`)
- JWT secret, CORS origins: `application.yml`의 `${ENV_VAR:default}` 패턴으로 오버라이드 가능

## 백엔드 아키텍처

### 패키지 구조

도메인별 패키지 구조를 사용. 새 도메인 추가 시 이 패턴을 따라야 함:

```
com.starterkit
├── domain/
│   ├── {domain}/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── entity/
│   │   ├── dto/
│   │   │   ├── request/
│   │   │   └── response/
│   │   └── exception/          ← 도메인 전용 비즈니스 예외
└── global/
    ├── config/                 ← SecurityConfig, OpenApiConfig
    ├── security/               ← JwtTokenProvider, JwtAuthenticationFilter
    └── exception/
        ├── handler/            ← GlobalExceptionHandler (@RestControllerAdvice)
        ├── ResourceNotFoundException.java  ← 범용 404 예외
        └── dto/ErrorResponse.java
```

새 도메인의 예외는 `domain/{domain}/exception/`에 위치. `GlobalExceptionHandler`에 `@ExceptionHandler` 메서드만 추가하면 처리됨.

### 인증 흐름

이중 토큰 방식: **액세스 토큰(15분)** + **리프레시 토큰(7일, HTTP-only 쿠키)**.

- 로그인/회원가입 → 액세스 토큰(응답 body) + 리프레시 토큰(HTTP-only 쿠키, path: `/api/auth/refresh`) 발급
- `JwtAuthenticationFilter`: 모든 요청에서 Bearer 토큰 검증 후 `SecurityContext` 설정
- `AuthService`가 `UserDetailsService`를 구현 — Spring Security가 이 Bean을 자동으로 사용
- 공개 엔드포인트: `/api/auth/**`, `/swagger-ui/**`, `/v3/api-docs/**`

### 크로스 도메인 의존성

`AuthService`(auth 도메인)가 `UserRepository`(user 도메인)를 직접 참조함. 의도된 설계이며 현재 규모에서는 허용 범위.

## 프론트엔드 아키텍처

### 인증 상태 관리

- **`src/store/authStore.ts`**: Zustand store. 액세스 토큰은 메모리에만 유지(localStorage 제외), `user` 객체만 `auth-storage` 키로 localStorage에 영속화.
- **`src/lib/api.ts`**: 모든 API 호출에 사용하는 Axios 인스턴스. 401 응답 시 `/auth/refresh`로 자동 갱신하며, 갱신 중 들어온 요청은 큐잉하여 중복 refresh 방지. 갱신 실패 시 store 초기화 후 `/login` 리다이렉트.
- **`src/hooks/useAuth.ts`**: login/register/logout React Query mutation 래퍼. 성공 시 `setAccessToken` 호출.
- **`src/hooks/useUser.ts`**: `useCurrentUser()` — `/users/me` 쿼리 래퍼.

API 호출은 반드시 `src/lib/api.ts`의 인스턴스를 사용해야 인터셉터가 동작함.

### 라우팅 및 레이아웃

- **`App.tsx`**: `ProtectedRoute`(인증 필요), `PublicOnlyRoute`(비인증 전용) 래퍼로 접근 제어
- 인증된 사용자의 페이지는 `Layout` 내부에서 `<Outlet />`으로 렌더링 (사이드바 + 헤더 포함)
- 경로 별칭 `@/`는 `src/`를 가리킴

### UI 컴포넌트

`src/components/ui/`에 Radix UI 기반 기본 컴포넌트(Button, Card, Input, Label 등) 및 공통 레이아웃 컴포넌트(FormField, PageHeader, DataCard, EmptyState, LoadingSpinner) 위치.

## 기술 스택

### 프론트엔드
React 19 / TypeScript / Vite / TailwindCSS 4 / React Router v7 / Zustand / TanStack Query / Axios / React Hook Form / Radix UI

### 백엔드
Spring Boot 3.4 / Java 21 / Spring Security / Spring Data JPA / MySQL / JJWT 0.12 / SpringDoc OpenAPI (Swagger UI: `http://localhost:8080/swagger-ui.html`) / Lombok
