# archives-restore-kr — 디자인 규칙 (DESIGN.md)

> 화면 두 면이 같은 기록관리 언어를 쓴다 — ① Next.js 앱(`src/`, 박물관 다크·금) ② GitHub Pages 정적 쇼케이스(`docs/index.html`, 도록형 종이·먹).
> 최종 갱신: 2026-12-25

## 색 (Color)

- **앱 토큰(`src/app/globals.css`) — 다크(기본)**: `--color-bg #0F0F0F` · `--color-bg-secondary #1A1A1A` · `--color-bg-card #1E1E1E` · `--color-text #F5F5F5` · `--color-text-secondary #A0A0A0` · `--color-text-muted #8A8A8A` · `--color-gold #D4A853`(강조) · `--color-red #C53030`(복원 전) · `--color-border #2A2A2A`. 보조: `gold-light #E8C97A`, `gold-dark #B8912E`, `red-light #E53E3E`, `bg-hover #2A2A2A`, `border-hover #3A3A3A`.
- **앱 토큰 — 라이트(`[data-theme="light"]`)**: `--color-bg #FAFAF8` · `--color-bg-card #FFFFFF` · `--color-text #1A1A1A` · `--color-text-secondary #555555` · `--color-text-muted #666666` · `--color-border #E0DDD8`.
- **쇼케이스 토큰(`docs/index.html` `:root`)**: `--paper #f7f3ea` · `--paper-2 #efe8da` · `--ink #15120e` · `--body #3d372e` · `--muted #5f5748` · `--red #a8372a`(강조) · `--gold #7a5c20`(킥커) · `--jade #3f6555` · 헤어라인 `rgba(21,18,14,.13)`.

## 글꼴 (Font)

- **앱**: Pretendard Variable(본문·UI) → 로케일별 시스템 폴백(`ja` Hiragino/Yu Gothic · `zh-CN` PingFang SC · `zh-HK` PingFang TC · `ar` Segoe UI/Noto Sans Arabic · `ru` Segoe UI). 제목·본문은 Tailwind 단계(`text-xs`~`text-4xl`), 본문 `text-sm`/`text-base`.
- **쇼케이스**: 제목 `--serif` **Noto Serif KR**(자체 호스팅 서브셋 `docs/fonts/noto-serif-kr-var.woff2`, 외부 CDN 0) · 본문 `--sans` Pretendard · 연도·숫자 `--mono`. 본문 15~16px / 1.7, 킥커 11.5px·자간 .22em·대문자, 캡션 9.5~13.5px.

## 간격 (Spacing)

- 4px 배수(Tailwind 간격 스케일) — `gap-2/3/4/6/8`, `px-4 sm:px-6 lg:px-8`, 섹션 리듬 `py-16 md:py-24`.
- 앱 컨테이너 `max-w-7xl mx-auto` · 쇼케이스 `--max 1240px`, 좌우 거터 `min(1240px, 100% - 48px)`, 헤더 높이 68px, `scroll-padding-top: 88px`.

## 컴포넌트 (Component)

- **버튼·링크**: 터치 목표 최소 44px(`min-h-[44px]`). 쇼케이스 `.btn-red`(배경 `--red`, 글자 `#fff8f3`) · `.btn-ghost` · `.link-btn`(헤어라인 밑줄) · `.kicker`(금 킥커).
- **카드**: 앱 `rounded-2xl` 테두리 + hover 시 `-translate-y-1`과 금 그림자, 전후 비교 `ImageCompareSlider`(clip-path · `role="slider"`), 쇼케이스 `.case` · `.pkg-row` — 그림자·발광·알약 대신 금 헤어라인(도록형 에디토리얼 패스).
- **상태**: 기본 · hover(테두리 `--color-border-hover`) · focus(금 링) · 오류(빨강) · 로딩(`loading.tsx` 스켈레톤) · 빈 상태("이미지 없음").

## 접근성 (Accessibility)

- WCAG 대비(계산값): 다크 text/bg **17.58:1** · secondary 7.33:1 · muted 5.55:1 · gold 8.69:1 / 라이트 text/bg 16.65:1 · muted 5.49:1 / 쇼케이스 body/paper 10.63:1 · muted 6.44:1 · red 5.84:1 · gold 5.61:1. 감사 실측 WCAG AA 872/872(100%).
- `*:focus-visible` 2px 금 실선(버튼·링크·슬라이더는 `outline-offset: 3px` + 4px 할로), `SkipToContent`(sr-only → 초점 시 노출), `prefers-reduced-motion: reduce`에서 모든 animation·transition 끔, 시맨틱 `nav/main/footer`, `aria-label`·`aria-current`·`aria-expanded`·`role="slider"`, 아랍어 RTL(`dir="rtl"`), 터치 목표 44px(99.4%).
