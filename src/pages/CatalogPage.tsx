import { useEffect, useState } from 'react'
import { DurationFilter } from '../components/DurationFilter'
import { SynthesisCard } from '../components/SynthesisCard'
import { laboratorySyntheses } from '../modules/mock'

export function CatalogPage() {
  const [duration, setDuration] = useState(90)
  const [maximumDuration, setMaximumDuration] = useState(90)
  const syntheses = laboratorySyntheses.filter(
    (synthesis) => synthesis.durationMinutes <= maximumDuration,
  )

  useEffect(() => {
    document.title = 'Каталог · Лабораторные синтезы'
  }, [])

  return (
    <main className="catalog-screen">
      <header className="catalog-heading">
        <p>Лабораторные синтезы</p>
        <h1>Каталог</h1>
      </header>
      <DurationFilter duration={duration} onDurationChange={setDuration}
        onApply={() => setMaximumDuration(duration)} />
      <p className="catalog-count" role="status">Найдено: {syntheses.length} · до {maximumDuration} мин</p>
      {syntheses.length ? (
        <div className="synthesis-grid">
          {syntheses.map((synthesis) => <SynthesisCard key={synthesis.id} synthesis={synthesis} />)}
        </div>
      ) : <p className="catalog-empty">Синтезов с такой длительностью нет.</p>}
    </main>
  )
}
