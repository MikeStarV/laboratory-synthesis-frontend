export interface LaboratorySynthesis {
  id: number
  name: string
  description: string
  durationMinutes: number
  temperatureCelsius: number
  likesCount: number
  imageFile?: string
  videoFile?: string
  imageUrl?: string
  videoUrl?: string
  isCreator?: boolean
  liked?: boolean
}
