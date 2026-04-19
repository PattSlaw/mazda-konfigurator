interface Props {
  message: string
}

export default function EmptyState({ message }: Props) {
  return (
    <div style={{ textAlign: 'center', padding: '32px 16px', color: 'var(--text-3)' }}>
      <div style={{ fontSize: '28px', marginBottom: '10px' }}>🚗</div>
      <p style={{ fontSize: '12px', lineHeight: 1.6 }}>{message}</p>
    </div>
  )
}
