// Mostra os marcadores [PREENCHER: ...] destacados, para não passarem despercebidos.
const MARK = /(\[PREENCHER[^\]]*\])/

export default function Rich({ text }: { text: string }) {
  if (!text.includes('[PREENCHER')) return <>{text}</>
  return <>{text.split(MARK).map((part, i) => (part.startsWith('[PREENCHER') ? <mark key={i} className="fill">{part}</mark> : part))}</>
}
