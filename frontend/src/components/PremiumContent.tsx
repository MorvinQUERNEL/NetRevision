import { ReactNode } from 'react'
import { Crown } from 'lucide-react'
import { usePremiumAccess } from '../hooks/usePremiumAccess'
import { useTranslation } from '../hooks/useTranslation'
import Paywall from './Paywall'

interface PremiumContentProps {
  children: ReactNode
  feature: string
  chapterIndex?: number
  fallback?: ReactNode
  title?: string
  description?: string
}

export default function PremiumContent({
  children,
  feature,
  chapterIndex,
  fallback,
  title,
  description,
}: PremiumContentProps) {
  const {
    checkAccess,
    showPaywall,
    closePaywall,
    isPaywallOpen,
    paywallFeature,
    paywallTitle,
    paywallDescription,
  } = usePremiumAccess()
  const { t } = useTranslation()

  const hasAccess = checkAccess(feature, chapterIndex)

  if (hasAccess) {
    return <>{children}</>
  }

  if (fallback) {
    return <>{fallback}</>
  }

  return (
    <>
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Blurred content preview */}
        <div style={{
          filter: 'blur(6px)',
          pointerEvents: 'none',
          userSelect: 'none',
          opacity: 0.4,
        }}>
          {children}
        </div>

        {/* Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, var(--bg-primary) 30%, transparent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{ textAlign: 'center', padding: 32, maxWidth: 420 }}>
            <div style={{
              width: 56,
              height: 56,
              background: 'var(--accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
            }}>
              <Crown size={28} color="var(--bg-primary)" />
            </div>

            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 8,
            }}>
              {title || t('Contenu Premium', 'Premium Content')}
            </h3>

            <p style={{
              fontSize: 14,
              color: 'var(--text-secondary)',
              marginBottom: 20,
              lineHeight: 1.6,
            }}>
              {description || t(
                'Ce contenu est disponible avec un abonnement Premium',
                'This content is available with a Premium subscription'
              )}
            </p>

            <button
              onClick={() => showPaywall(feature, title, description)}
              style={{
                padding: '12px 28px',
                background: 'var(--accent)',
                color: 'var(--bg-primary)',
                fontSize: 14,
                fontWeight: 700,
                fontFamily: 'var(--font-heading)',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                boxShadow: '0 0 25px var(--accent-glow)',
              }}
            >
              <Crown size={16} />
              {t('Passer à Premium', 'Upgrade to Premium')}
            </button>
          </div>
        </div>
      </div>

      <Paywall
        isOpen={isPaywallOpen}
        onClose={closePaywall}
        feature={paywallFeature}
        title={paywallTitle}
        description={paywallDescription}
      />
    </>
  )
}

// Specialized wrappers

export function PremiumChapter({ children, chapterIndex, chapterTitle }: {
  children: ReactNode
  chapterIndex: number
  chapterTitle?: string
}) {
  return (
    <PremiumContent
      feature="chapter-access"
      chapterIndex={chapterIndex}
      title={`Chapitre ${chapterIndex + 1} — Premium`}
      description={chapterTitle ? `Accédez au chapitre "${chapterTitle}" avec Premium` : undefined}
    >
      {children}
    </PremiumContent>
  )
}

export function PremiumQuiz({ children, quizTitle }: {
  children: ReactNode
  quizTitle?: string
}) {
  return (
    <PremiumContent
      feature="unlimited-quizzes"
      title="Quiz Premium"
      description={quizTitle ? `Quiz "${quizTitle}" disponible avec Premium` : 'Quiz illimités avec Premium'}
    >
      {children}
    </PremiumContent>
  )
}

export function PremiumExam({ children, examTitle }: {
  children: ReactNode
  examTitle?: string
}) {
  return (
    <PremiumContent
      feature="exams"
      title="Examens Premium"
      description={examTitle ? `Examen "${examTitle}" disponible avec Premium` : 'Accédez aux examens finaux'}
    >
      {children}
    </PremiumContent>
  )
}
