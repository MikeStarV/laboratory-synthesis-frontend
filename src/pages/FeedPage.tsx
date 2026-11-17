import { useEffect } from 'react'
import { Button } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'
import { synthesisImage, synthesisVideo } from '../modules/media'
import { laboratorySyntheses } from '../modules/mock'

export function FeedPage() {
  const { synthesisId } = useParams()
  const navigate = useNavigate()
  const index = Math.max(0, laboratorySyntheses.findIndex((item) => String(item.id) === synthesisId))
  const synthesis = laboratorySyntheses[index]
  const next = laboratorySyntheses[(index + 1) % laboratorySyntheses.length]

  useEffect(() => {
    document.title = `${synthesis.name} · Лабораторные синтезы`
  }, [synthesis.name])

  return (
    <main className="feed-screen">
      <video key={synthesis.id} className="feed-video" src={synthesisVideo(synthesis.videoFile)}
        poster={synthesisImage(synthesis.imageFile)} aria-label={synthesis.name}
        autoPlay muted controls loop playsInline preload="metadata" />
      <div className="feed-shade" aria-hidden="true" />
      <div className="feed-details">
        <span className="feed-index">{index + 1} / {laboratorySyntheses.length}</span>
        <h1>{synthesis.name}</h1>
        <p>{synthesis.description}</p>
      </div>
      <aside className="feed-stats" aria-label="Параметры синтеза">
        <span>♡ {synthesis.likesCount}</span>
        <span>{synthesis.durationMinutes} мин</span>
        <span>{synthesis.temperatureCelsius} °C</span>
        <Button className="theme-button next-button" aria-label="Следующий синтез"
          onClick={() => navigate(`/feed/${next.id}`)}>↓</Button>
      </aside>
    </main>
  )
}
