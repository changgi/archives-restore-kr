---
name: verify
description: "archives-restore-kr 변경이 실제로 동작하는지 E2E로 확인한다. npm ci → next build → next start → 실제 요청(robots·manifest) → 타입체크·시험 19·게이트 2단계 → 수치 목표 비교. 테스트만으로 통과라고 말하지 않는다."
---

# verify — 실제로 돌려서 확인한다

변경을 끝냈다고 말하기 전에 이 스킬을 쓴다. 절차와 수치는 같은 폴더의 `verify.recipe.json` 에 있다.

## 규칙

1. 레시피의 `build` → `launch` → `checks` 순서대로 **실제로 실행**한다. 단위 테스트 · 타입 검사만으로 대신하지 않는다.
2. 한 번에 돌리려면: `python3 <툴킷>/skills/agentic-repo-standard/scripts/repo_standard.py run --project .`
3. **건너뜀(skip)은 통과가 아니다.** 서버가 안 떴거나 확인을 못 했으면 FAIL 로 보고한다.
4. `budgets` 의 숫자 목표(`ready_ms`)를 넘으면 FAIL 이다. 못 잰 목표(`ci_p90_minutes`)는 «못 쟀다» 고 적는다.
5. 실패하면 고치고 `checks` 를 다시 돌린다. 결과는 `verify-report.json` 에 남는다.

## 이 저장소의 레시피 메모

- `build`: `npm ci --no-audit --no-fund` → `npm run build`. Supabase 환경변수는 **자리표시자**(`http://127.0.0.1:9`, `verify-anon-local`)를 빌드·실행 명령 줄에만 준다 — `sitemap.xml` 수집 때 `NEXT_PUBLIC_SUPABASE_URL` 이 있어야 하고, 실제 자격은 쓰지 않는다.
- `launch`: `npm run start` :3000, `health_url` 은 Supabase 를 타지 않는 정적 라우트 `http://127.0.0.1:3000/robots.txt`.
- Supabase 를 조회하는 페이지(`/`, `/about`, `/cases`)는 자격 없이 데이터베이스 응답을 기다리므로 `checks` 에 넣지 않는다 — 화면 회귀는 `npm test`(13개 로케일·정적 가드 19검사)와 `scripts/design_17_audit.py` 로 본다.
- `checks`: `robots-200` · `robots-sitemap` · `manifest-200` · `typecheck` · `tests-19` · `gate-selftest-4` · `doc-sync-3`.
- `budgets.ready_ms` 한도는 **5000 ms** — 합성 데모 기본 500 ms 대신 이 저장소 `next start` 실측(약 2.4 s, 루프백 첫 응답)에 여유를 둔 값이다. 바꾸면 이유를 한 줄 적는다.
