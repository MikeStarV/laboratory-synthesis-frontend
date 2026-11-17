import axios from 'axios'

export interface LaboratorySynthesisUser {
  laboratory_synthesis_user_id: number
  laboratory_synthesis_user_name: string
}

export interface LaboratorySynthesisCredentials {
  laboratory_synthesis_user_name: string
  laboratory_synthesis_user_password: string
}

const account = axios.create({
  baseURL: '/api/laboratory_synthesis_users',
  withCredentials: true,
  timeout: 5000,
})

export async function signIn(credentials: LaboratorySynthesisCredentials) {
  const response = await account.post<LaboratorySynthesisUser>('/login', credentials)
  return response.data
}

export async function register(credentials: LaboratorySynthesisCredentials) {
  await account.post('', credentials)
}

export async function signOut() {
  await account.post('/logout')
}
