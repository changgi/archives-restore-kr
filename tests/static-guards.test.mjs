// 정적 가드 — 보안 헤더 · 이미지 호스트 · 비밀값 · robots/sitemap · 쇼케이스 데이터.
// 의존성 0: Node 24 내장 시험 러너(node --test). 저장소 파일을 읽어 회귀를 잡는다.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (rel) => readFileSync(path.join(ROOT, rel), 'utf8')

function walk(dir, exts) {
  const out = []
  for (const name of readdirSync(path.join(ROOT, dir))) {
    const rel = path.posix.join(dir, name)
    const st = statSync(path.join(ROOT, rel))
    if (st.isDirectory()) out.push(...walk(rel, exts))
    else if (exts.some((e) => name.endsWith(e))) out.push(rel)
  }
  return out
}

test('next.config.ts — 보안 헤더 5종이 모든 경로(/:path*)에 걸린다', () => {
  const cfg = read('next.config.ts')
  const headerValue = (key) => {
    const m = new RegExp(`key:\\s*'${key}',\\s*value:\\s*'([^']*)'`).exec(cfg)
    return m ? m[1] : undefined
  }
  assert.equal(headerValue('X-Frame-Options'), 'SAMEORIGIN') // 클릭재킹 차단 (CWE-1021)
  assert.equal(headerValue('X-Content-Type-Options'), 'nosniff') // MIME 스니핑 차단
  assert.equal(headerValue('Referrer-Policy'), 'strict-origin-when-cross-origin')
  assert.equal(headerValue('X-XSS-Protection'), '0') // 구식 감사기 비활성(CSP 사용)

  const permissions = headerValue('Permissions-Policy') ?? ''
  for (const sensor of ['camera', 'microphone', 'geolocation']) {
    assert.ok(permissions.includes(`${sensor}=()`), `Permissions-Policy 에서 ${sensor} 비활성이 빠졌다`)
  }
  assert.match(cfg, /source:\s*'\/:path\*'/, '헤더가 모든 경로(/:path*)에 적용되지 않는다')
  assert.match(cfg, /headers:\s*securityHeaders/, 'headers() 가 securityHeaders 를 돌려주지 않는다')
})

test('next.config.ts — 원격 이미지는 https 이고 archives.go.kr 하위 호스트만 허용한다', () => {
  const cfg = read('next.config.ts')
  const block = /remotePatterns:\s*\[([\s\S]*?)\n\s*\],/.exec(cfg)
  assert.ok(block, 'remotePatterns 블록을 찾지 못했다')
  const hostnames = [...block[1].matchAll(/hostname:\s*'([^']+)'/g)].map((m) => m[1])
  assert.equal(hostnames.length, 3)
  for (const h of hostnames) {
    assert.ok(!h.includes('*'), `와일드카드 호스트는 열린 이미지 프록시가 된다: ${h}`)
    assert.match(h, /^(?:[a-z0-9-]+\.)*archives\.go\.kr$/, `허용 목록 밖 이미지 호스트: ${h}`)
  }
  const protocols = [...block[1].matchAll(/protocol:\s*'([^']+)'/g)].map((m) => m[1])
  assert.ok(protocols.length > 0 && protocols.every((p) => p === 'https'), '이미지 프로토콜은 https 만 허용한다')
})

