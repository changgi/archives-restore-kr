# 주간 유지보수 (WEEKLY_MAINTENANCE.md)

> 매주 한 번, 사람이 아니라 **에이전트가 돌려도 되는** 점검 목록. 결과는 숫자로 적는다(예: "95 → 88 KB").
> 규칙: 읽고 재는 것만 자동으로 한다. **커밋 · 푸시 · 배포 · 삭제는 사람의 승인 뒤에** 한다.
> 최종 갱신: 2026-12-25

## 체크리스트

- [ ] **죽은 코드(dead code)** — 아무도 부르지 않는 컴포넌트 · 함수 · 내보내기와 줄 수
- [ ] **안 쓰는 의존성** — `package.json` 의 8개 런타임 의존성 중 import 0인 패키지
- [ ] **불안정 테스트(flaky)** — `npm test` 를 3번 돌려 결과가 바뀌는 시험과 원인 한 줄
- [ ] **CI 시간** — `.github/workflows/ci.yml` 최근 실행 시간과 가장 느린 단계
- [ ] **번들 · 저장소 용량** — `npm run build` 의 `.next` 크기와 `public/` 큰 파일 TOP 5(`videos/` 포함)
- [ ] **문서 최신화** — README 수치 3가지(13개 언어 · 8개 영상 · 44건 쇼케이스)와 `python3 scripts/verify_doc_sync.py --gate`, PRODUCT·DESIGN·SECURITY 숫자
- [ ] **의존성 · 보안** — `npm outdated`, 알려진 취약점, `.env*`·비밀 키 섞임, 표준 게이트(`lint`) 100/100 인지
- [ ] **남겨 둔 표시** — `src/`·`scripts/` 의 TODO · FIXME · 임시 주석 개수와 늘어난 것
- [ ] **오류 로그** — Vercel Analytics·Functions 로그에서 지난주 반복 오류 상위 3개
- [ ] **쇼케이스 감사** — `python3 scripts/design_17_audit.py` 100.0 A+ 와 가로 넘침 0px 유지

## 보고 형식

| 항목 | 지난주 | 이번 주 | 조치(했나 / 사람이 정할 것) |
|---|---|---|---|
| 예: `.next` KB | 18,000 | 18,000 | 그대로 |
