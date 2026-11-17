import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { synthesisImage } from '../modules/media'
import type { LaboratorySynthesis } from '../types'

export function SynthesisCard({ synthesis }: { synthesis: LaboratorySynthesis }) {
  return (
    <Card as="article" className="synthesis-card">
      <Link to={`/feed/${synthesis.id}`} className="synthesis-link">
        <Card.Img src={synthesisImage(synthesis.imageFile)} alt="" loading="lazy" />
        <Card.Title as="h2">{synthesis.name}</Card.Title>
        <p>{synthesis.durationMinutes} мин · {synthesis.temperatureCelsius} °C</p>
        <span aria-label={`Лайков: ${synthesis.likesCount}`}>♡ {synthesis.likesCount}</span>
      </Link>
    </Card>
  )
}
