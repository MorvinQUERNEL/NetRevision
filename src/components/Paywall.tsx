import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Crown, Check, Zap, Shield } from 'lucide-react'
import { useSubscriptionStore } from '../stores/subscriptionStore'
import { useFeatureFlagsStore } from '../stores/featureFlagsStore'
import { useTranslation } from '../hooks/useTranslation'

interface PaywallProps {
  isOpen: boolean
  onClose: () => void
  feature: string
  title?: string
  description?: string
}

export default function Paywall({ isOpen, onClose, feature, title, description }: PaywallProps) {
  const { createCheckoutSession, isLoading } = useSubscriptionStore()
  const paywallEnabled = useFeatureFlagsStore((s) => s.paywallEnabled)
  const { t } = useTranslation()
  const [selectedPlan, setSelectedPlan] = useState<'month' | 'year'>('year')

  if (!isOpen) return null
  if (!paywallEnabled) return null

  const handleUpgrade = async () => {
    try {
      const checkoutUrl = await createCheckoutSession(selectedPlan)
      window.location.href = checkoutUrl
    } catch (error) {
      console.error('Checkout error:', error)
    }
  }

  const monthlyPrice = 19.99
  const yearlyPrice = 149
  const yearlySavings = Math.round(monthlyPrice * 12 - yearlyPrice)

  const features = [
    t('Accès aux 87 chapitres complets', 'Access to all 87 chapters'),
    t('Quiz et examens illimités', 'Unlimited quizzes and exams'),
    t('Simulateur CLI sans limite', 'Unlimited CLI simulator'),
    t('Certificats PDF personnalisés', 'Custom PDF certificates'),
    t('Mini-jeux exclusifs', 'Exclusive mini-games'),
    t('CTF Challenges avancés', 'Advanced CTF challenges'),
    t('Support prioritaire', 'Priority support'),
    t('Suivi progression avancé', 'Advanced progress tracking'),
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
          onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
              maxWidth: 640,
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >
            {/* Accent bar top */}
            <div style={{ height: 3, background: 'linear-gradient(90deg, var(--accent), #a855f7)' }} />

            {/* Header */}
            <div style={{
              padding: '24px 28px 20px',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 16,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 42,
                  height: 42,
                  background: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Crown size={20} color="var(--bg-primary)" />
                </div>
                <div>
                  <h2 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 22,
                    fontWeight: 700,
                    marginBottom: 2,
                  }}>
                    {title || t('Passez à Premium', 'Upgrade to Premium')}
                  </h2>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    {description || t('Débloquez tout le potentiel de NetRevision', 'Unlock the full potential of NetRevision')}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                style={{
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div style={{ padding: '24px 28px 28px' }}>
              {/* Feature context */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 16px',
                background: `var(--accent)08`,
                border: '1px solid var(--accent)',
                borderLeftWidth: 3,
                marginBottom: 28,
              }}>
                <Zap size={16} color="var(--accent)" style={{ flexShrink: 0 }} />
                <p style={{ fontSize: 13, color: 'var(--text-primary)' }}>
                  {t('Cette fonctionnalité nécessite un compte Premium', 'This feature requires a Premium account')}
                </p>
              </div>

              {/* Plan selection */}
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--accent)',
                textTransform: 'uppercase',
                letterSpacing: '1.5px',
                marginBottom: 14,
              }}>
                {t('// choisissez votre plan', '// choose your plan')}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, marginBottom: 28 }} className="paywall-plans">
                {/* Monthly */}
                <button
                  onClick={() => setSelectedPlan('month')}
                  style={{
                    padding: '18px 16px',
                    background: selectedPlan === 'month' ? `var(--accent)0a` : 'var(--bg-tertiary)',
                    border: selectedPlan === 'month' ? '2px solid var(--accent)' : '2px solid var(--border)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                      {t('Mensuel', 'Monthly')}
                    </span>
                    <div style={{
                      width: 16,
                      height: 16,
                      border: selectedPlan === 'month' ? '5px solid var(--accent)' : '2px solid var(--text-muted)',
                    }} />
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: 28, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>
                    {monthlyPrice}€
                    <span style={{ fontSize: 13, fontWeight: 400, color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>
                      /{t('mois', 'mo')}
                    </span>
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {t('Facturation mensuelle', 'Billed monthly')}
                  </p>
                </button>

                {/* Yearly */}
                <button
                  onClick={() => setSelectedPlan('year')}
                  style={{
                    padding: '18px 16px',
                    background: selectedPlan === 'year' ? `var(--accent)0a` : 'var(--bg-tertiary)',
                    border: selectedPlan === 'year' ? '2px solid var(--accent)' : '2px solid var(--border)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s',
                    position: 'relative',
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: -1,
                    right: -1,
                    padding: '3px 10px',
                    background: 'var(--accent)',
                    color: 'var(--bg-primary)',
                    fontSize: 10,
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    letterSpacing: '0.5px',
                  }}>
                    -2 {t('MOIS', 'MO')}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                      {t('Annuel', 'Yearly')}
                    </span>
                    <div style={{
                      width: 16,
                      height: 16,
                      border: selectedPlan === 'year' ? '5px solid var(--accent)' : '2px solid var(--text-muted)',
                    }} />
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: 28, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>
                    {yearlyPrice}€
                    <span style={{ fontSize: 13, fontWeight: 400, color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>
                      /{t('an', 'yr')}
                    </span>
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>
                    {t(`Économisez ${yearlySavings}€/an`, `Save €${yearlySavings}/yr`)}
                  </p>
                </button>
              </div>

              {/* Features list */}
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--accent)',
                textTransform: 'uppercase',
                letterSpacing: '1.5px',
                marginBottom: 14,
              }}>
                {t('// ce que vous débloquez', '// what you unlock')}
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0 24px',
                marginBottom: 24,
              }} className="paywall-features">
                {features.map((feat, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '7px 0',
                  }}>
                    <div style={{
                      width: 18,
                      height: 18,
                      background: 'var(--accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Check size={11} color="var(--bg-primary)" strokeWidth={3} />
                    </div>
                    <span style={{ fontSize: 13, color: 'var(--text-primary)' }}>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Guarantee */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '14px 16px',
                background: 'var(--bg-primary)',
                border: '1px solid var(--border)',
                marginBottom: 24,
              }}>
                <Shield size={18} color="var(--accent)" style={{ flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 1 }}>
                    {t('Garantie 30 jours', '30-day guarantee')}
                  </p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {t('Annulation à tout moment, remboursement intégral', 'Cancel anytime, full refund')}
                  </p>
                </div>
              </div>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleUpgrade}
                disabled={isLoading}
                style={{
                  width: '100%',
                  padding: '14px 24px',
                  background: 'var(--accent)',
                  color: 'var(--bg-primary)',
                  fontSize: 15,
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  border: 'none',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  opacity: isLoading ? 0.6 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  boxShadow: '0 0 30px var(--accent-glow)',
                }}
              >
                {isLoading ? (
                  <>
                    <div style={{
                      width: 16,
                      height: 16,
                      border: '2px solid var(--bg-primary)',
                      borderTopColor: 'transparent',
                      animation: 'spin 0.6s linear infinite',
                    }} />
                    {t('Création de la session...', 'Creating session...')}
                  </>
                ) : (
                  <>
                    <Crown size={18} />
                    {t('Passer à Premium', 'Upgrade to Premium')} — {selectedPlan === 'year' ? `${yearlyPrice}€/${t('an', 'yr')}` : `${monthlyPrice}€/${t('mois', 'mo')}`}
                  </>
                )}
              </motion.button>

              <p style={{
                textAlign: 'center',
                fontSize: 11,
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
                marginTop: 14,
              }}>
                {t('Paiement sécurisé par Stripe · Annulation à tout moment', 'Secure payment via Stripe · Cancel anytime')}
              </p>
            </div>
          </motion.div>

          <style>{`
            @keyframes spin { to { transform: rotate(360deg); } }
            @media (max-width: 540px) {
              .paywall-plans { grid-template-columns: 1fr !important; }
              .paywall-features { grid-template-columns: 1fr !important; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
