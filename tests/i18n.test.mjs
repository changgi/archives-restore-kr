// i18n 단위 시험 — 로케일 설정(src/i18n/config.ts)과 13개 언어 메시지 묶음.
// 의존성 0: Node 24 내장 시험 러너(node --test)와 타입 스트리핑으로 .ts 모듈을 직접 읽는다.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { LOCALES, DEFAULT_LOCALE, getLocaleDef, matchLocale } from '../src/i18n/config.ts'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const MESSAGES_DIR = path.join(ROOT, 'src/i18n/messages')

/** 객체의 잎(문자열)까지 경로를 펼친다. 예: sections.beginJourneyDescMid */
function leafPaths(obj, prefix = '') {
  const out = []
  for (const [k, v] of Object.entries(obj)) {
    const p = prefix ? `${prefix}.${k}` : k
    if (v !== null && typeof v === 'object') out.push(...leafPaths(v, p))
    else out.push(p)
  }
  return out
}

/** types.ts 에서 선택 키(`key?: string`) 이름을 모은다 — 로케일마다 빠져도 되는 키. */
function optionalKeys() {
  const types = readFileSync(path.join(ROOT, 'src/i18n/types.ts'), 'utf8')
  const keys = new Set()
  for (const m of types.matchAll(/^\s*(\w+)\?:\s*string/gm)) keys.add(m[1])
  return keys
}

async function loadMessages(code) {
  const mod = await import(`../src/i18n/messages/${code}.ts`)
  return mod.default
}

test('로케일 설정 — 13개 언어가 중복 없이 있고 기본은 한국어다', () => {
  assert.equal(LOCALES.length, 13)
  const codes = LOCALES.map((l) => l.code)
  assert.equal(new Set(codes).size, 13)
  assert.equal(DEFAULT_LOCALE, 'ko')
  assert.ok(codes.includes(DEFAULT_LOCALE))
  assert.deepEqual(codes, ['ko', 'en', 'ja', 'zh-CN', 'zh-HK', 'ru', 'es', 'fr', 'ar', 'vi', 'af', 'qu', 'fj'])
})

test('로케일 설정 — 코드·이름·국기·매칭 규칙이 비어 있지 않고 label 은 아스키다', () => {
  for (const l of LOCALES) {
    assert.match(l.code, /^[a-z]{2}(-[A-Z]{2})?$/, `잘못된 코드: ${l.code}`)
    assert.ok(l.label.trim().length > 0, `${l.code} label 비어 있음`)
    assert.match(l.label, /^[\x20-\x7e]+$/, `${l.code} label 이 아스키가 아니다: ${l.label}`)
    assert.ok(l.nativeLabel.trim().length > 0, `${l.code} nativeLabel 비어 있음`)
    assert.ok(l.flag.length > 0, `${l.code} flag 비어 있음`)
    assert.ok(Array.isArray(l.matches) && l.matches.length > 0, `${l.code} matches 비어 있음`)
    for (const m of l.matches) {
      assert.equal(typeof m, 'string', `${l.code} matches 항목이 문자열이 아니다`)
      assert.ok(m.trim().length > 0, `${l.code} matches 에 빈 값`)
      assert.match(m, /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,4})?$/, `${l.code} matches 형식: ${m}`)
    }
  }
})

test('방향(RTL) — 아랍어 하나만 rtl 이고 나머지는 ltr 이다', () => {
  assert.deepEqual(LOCALES.filter((l) => l.dir === 'rtl').map((l) => l.code), ['ar'])
  assert.equal(getLocaleDef('ar').dir, 'rtl')
  for (const l of LOCALES) {
    if (l.code !== 'ar') assert.equal(l.dir, 'ltr', `${l.code} 는 ltr 이어야 한다`)
  }
})

test('getLocaleDef — 코드에 맞는 정의를 돌려주고 모르는 코드는 기본 로케일로 폴백한다', () => {
  for (const l of LOCALES) assert.equal(getLocaleDef(l.code).code, l.code)
  assert.equal(getLocaleDef('xx').code, DEFAULT_LOCALE)
  assert.equal(getLocaleDef('en').label, 'English')
  assert.equal(getLocaleDef('ko').nativeLabel, '한국어')
})

