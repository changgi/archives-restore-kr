# archives-restore-kr — 위협 모델 (SECURITY.md)

> 공개 읽기 아카이브. 기능을 더할 때 **신뢰 경계**를 먼저 본다.
> 최종 갱신: 2026-12-25

## 자산 (Assets)

- 공개 복원 사례 데이터(Supabase 11테이블, 약 530행 — 읽기 전용 공개)
- 공개 클라이언트 키 `NEXT_PUBLIC_SUPABASE_URL` · `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- 서버 전용 `SUPABASE_SERVICE_ROLE_KEY`(오프라인 시딩 스크립트만) · 배포 토큰 `VERCEL_TOKEN`(GitHub Actions Secret)
- 방문자가 브라우저 안에서 입력한 검색어·진단·예산 값과 거기서 만든 `.doc` 문서(서버로 나가지 않음)
- 정적 쇼케이스(`docs/index.html`)와 GitHub Pages·Vercel 배포 무결성

## 행위자 (Actors)

- 익명 방문자(일반 사용자) · 운영자(저장소 소유자) · 오프라인 파이프라인 스크립트(운영자 머신의 Whisper·TTS·번역)
- 자동화 봇·스크래퍼, 의존성 공급망(약 375 패키지), 잘못 움직이는 AI 에이전트

## 신뢰 경계 (Trust boundaries)

- **브라우저 → Next 라우트**: `?q=`·`?lang=`·검색어·필터 쿼리. 검색어는 `queries.ts` 의 PostgREST `or(title.ilike…, description.ilike…)` 필터 문자열에 보간되므로 쉼표·괄호로 필터가 늘어날 수 있다 — 공개 SELECT 범위를 넘지 않는지 확인한다.
- **Next 서버 → Supabase**: anon 키로 RLS(공개 SELECT만) 통과. 쓰기 권한은 없다.
- **빌드 → 환경변수**: `NEXT_PUBLIC_*` 2개는 클라이언트 번들에 인라인(공개 값), `SUPABASE_SERVICE_ROLE_KEY` 는 서버·오프라인 스크립트 전용이며 `NEXT_PUBLIC_` 접두사를 붙이지 않는다.
- **브라우저 → 외부**: 이미지는 `archives.go.kr` 하위 3개 호스트만 `next.config.ts` `remotePatterns`(https·경로 제한)로 허용. 자동 번역은 Google Translate 공개 엔드포인트로 화면의 한국어 텍스트만 보낸다(입력값 제외 규칙 `data-noauto`). 정적 쇼케이스는 외부 스크립트 0(로컬 스크립트만).
- **GitHub Actions → Vercel**: `deploy-prebuilt.yml` 이 `VERCEL_TOKEN` Secret 으로 빌드 산출물만 업로드한다.

## 위협 (Threats · STRIDE)

| 유형 | 위협 | 현 상태와 대응 |
|---|---|---|
| S·T | 정적 쇼케이스·빌드 산출물 변조(비인가 커밋·의존성 공급망) | `master` 보호·PR 검토, `next.config.ts` 보안 헤더 5종(X-Frame-Options SAMEORIGIN · nosniff · Referrer-Policy · X-XSS-Protection 0 · Permissions-Policy)을 정적 가드 시험이 고정 |
| I | 서비스 키·환경변수 유출 | `.env*` gitignore(예외 `.env.example` 자리표시자) · 정적 가드 시험이 JWT·API 키 리터럴과 service_role 리터럴을 막음 · 표준 게이트 RS-10 |
| I | 자동 번역·외부 이미지로 데이터 노출 | 화면 텍스트만 전송, 진단·예산·문서 입력은 전송하지 않음(브라우저 안에서 생성) |
| D | Supabase 무료 티어 쿼터 소진(anon 키는 공개) | 공개 읽기 전용·RLS SELECT만, `force-dynamic` 페이지에서 오류 시 빈 배열 폴백(`queries.ts`) |
| E | RLS 미설정 테이블로 쓰기 승격 | 새 테이블은 RLS 켜기 + SELECT 정책만 부여(오프라인 시딩은 service_role) |
| X | 검색어 보간을 통한 필터 인젝션 | RLS 공개 SELECT 범위 안에서만 동작. 쉼표 등 특수문자 처리를 쿼리 레이어 보강 대상으로 둔다 |

## 비밀 관리 (Secrets)

- 키는 저장소에 넣지 않는다 — 로컬 `.env.local`(gitignored), Vercel 프로젝트 환경변수, GitHub Actions Secret(`VERCEL_TOKEN`).
- `NEXT_PUBLIC_` 2개는 공개 값(anon)만 둔다. `SUPABASE_SERVICE_ROLE_KEY` 는 오프라인 `scripts/*.mjs` 가 환경변수에서만 읽는다.
- 로컬 검증(`verify.recipe.json`)은 실제 자격 없이 자리표시자(`http://127.0.0.1:9` · `verify-anon-local`)로 빌드한다.
- 개인정보(주민등록번호·휴대전화 번호)는 문서·코드에 두지 않는다.

## 취약점 신고 (Reporting)

- GitHub 저장소 `changgi/archives-restore-kr` 의 Security 탭 → **Private vulnerability reporting** 으로 접수한다. 공개 이슈에 재현 세부를 올리지 않는다.
- 접수 후 3영업일 안에 회신하고, 심각도에 따라 7일 안에 수정·공개를 목표로 한다.
