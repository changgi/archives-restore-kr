'use client'

import { useEffect, useRef, useState } from 'react'
import { Archive, Building2, Clock } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useT } from '@/i18n/LanguageProvider'

interface StatItemProps {
  label: string
  sublabel: string
  value: number
  suffix?: string
  icon: LucideIcon
  delay?: number
}

function StatItem({
  label,
  sublabel,
  value,
  suffix = '',
  icon: Icon,
  delay = 0,
}: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null)
  // 서버 렌더·초기 페인트에는 실제 값을 그린다 — 스냅샷·no-JS·크롤러에서 0이 보이지 않도록.
  const [displayed, setDisplayed] = useState(value)
  const [started, setStarted] = useState(false)

  // 화면 밖(폴드 아래)에 있던 카드만 0에서 카운트업한다.
  // 첫 화면에 이미 보이는 카드는 서버가 그린 값을 그대로 두어 0 플래시가 없다.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const belowFold = el.getBoundingClientRect().top > window.innerHeight
    if (reduce || !belowFold) return
    setDisplayed(0)
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setStarted(true)
            io.disconnect()
            break
          }
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Linear count-up animation
  useEffect(() => {
    if (!started) return
    const duration = 1400
    const startTime = performance.now()
    let rafId = 0
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration)
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayed(Math.round(eased * value))
      if (progress < 1) rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [started, value])

  // 값이 바뀌면(로케일·데이터 갱신) 애니메이션 전 카드도 실제 값을 따라간다.
  useEffect(() => {
    if (!started) setDisplayed(value)
  }, [value, started])

  return (
    <div
      ref={ref}
      className="relative flex flex-col items-center text-center px-6 py-8 rounded-2xl border animate-fade-in"
      style={{
        backgroundColor: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
        animationDelay: `${delay}ms`,
        animationFillMode: 'both',
      }}
    >
      {/* Corner accents */}
      <div
        className="absolute top-3 left-3 w-4 h-px opacity-50"
        style={{ backgroundColor: 'var(--color-gold)' }}
      />
      <div
        className="absolute top-3 left-3 w-px h-4 opacity-50"
        style={{ backgroundColor: 'var(--color-gold)' }}
      />
      <div
        className="absolute bottom-3 right-3 w-4 h-px opacity-50"
        style={{ backgroundColor: 'var(--color-gold)' }}
      />
      <div
        className="absolute bottom-3 right-3 w-px h-4 opacity-50"
        style={{ backgroundColor: 'var(--color-gold)' }}
      />

      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 border"
        style={{
          backgroundColor: 'rgba(212, 168, 83, 0.08)',
          borderColor: 'rgba(212, 168, 83, 0.25)',
        }}
      >
        <Icon size={20} style={{ color: 'var(--color-gold)' }} />
      </div>
      <p
        className="text-[10px] tracking-[0.3em] uppercase mb-3 font-medium"
        style={{ color: 'var(--color-gold)' }}
      >
        {sublabel}
      </p>
      <div
        className="text-5xl md:text-6xl font-bold tabular-nums leading-none mb-3"
        style={{ color: 'var(--color-text)' }}
      >
        {displayed}
        <span
          className="text-2xl md:text-3xl ml-1"
          style={{ color: 'var(--color-gold)' }}
        >
          {suffix}
        </span>
      </div>
      <div
        className="h-px w-10 opacity-40 mb-3"
        style={{ backgroundColor: 'var(--color-gold)' }}
      />
      <div
        className="text-sm"
        style={{ color: 'var(--color-text-secondary)' }}
      >
        {label}
      </div>
    </div>
  )
}

interface StatsCounterProps {
  totalCases: number
  totalOrgs: number
  yearRange: { min: number; max: number }
}

export default function StatsCounter({
  totalCases,
  totalOrgs,
  yearRange,
}: StatsCounterProps) {
  const t = useT()
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, var(--color-gold) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <p
            className="text-xs tracking-[0.3em] uppercase mb-4 font-medium"
            style={{ color: 'var(--color-gold)' }}
          >
            {t.sections.byTheNumbersEyebrow}
          </p>
          <div className="flex items-center justify-center gap-3 md:gap-4">
            <div
              className="hidden sm:block h-px w-12 opacity-40"
              style={{ backgroundColor: 'var(--color-gold)' }}
            />
            <h2 className="text-2xl md:text-3xl font-bold">
              {t.sections.byTheNumbersTitle}{' '}
              <span style={{ color: 'var(--color-gold)' }}>
                {t.sections.byTheNumbersAccent}
              </span>
            </h2>
            <div
              className="hidden sm:block h-px w-12 opacity-40"
              style={{ backgroundColor: 'var(--color-gold)' }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          <StatItem
            icon={Archive}
            sublabel="Total Cases"
            label={t.stats.totalCases}
            value={totalCases}
            suffix={t.stats.totalCasesSuffix}
            delay={0}
          />
          <StatItem
            icon={Building2}
            sublabel="Partner Orgs"
            label={t.stats.partnerOrgs}
            value={totalOrgs}
            suffix={t.stats.partnerOrgsSuffix}
            delay={100}
          />
          <StatItem
            icon={Clock}
            sublabel="Time Span"
            label={t.stats.timeSpan}
            value={yearRange.max - yearRange.min + 1}
            suffix={t.stats.timeSpanSuffix}
            delay={200}
          />
        </div>
      </div>
    </section>
  )
}