test('supabase.ts — 브라우저 클라이언트는 NEXT_PUBLIC_ 환경변수만 읽고 비밀을 품지 않는다', () => {
  const ts = read('src/lib/supabase.ts')
  assert.match(ts, /process\.env\.NEXT_PUBLIC_SUPABASE_URL/)
  assert.match(ts, /process\.env\.NEXT_PUBLIC_SUPABASE_ANON_KEY/)
  assert.doesNotMatch(ts, /SERVICE_ROLE/i, 'service_role 키가 클라이언트 모듈에 들어오면 RLS 를 우회한다')
  assert.doesNotMatch(ts, /https?:\/\//, 'Supabase 주소를 코드에 박으면 환경별 설정이 깨진다')
  assert.doesNotMatch(ts, /eyJ/, 'JWT(키) 리터럴이 코드에 박혀 있다')
})

test('.env.example — 공개(NEXT_PUBLIC_) 자리표시자만 있고 실제 비밀값이 없다', () => {
  const lines = read('.env.example').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
  assert.ok(lines.length >= 2 && lines.length <= 4, `.env.example 줄 수가 예상 밖이다: ${lines.length}`)
  for (const line of lines) {
    assert.match(line, /^NEXT_PUBLIC_[A-Z0-9_]+=/, `NEXT_PUBLIC_ 이 아닌 환경변수가 예시 파일에 있다: ${line}`)
    assert.doesNotMatch(line, /eyJ|sk-[A-Za-z0-9]{20,}|ghp_/, `실제 비밀값처럼 보이는 예시: ${line}`)
  }
})

test('저장소 코드 — 커밋된 JWT·API 키 리터럴이 없고 service_role 키는 오프라인 스크립트에서 환경변수로만 읽는다', () => {
  const srcFiles = walk('src', ['.ts', '.tsx', '.js', '.mjs', '.cjs'])
  const scriptFiles = walk('scripts', ['.ts', '.mjs', '.cjs', '.js', '.py'])
  assert.ok(srcFiles.length > 20 && scriptFiles.length > 5, '스캔 대상 파일이 너무 적다 — 경로가 바뀌었나')
  for (const f of [...srcFiles, ...scriptFiles]) {
    const text = read(f)
    assert.doesNotMatch(text, /eyJhbGciOiJIUzI1NiIs/, `${f}: JWT 리터럴`)
    assert.doesNotMatch(text, /\bsk-[A-Za-z0-9]{20,}/, `${f}: API 키 리터럴`)
    assert.doesNotMatch(text, /\bghp_[A-Za-z0-9]{20,}/, `${f}: GitHub 토큰 리터럴`)
  }
  // 브라우저 번들(src)에는 service_role 이 스며들면 안 된다(RLS 우회).
  for (const f of srcFiles) {
    assert.doesNotMatch(read(f), /SERVICE_ROLE/i, `${f}: 클라이언트 코드에 service_role 언급`)
  }
  // 오프라인 시딩 스크립트는 환경변수로만 읽는다 — 코드에 키를 박으면 안 된다.
  for (const f of scriptFiles) {
    const text = read(f)
    assert.doesNotMatch(text, /SERVICE_ROLE_KEY\s*=\s*['"][^'"]{8,}['"]/, `${f}: service_role 키 리터럴`)
  }
})

test('robots.ts — /api/ 를 막고 sitemap 을 가리킨다', () => {
  const ts = read('src/app/robots.ts')
  assert.match(ts, /allow:\s*'\/'/)
  assert.match(ts, /disallow:\s*\[[^\]]*'\/api\/'/, '크롤러에 /api/ 차단이 빠졌다')
  assert.match(ts, /sitemap:\s*`\$\{BASE_URL\}\/sitemap\.xml`/)
})

test('sitemap.ts — 정적 경로 7개(README 「7 static」)와 사례·전시 경로 생성', () => {
  const ts = read('src/app/sitemap.ts')
  const start = ts.indexOf('const staticRoutes')
  const end = ts.indexOf('let caseRoutes')
  assert.ok(start >= 0 && end > start, 'staticRoutes 블록을 찾지 못했다')
  const block = ts.slice(start, end)
  const routes = [...block.matchAll(/\{\s*url:\s*`\$\{BASE_URL\}\/([^`]*)`/g)].map((m) => m[1])
  assert.equal(routes.length, 7, '정적 경로 수가 7개가 아니다')
  assert.deepEqual(new Set(routes), new Set(['', 'cases', 'stories', 'learn', 'timeline', 'gallery', 'about']))
  assert.match(ts, /\/cases\/\$\{c\.id\}/, '사례 상세 경로가 빠졌다')
  assert.match(ts, /\/stories\/\$\{s\.slug\}\/documents/, '전시 문서 경로가 빠졌다')
})

test('쇼케이스(docs/index.html) — 내장 사례 44건, UUID 중복 없음, 연도 2009~2025', () => {
  const html = read('docs/index.html')
  const m = /<script[^>]*id="caseData"[^>]*>([\s\S]*?)<\/script>/.exec(html)
  assert.ok(m, 'caseData JSON 블록이 없다')
  const cases = JSON.parse(m[1])
  assert.equal(cases.length, 44)
  assert.equal(new Set(cases.map((c) => c.id)).size, 44, '사례 id 가 중복된다')
  for (const c of cases) {
    assert.equal(typeof c.t, 'string')
    assert.ok(c.t.trim().length > 0, '제목 없는 사례')
    assert.match(c.id, /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
    assert.ok(Number.isInteger(c.y) && c.y >= 2009 && c.y <= 2025, `연도 범위 밖: ${c.y}`)
  }
})

test('쇼케이스(docs/index.html) — 외부 스크립트(CDN) 없이 로컬 스크립트만 쓴다', () => {
  const html = read('docs/index.html')
  const srcs = [...html.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1])
  assert.deepEqual(srcs, ['./i18n-en.js'], '쇼케이스 스크립트 목록이 바뀌었다')
  for (const s of srcs) {
    assert.ok(!/^(?:https?:)?\/\//.test(s), `외부 스크립트가 들어왔다: ${s}`)
  }
})
