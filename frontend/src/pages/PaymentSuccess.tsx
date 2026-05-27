import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight, Calendar, Package, Mail } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import { useSubscriptionStore } from '../stores/subscriptionStore'
import { useTranslation } from '../hooks/useTranslation'
import SEO from '../components/SEO'

export default function PaymentSuccess() {
  const { isAuthenticated, user } = useAuthStore()
  const { subscription, fetchSubscriptionStatus } = useSubscriptionStore()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [isLoading, setIsLoading] = useState(true)
  const { t } = useTranslation()

  const sessionId = searchParams.get('session_id')

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        // Attendre un peu pour que le backend ait le temps de traiter le paiement
        await new Promise((resolve) => setTimeout(resolve, 1000))
        await fetchSubscriptionStatus()
        setIsLoading(false)
      } catch (error) {
        console.error('Erreur lors de la vérification du paiement:', error)
        setIsLoading(false)
      }
    }

    if (isAuthenticated) {
      verifyPayment()
    }
  }, [isAuthenticated, fetchSubscriptionStatus])

  if (!isAuthenticated) return <Navigate to="/login" />

  const handleAccessFormation = () => {
    navigate('/formations')
  }

  // Animation du checkmark
  const checkmarkVariants: import('framer-motion').Variants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        delay: 0.3,
        type: 'spring',
        stiffness: 200,
        damping: 15,
      },
    },
  }

  const pulseVariants = {
    hidden: { scale: 1, opacity: 0 },
    visible: {
      opacity: [0, 1, 0],
      transition: {
        delay: 0.8,
        duration: 2,
        repeat: Infinity,
      },
    },
  }

  return (
    <div style={{
      paddingTop: 56,
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <SEO
        title={t('Paiement réussi - NetRevision', 'Payment Success - NetRevision')}
        description={t('Votre abonnement est maintenant activé!', 'Your subscription is now active!')}
        url="/payment/success"
      />

      {/* Background orbs */}
      <div style={{
        position: 'absolute',
        width: 400,
        height: 400,
        background: 'radial-gradient(circle, rgba(0, 229, 160, 0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        top: '10%',
        left: '10%',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        width: 300,
        height: 300,
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        bottom: '5%',
        right: '5%',
        pointerEvents: 'none',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          width: '100%',
          maxWidth: 600,
          padding: '40px 24px',
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
        }}
      >
        {/* Checkmark animation */}
        <motion.div
          variants={checkmarkVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: 'rgba(0, 229, 160, 0.1)',
            marginBottom: 32,
            margin: '0 auto 32px',
          }}
        >
          <motion.div
            variants={pulseVariants}
            initial="hidden"
            animate="visible"
            style={{
              position: 'absolute',
              width: 120,
              height: 120,
              borderRadius: '50%',
              border: '2px solid var(--accent)',
            }}
          />
          <CheckCircle2 size={64} style={{ color: 'var(--accent)' }} />
        </motion.div>

        {/* Main content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 40,
            fontWeight: 700,
            marginBottom: 12,
            letterSpacing: '-0.5px',
            background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            {t('Bienvenue Premium!', 'Welcome to Premium!')}
          </h1>

          <p style={{
            fontSize: 18,
            color: 'var(--text-secondary)',
            marginBottom: 40,
            lineHeight: 1.6,
          }}>
            {t('Votre abonnement est maintenant activé. Préparez-vous à débloquer tout votre potentiel avec l\'accès complet à NetRevision!',
              'Your subscription is now active. Get ready to unlock your full potential with complete access to NetRevision!')}
          </p>
        </motion.div>

        {/* Subscription details */}
        {!isLoading && subscription && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            style={{
              padding: 24,
              borderRadius: 16,
              background: 'rgba(15, 19, 40, 0.4)',
              border: '1px solid var(--border)',
              backdropFilter: 'blur(20px)',
              marginBottom: 32,
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 20 }}>
              {/* Plan */}
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 8,
                  color: 'var(--accent)',
                  fontWeight: 600,
                  fontSize: 12,
                }}>
                  <Package size={16} />
                  {t('PLAN', 'PLAN')}
                </div>
                <div style={{
                  fontSize: 18,
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  textTransform: 'capitalize',
                }}>
                  {subscription.interval === 'month' ? t('Mensuel', 'Monthly') : t('Annuel', 'Yearly')}
                </div>
              </div>

              {/* Amount */}
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 8,
                  color: 'var(--accent)',
                  fontWeight: 600,
                  fontSize: 12,
                }}>
                  <span>{subscription.currency?.toUpperCase() || 'EUR'}</span>
                </div>
                <div style={{
                  fontSize: 18,
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                }}>
                  {subscription.amount ? `${subscription.amount.toFixed(2)}` : 'N/A'}
                </div>
              </div>

              {/* Renewal date */}
              {subscription.currentPeriodEnd && (
                <div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 8,
                    color: 'var(--accent)',
                    fontWeight: 600,
                    fontSize: 12,
                  }}>
                    <Calendar size={16} />
                    {t('RENOUVELLEMENT', 'RENEWAL')}
                  </div>
                  <div style={{
                    fontSize: 14,
                    fontWeight: 600,
                  }}>
                    {new Date(subscription.currentPeriodEnd).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          style={{
            padding: 24,
            borderRadius: 16,
            background: 'rgba(0, 229, 160, 0.05)',
            border: '1px solid rgba(0, 229, 160, 0.2)',
            marginBottom: 32,
          }}
        >
          <h3 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 16,
            fontWeight: 600,
            marginBottom: 16,
            color: 'var(--accent)',
          }}>
            {t('Vous avez accès à:', 'You now have access to:')}
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12,
            textAlign: 'left',
          }}>
            {[
              t('✓ Tous les chapitres de cours', '✓ All course chapters'),
              t('✓ Quiz illimitées', '✓ Unlimited quizzes'),
              t('✓ Simulateur Cisco illimité', '✓ Unlimited Cisco simulator'),
              t('✓ Accès aux examens CCNA', '✓ CCNA exams access'),
              t('✓ Certificats de réussite', '✓ Completion certificates'),
              t('✓ Mini-jeux et défis', '✓ Mini-games and challenges'),
            ].map((feature, idx) => (
              <div key={idx} style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                {feature}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Confirmation email notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: 16,
            borderRadius: 12,
            background: 'rgba(15, 19, 40, 0.3)',
            border: '1px solid var(--border)',
            marginBottom: 32,
            fontSize: 14,
            color: 'var(--text-secondary)',
          }}
        >
          <Mail size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          <div>
            {t('Un email de confirmation a été envoyé à', 'A confirmation email has been sent to')} <strong>{user?.email}</strong>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          style={{
            display: 'flex',
            gap: 12,
            flexDirection: 'column',
          }}
        >
          <button
            onClick={handleAccessFormation}
            style={{
              width: '100%',
              padding: '16px 24px',
              borderRadius: 12,
              border: 'none',
              background: 'var(--accent)',
              color: 'var(--bg-primary)',
              fontWeight: 600,
              fontSize: 16,
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--accent-hover)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--accent)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            {t('Accéder à ma formation', 'Access my training')}
            <ArrowRight size={18} />
          </button>

          <button
            onClick={() => navigate('/profil')}
            style={{
              width: '100%',
              padding: '16px 24px',
              borderRadius: 12,
              border: '1px solid var(--border)',
              background: 'transparent',
              color: 'var(--text-primary)',
              fontWeight: 600,
              fontSize: 16,
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.background = 'rgba(0, 229, 160, 0.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.background = 'transparent'
            }}
          >
            {t('Gérer mon abonnement', 'Manage subscription')}
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}
