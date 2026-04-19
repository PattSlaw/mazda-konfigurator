export function formatPrice(n: number): string {
  return n.toLocaleString('pl-PL')
}

export function formatDiff(diff: number): string {
  if (diff === 0) return 'ta sama cena'
  if (diff < 0) return `−${formatPrice(Math.abs(diff))} zł taniej!`
  return `+${formatPrice(diff)} zł`
}