test('matchLocale — 정확 일치·접두 일치·기본값 폴백', () => {
  assert.equal(matchLocale('ko-KR'), 'ko')
  assert.equal(matchLocale('en-US'), 'en')
  assert.equal(matchLocale('EN-GB'), 'en') // 대소문자 무시
  assert.equal(matchLocale('en-NZ'), 'en') // 접두 일치
  assert.equal(matchLocale('ja-JP'), 'ja')
  assert.equal(matchLocale('zh-Hans'), 'zh-CN')
  assert.equal(matchLocale('zh-TW'), 'zh-HK')
  assert.equal(matchLocale('fr-CA'), 'fr')
  assert.equal(matchLocale('ar-MA'), 'ar')
  assert.equal(matchLocale('ru-RU'), 'ru')
  assert.equal(matchLocale('vi-VN'), 'vi')
  assert.equal(matchLocale('af-ZA'), 'af')
  assert.equal(matchLocale('qu-PE'), 'qu')
  assert.equal(matchLocale('fj-FJ'), 'fj')
  assert.equal(matchLocale('xx-YY'), DEFAULT_LOCALE) // 모르는 언어
  assert.equal(matchLocale('de-DE'), DEFAULT_LOCALE)
  assert.equal(matchLocale(''), DEFAULT_LOCALE)
  assert.equal(matchLocale(undefined), DEFAULT_LOCALE)
  assert.equal(matchLocale(null), DEFAULT_LOCALE)
})

test('메시지 묶음 — 13개 로케일마다 파일이 하나씩 있고 config 코드와 1:1 이다', async () => {
  const files = readdirSync(MESSAGES_DIR)
    .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
    .map((f) => f.replace(/\.ts$/, ''))
    .sort()
  const codes = LOCALES.map((l) => l.code).sort()
  assert.deepEqual(files, codes)

  for (const code of codes) {
    const msg = await loadMessages(code)
    assert.equal(typeof msg, 'object', `${code} 메시지 묶음이 없다`)
    for (const top of ['nav', 'hero', 'sections', 'stats', 'pageHeaders', 'footer', 'language']) {
      assert.equal(typeof msg[top], 'object', `${code}.${top} 없음`)
    }
  }
})

test('메시지 묶음 — 모든 로케일이 기준(ko)의 필수 키를 빠짐없이 가지고 남는 키도 없다', async () => {
  const ko = await loadMessages('ko')
  const ref = leafPaths(ko).sort()
  const optional = optionalKeys()
  assert.equal(ref.length, 196, '기준 로케일 잎 키 수가 바뀌었다 — 유형 정의와 함께 확인할 것')

  for (const { code } of LOCALES) {
    if (code === 'ko') continue
    const msg = await loadMessages(code)
    const paths = leafPaths(msg).sort()
    const missing = ref.filter((p) => !paths.includes(p) && !optional.has(p.split('.').pop()))
    const extra = paths.filter((p) => !ref.includes(p))
    assert.deepEqual(missing, [], `${code} 에서 빠진 번역 키`)
    assert.deepEqual(extra, [], `${code} 에만 있는 알 수 없는 키`)
  }
})

test('메시지 묶음 — 선택 키(beginJourneyDescMid)는 한국어·영어에만 있고 두 값 모두 비어 있지 않다', async () => {
  const ko = await loadMessages('ko')
  const en = await loadMessages('en')
  assert.ok(ko.sections.beginJourneyDescMid.length > 0)
  assert.ok(en.sections.beginJourneyDescMid.length > 0)
  for (const { code } of LOCALES) {
    if (code === 'ko' || code === 'en') continue
    const msg = await loadMessages(code)
    assert.equal(msg.sections.beginJourneyDescMid, undefined, `${code} 에 선택 키가 생겼다`)
  }
})

test('메시지 묶음 — 모든 로케일의 핵심 문구(내비·CTA)는 빈 문자열이 아니다', async () => {
  for (const { code } of LOCALES) {
    const msg = await loadMessages(code)
    const core = {
      'nav.home': msg.nav.home,
      'nav.cases': msg.nav.cases,
      'nav.stories': msg.nav.stories,
      'nav.learn': msg.nav.learn,
      'nav.timeline': msg.nav.timeline,
      'nav.gallery': msg.nav.gallery,
      'nav.about': msg.nav.about,
      'hero.ctaCases': msg.hero.ctaCases,
      'hero.ctaStories': msg.hero.ctaStories,
      'sections.viewAll': msg.sections.viewAll,
      'sections.beginJourneyCtaAll': msg.sections.beginJourneyCtaAll,
    }
    for (const [k, v] of Object.entries(core)) {
      assert.equal(typeof v, 'string', `${code} ${k} 가 문자열이 아니다`)
      assert.ok(v.trim().length > 0, `${code} ${k} 가 비어 있다`)
    }
  }
})

test('메시지 인덱스 — index.ts 가 13개 로케일 모듈을 모두 가져와 매핑한다', () => {
  const idx = readFileSync(path.join(MESSAGES_DIR, 'index.ts'), 'utf8')
  const imported = [...idx.matchAll(/from '\.\/([^']+)'/g)].map((m) => m[1]).sort()
  assert.deepEqual(imported, LOCALES.map((l) => l.code).sort())
  const record = /export const messages[^{]*\{([\s\S]*?)\}/.exec(idx)
  assert.ok(record, 'messages 레코드를 찾지 못했다')
  const mapped = record[1]
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s.split(':')[0].trim().replace(/^'|'$/g, ''))
    .sort()
  assert.deepEqual(mapped, LOCALES.map((l) => l.code).sort())
})
