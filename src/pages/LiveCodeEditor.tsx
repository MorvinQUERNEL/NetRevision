import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, RotateCcw, Code2, Eye } from 'lucide-react'
import { useTranslation } from '../hooks/useTranslation'

const DEFAULT_HTML = `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
      background: #f0f0f0;
    }
    .card {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 4px 24px rgba(0,0,0,0.1);
      text-align: center;
    }
    h1 { color: #333; margin-bottom: 0.5rem; }
    p { color: #666; }
    button {
      margin-top: 1rem;
      padding: 0.5rem 1.5rem;
      background: #8b5cf6;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 1rem;
    }
    button:hover { background: #7c3aed; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello World!</h1>
    <p>Modifiez ce code et cliquez sur Executer</p>
    <button onclick="alert('Bravo!')">Cliquez-moi</button>
  </div>
</body>
</html>`

export default function LiveCodeEditor() {
  const { t } = useTranslation()
  const [code, setCode] = useState(DEFAULT_HTML)
  const [preview, setPreview] = useState(code)

  const runCode = () => {
    setPreview(code)
  }

  useEffect(() => { setPreview(code) }, [])

  return (
    <div style={{ paddingTop: 56 }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '48px 24px 80px' }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)',
            textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 12,
          }}>
            {t('// editeur de code live', '// live code editor')}
          </div>
          <h1 style={{
            fontFamily: 'var(--font-heading)', fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 700, letterSpacing: '-1px', marginBottom: 8,
          }}>
            {t('Editeur de Code Live', 'Live Code Editor')}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 32 }}>
            {t(
              'Ecrivez du HTML, CSS et JavaScript et voyez le resultat en temps reel.',
              'Write HTML, CSS and JavaScript and see the result in real time.'
            )}
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, minHeight: 500 }} className="editor-grid">
          {/* Code editor */}
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '8px 16px', borderBottom: '1px solid var(--border)',
              fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)',
              textTransform: 'uppercase', letterSpacing: '0.5px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Code2 size={14} style={{ color: 'var(--accent)' }} />
                {t('Code', 'Code')}
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button
                  onClick={runCode}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 4,
                    padding: '4px 12px', background: 'var(--accent)', color: '#080b1a',
                    border: 'none', fontFamily: 'var(--font-mono)', fontSize: 11,
                    fontWeight: 600, cursor: 'pointer',
                  }}
                >
                  <Play size={12} /> {t('Executer', 'Run')}
                </button>
                <button
                  onClick={() => { setCode(DEFAULT_HTML); setTimeout(runCode, 100) }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 4,
                    padding: '4px 8px', background: 'transparent', color: 'var(--text-muted)',
                    border: '1px solid var(--border)', fontFamily: 'var(--font-mono)',
                    fontSize: 11, cursor: 'pointer',
                  }}
                >
                  <RotateCcw size={12} />
                </button>
              </div>
            </div>
            <textarea
              value={code}
              onChange={e => setCode(e.target.value)}
              spellCheck={false}
              style={{
                flex: 1, resize: 'none', padding: 16,
                background: 'var(--bg-primary)', color: 'var(--text-primary)',
                fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.6,
                border: 'none', outline: 'none', tabSize: 2,
              }}
              onKeyDown={e => {
                if (e.key === 'Tab') {
                  e.preventDefault()
                  const start = e.currentTarget.selectionStart
                  const end = e.currentTarget.selectionEnd
                  setCode(code.substring(0, start) + '  ' + code.substring(end))
                  setTimeout(() => {
                    e.currentTarget.selectionStart = e.currentTarget.selectionEnd = start + 2
                  })
                }
              }}
            />
          </div>

          {/* Preview */}
          <div style={{ background: '#fff', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 16px', borderBottom: '1px solid var(--border)',
              fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)',
              textTransform: 'uppercase', letterSpacing: '0.5px',
              background: 'var(--bg-secondary)',
            }}>
              <Eye size={14} style={{ color: 'var(--accent)' }} />
              {t('Apercu', 'Preview')}
            </div>
            <iframe
              srcDoc={preview}
              sandbox="allow-scripts allow-modals"
              style={{ flex: 1, border: 'none', width: '100%', background: '#fff' }}
              title="preview"
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .editor-grid { grid-template-columns: 1fr !important; min-height: 300px !important; }
        }
      `}</style>
    </div>
  )
}
