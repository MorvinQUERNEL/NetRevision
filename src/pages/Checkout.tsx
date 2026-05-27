import { useState } from 'react'
import { useSearchParams, useNavigate, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CreditCard, Lock, CheckCircle2, AlertCircle, ArrowLeft, Zap } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import { useSubscriptionStore } from '../stores/subscriptionStore'
import { useTranslation } from '../hooks/useTranslation'
import SEO from '../components/SEO'
import NeonOrbs from '../components/NeonOrbs'

export default function Checkout() {
  const { isAuthenticated } = useAuthStore()
  const { subscription, isLoading, error, clearError } = useSubscriptionStore()
  const [selectedInterval, setSelectedInterval] = useState<'month' | 'year'>('month')
  const [isProcessing, setIsProcessing] = useState(false)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { t } = useTranslation()

  if (!isAuthenticated) return <Navigate to="/login" />

  // Récupération du plan depuis les params ou défaut
  const planFromParams = (searchParams.get('plan') as 'month' | 'year') || 'month'

  const plans: Record<string, { name: string; price: number; currency: string; billing: string; interval: 'month' | 'year'; savings?: string; features: string[] }> = {
    month: {
      name: 'Plan Mensuel',
      price: 19.99,
      currency: '€',
      billing: '/mois',
      interval: 'month' as const,
      features: [
        'Accès à tous les chapitres',
        'Quiz illimitées',
        'Simulateur CLI illimité',
        'Accès aux examens',
        'Certificats de réussite',
        'Révision espacée',
        'Mini-jeux et CTF',
      ],
    },
    year: {
      name: 'Plan Annuel',
      price: 149,
      currency: '€',
      billing: '/an',
      interval: 'year' as const,
      savings: '38%',
      features: [
        'Accès à tous les chapitres',
        'Quiz illimitées',
        'Simulateur CLI illimité',
        'Accès aux examens',
        'Certificats de réussite',
        'Révision espacée',
        'Mini-jeux et CTF',
        'Support prioritaire',
      ],
    },
  }

  const currentPlan = plans[selectedInterval]

  const handleCheckout = async () => {
    clearError()
    setIsProcessing(true)
    try {
      const checkout_url = await useSubscriptionStore.getState().createCheckoutSession(selectedInterval)
      window.location.href = checkout_url
    } catch (err: any) {
      console.error('Checkout error:', err)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div style={{ paddingTop: 56, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      <SEO
        title={t('Paiement - NetRevision', 'Checkout - NetRevision')}
        description={t('Mettez à niveau votre compte NetRevision pour accéder à tous les contenus premium.', 'Upgrade your NetRevision account to access all premium content.')}
        url="/checkout"
      />

      <NeonOrbs color="#00e5a0" intensity={0.3} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          width: '100%',
          maxWidth: 800,
          padding: '32px 24px',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 32,
            padding: '8px 0',
            background: 'none',
            border: 'none',
            color: 'var(--accent)',
            cursor: 'pointer',
            fontSize: 14,
            fontFamily: 'var(--font-body)',
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-hover)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--accent)')}
        >
          <ArrowLeft size={16} />
          {t('Retour', 'Back')}
        </button>

        {/* Header */}
        <div style={{ marginBottom: 40, textAlign: 'center' }}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 56,
              height: 56,
              borderRadius: 12,
              background: 'rgba(0, 229, 160, 0.1)',
              marginBottom: 20,
              margin: '0 auto 20px',
            }}
          >
            <Zap size={28} style={{ color: 'var(--accent)' }} />
          </motion.div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 32, fontWeight: 700, marginBottom: 8, letterSpacing: '-0.5px' }}>
            {t('Choisissez votre plan', 'Choose your plan')}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
            {t('Débloquez tous les contenus premium et accélérez votre apprentissage.', 'Unlock all premium content and accelerate your learning.')}
          </p>
        </div>

        {/* Plan selector */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginBottom: 40 }}>
          {Object.entries(plans).map(([key, plan]) => (
            <motion.div
              key={key}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedInterval(key as 'month' | 'year')}
              style={{
                padding: 24,
                borderRadius: 16,
                border: `2px solid ${selectedInterval === key ? 'var(--accent)' : 'var(--border)'}`,
                background: selectedInterval === key
                  ? 'rgba(0, 229, 160, 0.05)'
                  : 'rgba(15, 19, 40, 0.4)',
                backdropFilter: 'blur(20px)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                position: 'relative',
              }}
            >
              {plan.savings && (
                <div style={{
                  position: 'absolute',
                  top: -12,
                  right: 20,
                  background: 'var(--accent)',
                  color: 'var(--bg-primary)',
                  padding: '4px 12px',
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 600,
                }}>
                  Économisez {plan.savings}
                </div>
              )}

              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 600, marginBottom: 12 }}>
                {plan.name}
              </h3>

              <div style={{ marginBottom: 20 }}>
                <span style={{ fontSize: 36, fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                  {plan.price}
                </span>
                <span style={{ color: 'var(--text-secondary)', marginLeft: 4 }}>
                  {plan.currency}
                </span>
                <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
                  {plan.billing}
                </span>
              </div>

              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {plan.features.map((feature, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: 'flex',
                      gap: 8,
                      marginBottom: 12,
                      fontSize: 14,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <CheckCircle2 size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
                    {feature}
                  </li>
                ))}
              </ul>

              <div style={{
                marginTop: 20,
                paddingTop: 20,
                borderTop: `1px solid ${selectedInterval === key ? 'var(--accent)' : 'var(--border)'}`,
              }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleCheckout()
                  }}
                  disabled={isProcessing || isLoading}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 8,
                    border: 'none',
                    background: selectedInterval === key ? 'var(--accent)' : 'var(--border)',
                    color: selectedInterval === key ? 'var(--bg-primary)' : 'var(--text-secondary)',
                    fontWeight: 600,
                    cursor: isProcessing || isLoading ? 'not-allowed' : 'pointer',
                    opacity: isProcessing || isLoading ? 0.5 : 1,
                    transition: 'all 0.2s',
                    fontSize: 14,
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {isProcessing || isLoading ? 'Traitement...' : 'Souscrire maintenant'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Error message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              padding: 16,
              borderRadius: 12,
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              display: 'flex',
              gap: 12,
              marginBottom: 24,
            }}
          >
            <AlertCircle size={20} style={{ color: 'var(--error)', flexShrink: 0 }} />
            <div style={{ color: 'var(--error)', fontSize: 14 }}>{error}</div>
          </motion.div>
        )}

        {/* Security section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            padding: 20,
            borderRadius: 12,
            background: 'rgba(15, 19, 40, 0.3)',
            border: '1px solid var(--border)',
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
            <Lock size={16} style={{ color: 'var(--accent)' }} />
            <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
              {t('Paiement sécurisé', 'Secure payment')}
            </span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>
            {t('Vos données de paiement sont traitées de manière sécurisée par Stripe.', 'Your payment data is securely processed by Stripe.')}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 12 }}>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>🔒 SSL Secure</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>✓ Stripe Verified</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>✓ PCI Compliant</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
