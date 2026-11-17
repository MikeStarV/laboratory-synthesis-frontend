import type { LaboratorySynthesis } from '../types'

export const laboratorySyntheses: readonly LaboratorySynthesis[] = [
  {
    id: 1, name: 'Получение диэтилового эфира',
    description: 'Карточка органического синтеза. В ленте доступны видео, длительность и температура демонстрации.',
    durationMinutes: 90, temperatureCelsius: 135, likesCount: 2,
    imageFile: 'ether_synthesis.jpg', videoFile: 'ether_synthesis.mp4',
  },
  {
    id: 2, name: 'Получение йодоформа',
    description: 'Демонстрация образования жёлтых кристаллов йодоформа.',
    durationMinutes: 45, temperatureCelsius: 50, likesCount: 1,
    imageFile: 'iodoform_synthesis.jpg', videoFile: 'iodoform_synthesis.mp4',
  },
  {
    id: 3, name: 'Получение ацетилена',
    description: 'Учебная видеокарточка о получении ацетилена.',
    durationMinutes: 20, temperatureCelsius: 20, likesCount: 1,
    imageFile: 'acetylene_synthesis.jpg', videoFile: 'acetylene_synthesis.mp4',
  },
  {
    id: 4, name: 'Получение хлороформа',
    description: 'Учебная видеокарточка о хлороформе.',
    durationMinutes: 60, temperatureCelsius: 60, likesCount: 0,
    imageFile: 'chloroform_synthesis.jpg', videoFile: 'chloroform_synthesis.mp4',
  },
  {
    id: 5, name: 'Получение этилена',
    description: 'Карточка без собственного изображения и видео. Лента показывает медиа по умолчанию.',
    durationMinutes: 40, temperatureCelsius: 170, likesCount: 0,
  },
]
