'use client'

import { useT } from '@/i18n/LanguageProvider'

export default function SkipToContent() {
  const t = useT()
  return (
    <a
      href="#main-content"
      className="absolute left-4 -top-24 z-[100] inline-flex items-center min-h-[44px] px-4 rounded-lg font-bold focus:top-4"
      style={{ backgroundColor: 'var(--color-gold)', color: '#141414' }}
    >
      {t.skipToContent}
    </a>
  )
}
