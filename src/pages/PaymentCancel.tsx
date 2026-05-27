import { useNavigate, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AlertCircle, ArrowLeft, Zap, Crown, BookOpen, Award, Flame } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import { useTranslation } from '../hooks/useTranslation'
import SEO from '../components/SEO'

export default function PaymentCancel() {
  const { isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const { t } = useTranslation()

  if (!isAuthenticated) return <Navigate to="/login" />

  const benefits = [
    {
      icon: <BookOpen size={24} />,
      title: t('Accès illimité', 'Unlimited access'),
      desc: t('À tous les chapitres et cours', 'To all chapters and courses'),
    },
    {
      icon: <Zap size={24} />,
      title: t('Quiz illimitées', 'Unlimited quizzes'),
      desc: t('Améliorez vos connaissances sans limite', 'Improve your knowledge without limits'),
    },
    {
      icon: <Award size={24} />,
      title: t('Certificats', 'Certificates'),
      desc: t('Obtenez des certificats de réussite', 'Get completion certificates'),
    },
    {
      icon: <Flame size={24} />,
      title: t('Simulateur CLI', 'CLI Simulator'),
      desc: t('Simulateur Cisco illimité', 'Unlimited Cisco simulator'),
    },
  ]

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
        title={t('Paiement annulé - NetRevision', 'Payment Cancelled - NetRevision')}
        description={t('Votre paiement a été annulé. Vous pouvez réessayer quand vous voulez.', 'Your payment was cancelled. You can try again anytime.')}
        url="/payment/cancel"
      />

      {/* Background orbs */}
      <div style={{
        position: 'absolute',
        width: 400,
        height: 400,
        background: 'radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        top: '10%',
        right: '10%',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        width: 300,
        height: 300,
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        bottom: '5%',
        left: '5%',
        pointerEvents: 'none',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          width: '100%',
          maxWidth: 700,
          padding: '40px 24px',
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

        {/* Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 80,
            height: 80,
            borderRadius: 16,
            background: 'rgba(245, 158, 11, 0.1)',
            marginBottom: 28,
            margin: '0 auto 28px',
          }}
        >
          <AlertCircle size={40} style={{ color: 'var(--accent-warm)' }} />
        </motion.div>

        {/* Header */}
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 36,
          fontWeight: 700,
          marginBottom: 12,
          letterSpacing: '-0.5px',
          textAlign: 'center',
        }}>
          {t('Paiement annulé', 'Payment Cancelled')}
        </h1>

        <p style={{
          fontSize: 18,
          color: 'var(--text-secondary)',
          marginBottom: 32,
          textAlign: 'center',
          lineHeight: 1.6,
        }}>
          {t('Pas de soucis ! Votre paiement n\'a pas été traité. Vous pouvez réessayer quand vous êtes prêt.',
            'No worries! Your payment was not processed. You can try again whenever you\'re ready.')}
        </p>

        {/* What happened section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            padding: 24,
            borderRadius: 16,
            background: 'rgba(15, 19, 40, 0.4)',
            border: '1px solid var(--border)',
            backdropFilter: 'blur(20px)',
            marginBottom: 40,
          }}
        >
          <h3 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 16,
            fontWeight: 600,
            marginBottom: 16,
          }}>
            {t('Voici ce qui s\'est passé:', 'Here\'s what happened:')}
          </h3>

          <ul style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
          }}>
            {[
              t('Vous avez annulé la transaction de paiement', 'You cancelled the payment transaction'),
              t('Aucun montant n\'a été débité de votre compte', 'No amount was charged to your account'),
              t('Vous pouvez réessayer à tout moment', 'You can try again anytime'),
            ].map((item, idx) => (
              <li
                key={idx}
                style={{
                  display: 'flex',
                  gap: 12,
                  marginBottom: idx < 2 ? 12 : 0,
                  fontSize: 14,
                  color: 'var(--text-secondary)',
                }}
              >
                <span style={{ color: 'var(--text-muted)' }}>→</span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Benefits reminder */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 18,
            fontWeight: 600,
            marginBottom: 24,
            textAlign: 'center',
          }}>
            {t('Retrouvez ces avantages en premium :', 'Get these benefits with premium:')}
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 16,
            marginBottom: 40,
          }}>
            {benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + idx * 0.1 }}
                style={{
                  padding: 20,
                  borderRadius: 12,
                  background: 'rgba(0, 229, 160, 0.05)',
                  border: '1px solid rgba(0, 229, 160, 0.2)',
                  textAlign: 'center',
                }}
              >
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 48,
                  height: 48,
                  borderRadius: 10,
                  background: 'rgba(0, 229, 160, 0.1)',
                  marginBottom: 12,
                  color: 'var(--accent)',
                }}>
                  {benefit.icon}
                </div>
                <h4 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 14,
                  fontWeight: 600,
                  marginBottom: 6,
                }}>
                  {benefit.title}
                </h4>
                <p style={{
                  fontSize: 12,
                  color: 'var(--text-secondary)',
                  margin: 0,
                  lineHeight: 1.4,
                }}>
                  {benefit.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{
            display: 'flex',
            gap: 12,
            flexDirection: 'column',
          }}
        >
          <button
            onClick={() => navigate('/checkout')}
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
            <Crown size={18} />
            {t('Réessayer maintenant', 'Try again now')}
          </button>

          <button
            onClick={() => navigate('/formations')}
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
            {t('Continuer en version gratuite', 'Continue with free version')}
          </button>
        </motion.div>

        {/* Support note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{
            fontSize: 13,
            color: 'var(--text-muted)',
            textAlign: 'center',
            marginTop: 32,
          }}
        >
          {t('Des questions? Contactez notre support:', 'Questions? Contact our support:')} <strong>support@netrevision.fr</strong>
        </motion.p>
      </motion.div>
    </div>
  )
}
