import { useEffect } from 'react'
import { Button } from 'react-bootstrap'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { RequestStatus } from '../components/RequestStatus'
import { synthesisImage, synthesisVideo } from '../modules/media'
import { useAppDispatch, useAppSelector } from '../store/store'
import {
  clearLaboratorySynthesisActionError, loadLaboratorySynthesisFeed, setLaboratorySynthesisLike,
} from '../store/synthesesSlice'

export function FeedPage() {
  const { synthesisId } = useParams()
  const [query] = useSearchParams()
  const navigate = useNavigate()
  const { user, feed, action } = useAppSelector((state) => state.laboratorySyntheses)
  const dispatch = useAppDispatch()
  const guest = !user
  const next = query.get('next') === 'true'
  const id = synthesisId && /^\d+$/.test(synthesisId) ? Number(synthesisId) : undefined
  useEffect(() => {
    dispatch(clearLaboratorySynthesisActionError())
    void dispatch(loadLaboratorySynthesisFeed({ id, next, guest }))
  }, [dispatch, id, next, guest])
  const synthesis = feed.item
  useEffect(() => {
    document.title = `${synthesis?.name ?? 'Лента'} · Лабораторные синтезы`
  }, [synthesis?.name])

  if (!synthesis || feed.status !== 'success') {
    return <main className="catalog-screen"><h1>Лента</h1>
      <RequestStatus busy={feed.status === 'loading'} error={feed.error} /></main>
  }
  const busy = action.status === 'loading'
  return (
    <main className="feed-screen">
      <video key={synthesis.id} className="feed-video"
        src={synthesis.videoUrl ?? synthesisVideo(synthesis.videoFile)}
        poster={synthesis.imageUrl ?? synthesisImage(synthesis.imageFile)} aria-label={synthesis.name}
        autoPlay muted controls loop playsInline preload="metadata" />
      <div className="feed-shade" aria-hidden="true" />
      <div className="feed-details">
        {feed.mode === 'mock' && <span className="feed-index">Демо-данные</span>}
        <h1>{synthesis.name}</h1>
        <p>{synthesis.description}</p>
        <RequestStatus busy={busy} error={action.error} />
      </div>
      <aside className="feed-stats" aria-label="Параметры синтеза">
        {user && feed.mode === 'api'
          ? <Button className="feed-like-toggle" aria-label="Лайк" aria-pressed={!!synthesis.liked}
              disabled={busy} onClick={() => { void dispatch(setLaboratorySynthesisLike({
                id: synthesis.id, liked: !synthesis.liked,
              })) }}>{synthesis.liked ? '♥' : '♡'} {synthesis.likesCount}</Button>
          : <span>♡ {synthesis.likesCount}</span>}
        <span>{synthesis.durationMinutes} мин</span>
        <span>{synthesis.temperatureCelsius} °C</span>
        <Button className="theme-button next-button" aria-label="Следующий синтез" disabled={busy}
          onClick={() => {
            if (id === synthesis.id && next) {
              void dispatch(loadLaboratorySynthesisFeed({ id, next, guest }))
            } else {
              navigate(`/feed/${synthesis.id}?next=true`)
            }
          }}>↓</Button>
      </aside>
    </main>
  )
}
