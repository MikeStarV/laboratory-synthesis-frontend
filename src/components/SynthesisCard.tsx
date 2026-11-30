import { Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { synthesisImage } from '../modules/media'
import type { LaboratorySynthesis } from '../types'

interface CardProps {
  synthesis: LaboratorySynthesis
  disabled: boolean
  onRemove?: () => void
}

export function SynthesisCard({ synthesis, disabled, onRemove }: CardProps) {
  return (
    <Card as="article" className="synthesis-card">
      <Link to={`/feed/${synthesis.id}`} className="synthesis-link">
        <Card.Img src={synthesis.imageUrl ?? synthesisImage(synthesis.imageFile)} alt="" loading="lazy" />
        <Card.Title as="h2">{synthesis.name}</Card.Title>
        <p>{synthesis.durationMinutes} мин · {synthesis.temperatureCelsius} °C</p>
        <span aria-label={`Лайков: ${synthesis.likesCount}`}>♡ {synthesis.likesCount}</span>
        <span className="synthesis-details">Подробнее <span aria-hidden="true">→</span></span>
      </Link>
      {onRemove && <Button className="theme-button remove-synthesis" disabled={disabled}
        onClick={onRemove}>Удалить</Button>}
    </Card>
  )
}
