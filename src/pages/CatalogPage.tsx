import { useEffect } from 'react'
import { DurationFilter } from '../components/DurationFilter'
import { RequestStatus } from '../components/RequestStatus'
import { SynthesisCard } from '../components/SynthesisCard'
import { useAppDispatch, useAppSelector } from '../store/store'
import {
  applyLaboratorySynthesisDuration, clearLaboratorySynthesisActionError, loadLaboratorySyntheses,
  removeLaboratorySynthesis, setLaboratorySynthesisDuration,
} from '../store/synthesesSlice'

export function CatalogPage() {
  const { user, filter, catalog, action } = useAppSelector((state) => state.laboratorySyntheses)
  const dispatch = useAppDispatch()
  const guest = !user
  useEffect(() => {
    document.title = 'Каталог · Лабораторные синтезы'
    dispatch(clearLaboratorySynthesisActionError())
  }, [dispatch])
  useEffect(() => {
    void dispatch(loadLaboratorySyntheses({ duration: filter.maximumDuration, guest }))
  }, [dispatch, filter.maximumDuration, guest])
  const busy = catalog.status === 'loading' || action.status === 'loading'
  return (
    <main className="catalog-screen">
      <header className="catalog-heading">
        <p>Лабораторные синтезы</p>
        <h1>Каталог</h1>
      </header>
      <DurationFilter duration={filter.duration} disabled={busy}
        onDurationChange={(value) => dispatch(setLaboratorySynthesisDuration(value))}
        onApply={() => {
          if (filter.duration === filter.maximumDuration) {
            void dispatch(loadLaboratorySyntheses({ duration: filter.duration, guest }))
          } else {
            dispatch(applyLaboratorySynthesisDuration())
          }
        }} />
      <RequestStatus busy={busy} error={catalog.error ?? action.error} />
      {catalog.status === 'success' && <>
        <p className="catalog-count" role="status">Найдено: {catalog.items.length} · до {filter.maximumDuration} мин
          {catalog.mode === 'mock' && ' · Демо-данные'}</p>
        {catalog.items.length ? (
          <div className="synthesis-grid">
            {catalog.items.map((synthesis) => (
              <SynthesisCard key={synthesis.id} synthesis={synthesis} disabled={busy}
                onRemove={user && synthesis.isCreator && catalog.mode === 'api'
                  ? () => { void dispatch(removeLaboratorySynthesis(synthesis.id)) }
                  : undefined} />
            ))}
          </div>
        ) : <p className="catalog-empty">Синтезов с такой длительностью нет.</p>}
      </>}
    </main>
  )
}
