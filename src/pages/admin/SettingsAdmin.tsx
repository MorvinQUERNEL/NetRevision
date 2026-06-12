import { useState, useEffect } from 'react'
import { Gift, Lock, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { adminApi } from '../../services/adminApi'
import { useFeatureFlagsStore } from '../../stores/featureFlagsStore'

interface SettingsState {
  paywallEnabled: boolean
  updatedAt: string | null
  updatedBy: { email: string; firstName: string; lastName: string } | null
}

export function SettingsAdmin() {
  const [data, setData] = useState<SettingsState | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [confirming, setConfirming] = useState<boolean | null>(null)

  const fetchFlags = useFeatureFlagsStore((s) => s.fetch)

  useEffect(() => {
    adminApi.getSettings()
      .then((s) => setData({
        paywallEnabled: s.paywallEnabled,
        updatedAt: s.updatedAt,
        updatedBy: s.updatedBy ? { email: s.updatedBy.email, firstName: s.updatedBy.firstName, lastName: s.updatedBy.lastName } : null,
      }))
      .catch((e) => setError(e.message || 'Erreur de chargement'))
      .finally(() => setLoading(false))
  }, [])

  async function handleConfirm() {
    if (confirming === null || !data) return
    setSaving(true)
    setError(null)
    setSuccess(null)
    try {
      const res = await adminApi.updateSettings({ paywallEnabled: confirming })
      setData({ ...data, paywallEnabled: res.paywallEnabled, updatedAt: res.updatedAt })
      await fetchFlags()
      setSuccess(confirming ? 'Mode payant activé.' : 'Mode 100% gratuit activé.')
    } catch (e: any) {
      setError(e.message || 'Erreur lors de la mise à jour')
    } finally {
      setSaving(false)
      setConfirming(null)
    }
  }

  return (
    <>
      <AdminPageHeader title="Paramètres" subtitle="Configuration globale de la plateforme" />

      {loading && <div style={{ color: 'var(--text-muted)' }}>Chargement…</div>}

      {data && (
        <div style={{ maxWidth: 720 }}>
          <div style={{
            padding: 24,
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            marginBottom: 16,
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
              {data.paywallEnabled
                ? <Lock size={24} color="var(--text-secondary)" />
                : <Gift size={24} color="var(--accent)" />}
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: 16, margin: 0, marginBottom: 6, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                  Mode actuel : {data.paywallEnabled ? 'Payant' : 'Gratuit (tout débloqué)'}
                </h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                  {data.paywallEnabled
                    ? 'Les chapitres 4 et suivants sont verrouillés pour les utilisateurs sans abonnement Premium. Le paywall s’affiche au besoin.'
                    : 'Tous les chapitres, quiz, examens et outils sont accessibles à tous les utilisateurs sans aucune restriction. Aucun paywall ne s’affiche.'}
                </p>
                {data.updatedAt && (
                  <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 12, fontFamily: 'var(--font-mono)' }}>
                    Dernière modification : {new Date(data.updatedAt).toLocaleString('fr-FR')}
                    {data.updatedBy && <> · par {data.updatedBy.firstName} {data.updatedBy.lastName}</>}
                  </p>
                )}
              </div>
            </div>

            <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
              <button
                onClick={() => setConfirming(!data.paywallEnabled)}
                disabled={saving}
                style={{
                  padding: '10px 20px',
                  fontSize: 13,
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  background: data.paywallEnabled ? 'var(--accent)' : 'var(--bg-tertiary)',
                  color: data.paywallEnabled ? 'var(--bg-primary)' : 'var(--text-primary)',
                  border: data.paywallEnabled ? 'none' : '1px solid var(--border)',
                  cursor: saving ? 'not-allowed' : 'pointer',
                  fontWeight: 600,
                }}
              >
                {data.paywallEnabled ? 'Passer en mode 100% gratuit' : 'Réactiver le mode payant'}
              </button>
            </div>
          </div>

          {success && (
            <div style={{
              padding: 14, background: 'rgba(0, 229, 160, 0.08)', border: '1px solid var(--accent)',
              display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--text-primary)',
              marginBottom: 12,
            }}>
              <CheckCircle2 size={16} color="var(--accent)" /> {success}
            </div>
          )}
          {error && (
            <div style={{
              padding: 14, background: 'rgba(239, 68, 68, 0.08)', border: '1px solid var(--error)',
              display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--text-primary)',
              marginBottom: 12,
            }}>
              <AlertTriangle size={16} color="var(--error)" /> {error}
            </div>
          )}
        </div>
      )}

      {confirming !== null && data && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => !saving && setConfirming(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', padding: 28, maxWidth: 480, width: '90%' }}
          >
            <h3 style={{ fontSize: 17, margin: 0, marginBottom: 14, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
              Confirmer le changement
            </h3>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 20 }}>
              {confirming
                ? 'Tu vas réactiver le paywall. Les chapitres 4+ redeviendront verrouillés pour les utilisateurs free. Cette action est tracée dans l\'audit log.'
                : 'Tu vas passer le site en 100% gratuit. Tous les utilisateurs auront accès à tout le contenu immédiatement. Cette action est tracée dans l\'audit log.'}
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                onClick={() => setConfirming(null)}
                disabled={saving}
                style={{
                  padding: '8px 16px', background: 'transparent', border: '1px solid var(--border)',
                  color: 'var(--text-primary)', fontSize: 12, fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase', cursor: saving ? 'not-allowed' : 'pointer',
                }}
              >Annuler</button>
              <button
                onClick={handleConfirm}
                disabled={saving}
                style={{
                  padding: '8px 16px', background: 'var(--accent)', border: 'none',
                  color: 'var(--bg-primary)', fontSize: 12, fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase', cursor: saving ? 'not-allowed' : 'pointer', fontWeight: 600,
                }}
              >{saving ? 'Enregistrement…' : 'Confirmer'}</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
