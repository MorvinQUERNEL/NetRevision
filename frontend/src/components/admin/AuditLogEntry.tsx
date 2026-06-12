import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

export interface AuditLogEntryData {
  id: string
  action: string
  actorName?: string
  createdAt: string
  payload?: Record<string, unknown>
  ipAddress?: string | null
  userAgent?: string | null
}

interface AuditLogEntryProps {
  entry: AuditLogEntryData
}

function formatDateFR(iso: string): string {
  try {
    return new Date(iso).toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return iso
  }
}

export function AuditLogEntry({ entry }: AuditLogEntryProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      style={{
        border: '1px solid var(--border)',
        background: 'var(--bg-secondary)',
        marginBottom: '8px',
      }}
    >
      {/* En-tête cliquable */}
      <button
        onClick={() => setExpanded((v) => !v)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '12px 16px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'var(--accent)',
              whiteSpace: 'nowrap',
            }}
          >
            {entry.action}
          </span>
          {entry.actorName && (
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                color: 'var(--text-secondary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              par {entry.actorName}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'var(--text-muted)',
            }}
          >
            {formatDateFR(entry.createdAt)}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </span>
        </div>
      </button>

      {/* Contenu déplié */}
      {expanded && (
        <div
          style={{
            borderTop: '1px solid var(--border)',
            padding: '16px',
          }}
        >
          {entry.payload && Object.keys(entry.payload).length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  margin: '0 0 6px',
                }}
              >
                Payload
              </p>
              <pre
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  color: 'var(--text-primary)',
                  background: 'var(--bg-tertiary)',
                  padding: '12px',
                  margin: 0,
                  overflowX: 'auto',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {JSON.stringify(entry.payload, null, 2)}
              </pre>
            </div>
          )}

          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            {entry.ipAddress && (
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  IP
                </span>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    color: 'var(--text-secondary)',
                    margin: '4px 0 0',
                  }}
                >
                  {entry.ipAddress}
                </p>
              </div>
            )}
            {entry.userAgent && (
              <div style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  User-Agent
                </span>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '12px',
                    color: 'var(--text-secondary)',
                    margin: '4px 0 0',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {entry.userAgent}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
