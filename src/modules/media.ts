export const DEFAULT_SYNTHESIS_IMAGE = 'laboratory_syntheses_default.svg'
export const DEFAULT_SYNTHESIS_VIDEO = 'laboratory_syntheses_default.mp4'

function localMedia(file: string) {
  return `${import.meta.env.BASE_URL}media/${file}`
}

export function synthesisImage(file?: string) {
  return localMedia(file?.trim() || DEFAULT_SYNTHESIS_IMAGE)
}

export function synthesisVideo(file?: string) {
  return localMedia(file?.trim() || DEFAULT_SYNTHESIS_VIDEO)
}
