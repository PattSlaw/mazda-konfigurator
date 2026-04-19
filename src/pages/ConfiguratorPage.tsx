import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import type { ModelData } from '../types/model'
import ModelConfigurator from '../components/ModelConfigurator'

const modelLoaders: Record<string, () => Promise<unknown>> = {
  cx60: () => import('../data/cx60.json'),
  cx5:  () => import('../data/cx5.json'),
  cx30: () => import('../data/cx30.json'),
  cx80: () => import('../data/cx80.json'),
}

export default function ConfiguratorPage() {
  const { model } = useParams<{ model: string }>()
  const navigate = useNavigate()
  const [data, setData] = useState<ModelData | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    const loader = model ? modelLoaders[model] : undefined
    if (!loader) { setError(true); return }
    loader()
      .then(raw => {
        const m = (raw as { default: ModelData }).default
        if (m._stub) { setError(true); return }
        setData(m)
      })
      .catch(() => setError(true))
  }, [model])

  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
        flexDirection: 'column',
        gap: '16px',
        color: 'var(--text-2)',
      }}>
        <div style={{ fontSize: '28px' }}>🚧</div>
        <div style={{ fontSize: '15px', fontWeight: 600 }}>Dane w przygotowaniu</div>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '8px 20px',
            border: '1.5px solid var(--border-strong)',
            borderRadius: '7px',
            background: 'none',
            cursor: 'pointer',
            fontSize: '13px',
            color: 'var(--text-2)',
            fontFamily: 'inherit',
          }}
        >
          ← Wróć do wyboru modelu
        </button>
      </div>
    )
  }

  if (!data) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
        color: 'var(--text-3)',
        fontSize: '13px',
      }}>
        Ładowanie…
      </div>
    )
  }

  return <ModelConfigurator data={data} />
}
