# 🎬 Movie Booking System

NestJS + Next.js + Prisma를 활용한 영화 예매 시스템

## 📁 프로젝트 구조
```
movie-booking/
├── apps/
│   ├── backend/     # NestJS API 서버
│   └── frontend/    # Next.js 웹 애플리케이션
└── packages/        # 공유 타입 및 유틸리티 (예정)
```

## 🛠 기술 스택

- **Backend**: NestJS, Prisma, PostgreSQL
- **Frontend**: Next.js 14, TailwindCSS
- **Monorepo**: pnpm workspaces

## 🤖 Claude Code 활용 계획

### Skills (재사용 가능한 개발 작업)

**Backend 관련:**
- [ ] NestJS CRUD 모듈 생성기 (Controller, Service, Module 자동 생성)
- [ ] API 문서(Swagger) 자동 생성 및 데코레이터 추가

**Database 관련:**
- [ ] Prisma 스키마 → DTO 변환기 (스키마 기반 DTO 자동 생성)

**Frontend 관련:**
- [ ] Next.js 페이지 + 컴포넌트 boilerplate 생성기
- [ ] API 타입 기반 React Query hooks 자동 생성
- [ ] TailwindCSS 컴포넌트 스타일링 템플릿

**Testing 관련:**
- [ ] 테스트 코드 스캐폴딩 (Unit/E2E 테스트 뼈대 생성)

**공통:**
- [ ] 환경 변수 설정 템플릿 생성 (.env.example)

### Hooks (이벤트 기반 자동화)
- [ ] 커밋 전 → Lint + Prettier 자동 실행
- [ ] Prisma 스키마 변경 시 → 마이그레이션 파일 생성 + 타입 재생성
- [ ] PR 생성 시 → API 스펙 변경사항 문서화
- [ ] 새 API 엔드포인트 추가 시 → 프론트엔드 API 클라이언트 코드 자동 생성

### Subagents (전문 영역별 에이전트)
- [ ] **Backend Agent**: NestJS 비즈니스 로직, 컨트롤러, 서비스 구현
- [ ] **Database Agent**: Prisma 스키마 설계, 마이그레이션 관리, 쿼리 최적화
- [ ] **Frontend Agent**: Next.js 컴포넌트, 페이지, 상태 관리 구현
- [ ] **Testing Agent**: Unit/Integration/E2E 테스트 작성 및 관리

## 🎯 주요 기능

- [ ] 영화 목록 조회
- [ ] 상영 스케줄 관리
- [ ] 좌석 선택 및 예매
- [ ] 결제 처리
- [ ] 예매 내역 조회
- [ ] 관리자 대시보드

## 🚀 시작하기
```bash
# 의존성 설치
pnpm install

# 백엔드 실행
cd apps/backend
pnpm run start:dev

# 프론트엔드 실행
cd apps/frontend
pnpm run dev
```