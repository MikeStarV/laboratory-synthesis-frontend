import { ApiError, LaboratorySynthesesService, OpenAPI } from './generated'
import type { LaboratorySynthesisResponse } from './generated'
import type { LaboratorySynthesis } from '../types'

OpenAPI.WITH_CREDENTIALS = true

export const synthesesApi = LaboratorySynthesesService

export function fromApi(data: LaboratorySynthesisResponse): LaboratorySynthesis {
  function media(url?: string | null) {
    if (!url) return undefined
    const parsed = new URL(url, window.location.origin)
    if (!parsed.pathname.startsWith('/synthesis-media/')) return undefined
    return '/media-store' + parsed.pathname + parsed.search
  }
  return {
    id: data.laboratory_synthesis_id,
    name: data.laboratory_synthesis_name,
    description: data.laboratory_synthesis_description ?? '',
    durationMinutes: data.laboratory_synthesis_duration_minutes ?? 0,
    temperatureCelsius: data.laboratory_synthesis_temperature_celsius ?? 0,
    likesCount: data.laboratory_synthesis_likes_count,
    imageUrl: media(data.laboratory_synthesis_image_url),
    videoUrl: media(data.laboratory_synthesis_video_url),
    isCreator: data.laboratory_synthesis_is_creator === 1,
    liked: data.laboratory_synthesis_liked === 1,
  }
}

export function isServiceUnavailable(error: unknown) {
  if (error instanceof ApiError) {
    return [502, 503, 504].includes(error.status)
      || (error.status === 500 && (typeof error.body === 'string' || error.body == null))
  }
  return error instanceof Error && 'isAxiosError' in error && error.isAxiosError
}

export function errorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 401) return 'Сессия истекла. Войди ещё раз.'
    if (error.status === 403) return 'У текущего пользователя нет доступа к этой операции.'
    if (error.status === 404) return 'Синтез или черновик не найден.'
    if (error.status === 409) return 'Черновик уже существует или опубликован. Обнови страницу.'
    if (error.status === 422) return 'Проверь введённые данные и форматы файлов.'
  }
  return 'Не удалось связаться с сервисом. Попробуй ещё раз.'
}
