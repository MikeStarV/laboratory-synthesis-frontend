import { useEffect } from 'react'
import type { FormEvent } from 'react'
import { Button, Form } from 'react-bootstrap'
import { Navigate, useNavigate } from 'react-router-dom'
import { RequestStatus } from '../components/RequestStatus'
import { useAppDispatch, useAppSelector } from '../store/store'
import {
  clearLaboratorySynthesisActionError, loadLaboratorySynthesisDraft,
  publishLaboratorySynthesis, saveLaboratorySynthesisDraft,
} from '../store/synthesesSlice'

export function AddPage() {
  const { user, draft, action } = useAppSelector((state) => state.laboratorySyntheses)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  useEffect(() => {
    document.title = 'Добавление · Лабораторные синтезы'
    dispatch(clearLaboratorySynthesisActionError())
    if (user) void dispatch(loadLaboratorySynthesisDraft())
  }, [dispatch, user])
  if (!user) return <Navigate to="/auth" replace />
  const busy = draft.status === 'loading' || action.status === 'loading'

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const image = form.get('image')
    const video = form.get('video')
    if (!(image instanceof File) || !(video instanceof File)) return
    void dispatch(saveLaboratorySynthesisDraft({ name: String(form.get('name')).trim(), image, video }))
  }
  const publish = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const result = await dispatch(publishLaboratorySynthesis({
      laboratory_synthesis_description: String(form.get('description')).trim(),
      laboratory_synthesis_duration_minutes: Number(form.get('duration')),
      laboratory_synthesis_temperature_celsius: Number(form.get('temperature')),
    }))
    if (publishLaboratorySynthesis.fulfilled.match(result)) navigate(`/feed/${result.payload.id}`)
  }
  return (
    <main className="catalog-screen">
      <header className="catalog-heading"><p>{user.laboratory_synthesis_user_name}</p>
        <h1>{draft.item ? 'Черновик синтеза' : 'Новый синтез'}</h1></header>
      <RequestStatus busy={busy} error={draft.error ?? action.error} />
      {draft.status === 'success' && (draft.item ? (
        <Form className="edit-form" onSubmit={(event) => { void publish(event) }}>
          <p>{draft.item.name}</p>
          {draft.item.imageUrl && <img className="draft-preview" src={draft.item.imageUrl} alt="Изображение черновика" />}
          <Form.Group controlId="draft-description"><Form.Label>Описание</Form.Label>
            <Form.Control as="textarea" name="description" required rows={3} maxLength={10000} disabled={busy} />
          </Form.Group>
          <Form.Group controlId="draft-duration"><Form.Label>Длительность, мин</Form.Label>
            <Form.Control type="number" name="duration" min={1} max={90} required disabled={busy} />
          </Form.Group>
          <Form.Group controlId="draft-temperature"><Form.Label>Температура, °C</Form.Label>
            <Form.Control type="number" name="temperature" step="any" required disabled={busy} />
          </Form.Group>
          <Button className="theme-button" type="submit" disabled={busy}>Опубликовать</Button>
        </Form>
      ) : (
        <Form className="edit-form" onSubmit={save}>
          <Form.Group controlId="draft-image"><Form.Label>Фото</Form.Label>
            <Form.Control type="file" name="image" accept="image/jpeg,image/png,image/webp" required disabled={busy} />
          </Form.Group>
          <Form.Group controlId="draft-video"><Form.Label>Видео</Form.Label>
            <Form.Control type="file" name="video" accept="video/mp4,video/webm" required disabled={busy} />
          </Form.Group>
          <Form.Group controlId="draft-name"><Form.Label>Название синтеза</Form.Label>
            <Form.Control name="name" required maxLength={120} disabled={busy} />
          </Form.Group>
          <Button className="theme-button" type="submit" disabled={busy}>Далее</Button>
        </Form>
      ))}
    </main>
  )
}
