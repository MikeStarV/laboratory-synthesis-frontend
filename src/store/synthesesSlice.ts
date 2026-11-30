import { createAsyncThunk, createSlice, isAnyOf } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { ApiError } from '../api/generated'
import type { LaboratorySynthesisPublicationInput } from '../api/generated'
import type { LaboratorySynthesisUser } from '../api/session'
import { errorMessage, fromApi, isServiceUnavailable, synthesesApi } from '../api/syntheses'
import { laboratorySyntheses } from '../modules/mock'
import type { LaboratorySynthesis } from '../types'

type Status = 'idle' | 'loading' | 'success' | 'error'
type Mode = 'api' | 'mock'
type Source = { guest: boolean }
type Loadable = { status: Status; error: string | null; mode: Mode; requestId: string }

const mockOnly = import.meta.env.MODE === 'pages'
const allowGuestFallback = import.meta.env.DEV

function mockCatalog(duration: number) {
  return { items: laboratorySyntheses.filter((item) => item.durationMinutes <= duration), mode: 'mock' as const }
}

function mockFeed(id?: number, next?: boolean) {
  const index = Math.max(0, laboratorySyntheses.findIndex((synthesis) => synthesis.id === id))
  const item = laboratorySyntheses[(index + (next ? 1 : 0)) % laboratorySyntheses.length]
  return { item, mode: 'mock' as const }
}

export const loadLaboratorySyntheses = createAsyncThunk(
  'laboratorySyntheses/loadCatalog',
  async ({ duration, guest }: Source & { duration: number }, { rejectWithValue }) => {
    if (mockOnly) return mockCatalog(duration)
    try {
      const result = await synthesesApi.listLaboratorySyntheses({ laboratorySynthesisMaxDuration: duration })
      return { items: result.map(fromApi), mode: 'api' as const }
    } catch (error) {
      if (allowGuestFallback && guest && isServiceUnavailable(error)) {
        return mockCatalog(duration)
      }
      return rejectWithValue(errorMessage(error))
    }
  },
)

export const loadLaboratorySynthesisFeed = createAsyncThunk(
  'laboratorySyntheses/loadFeed',
  async ({ id, next, guest }: Source & { id?: number; next?: boolean }, { rejectWithValue }) => {
    if (mockOnly) return mockFeed(id, next)
    try {
      const result = id === undefined
        ? await synthesesApi.getLaboratorySynthesisFeed({})
        : await synthesesApi.getLaboratorySynthesisFeedById({ laboratorySynthesisId: id, next })
      return { item: fromApi(result), mode: 'api' as const }
    } catch (error) {
      if (allowGuestFallback && guest && isServiceUnavailable(error)) {
        return mockFeed(id, next)
      }
      return rejectWithValue(errorMessage(error))
    }
  },
)

export const loadLaboratorySynthesisDraft = createAsyncThunk(
  'laboratorySyntheses/loadDraft',
  async (_, { rejectWithValue }) => {
    try {
      return fromApi(await synthesesApi.getLaboratorySynthesisDraft())
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null
      return rejectWithValue(errorMessage(error))
    }
  },
)

export const saveLaboratorySynthesisDraft = createAsyncThunk(
  'laboratorySyntheses/saveDraft',
  async ({ name, image, video }: { name: string; image: File; video: File }, { rejectWithValue }) => {
    try {
      return fromApi(await synthesesApi.saveLaboratorySynthesisDraft({
        formData: {
          laboratory_synthesis_name: name,
          laboratory_synthesis_image: image,
          laboratory_synthesis_video: video,
        },
      }))
    } catch (error) {
      return rejectWithValue(errorMessage(error))
    }
  },
)

export const publishLaboratorySynthesis = createAsyncThunk(
  'laboratorySyntheses/publish',
  async (body: LaboratorySynthesisPublicationInput, { rejectWithValue }) => {
    try {
      return fromApi(await synthesesApi.publishLaboratorySynthesis({ requestBody: body }))
    } catch (error) {
      return rejectWithValue(errorMessage(error))
    }
  },
)

export const removeLaboratorySynthesis = createAsyncThunk(
  'laboratorySyntheses/remove',
  async (id: number, { rejectWithValue }) => {
    try {
      await synthesesApi.removeLaboratorySynthesis({ laboratorySynthesisId: id })
      return id
    } catch (error) {
      return rejectWithValue(errorMessage(error))
    }
  },
)

export const setLaboratorySynthesisLike = createAsyncThunk(
  'laboratorySyntheses/setLike',
  async ({ id, liked }: { id: number; liked: boolean }, { rejectWithValue }) => {
    try {
      return fromApi(await synthesesApi.setLaboratorySynthesisLike({
        laboratorySynthesisId: id,
        requestBody: { laboratory_synthesis_liked: liked ? 1 : 0 },
      }))
    } catch (error) {
      return rejectWithValue(errorMessage(error))
    }
  },
)

function idle(): Loadable {
  return { status: 'idle', error: null, mode: 'api', requestId: '' }
}
const initialState = {
  user: null as LaboratorySynthesisUser | null,
  filter: { duration: 90, maximumDuration: 90 },
  catalog: { ...idle(), items: [] as LaboratorySynthesis[] },
  feed: { ...idle(), item: null as LaboratorySynthesis | null },
  draft: { ...idle(), item: null as LaboratorySynthesis | null },
  action: { ...idle() },
}

const slice = createSlice({
  name: 'laboratorySyntheses',
  initialState,
  reducers: {
    setLaboratorySynthesisUser(state, action: PayloadAction<LaboratorySynthesisUser>) {
      state.user = action.payload
    },
    clearLaboratorySynthesisUser() {
      return initialState
    },
    setLaboratorySynthesisDuration(state, action: PayloadAction<number>) {
      state.filter.duration = action.payload
    },
    applyLaboratorySynthesisDuration(state) {
      state.filter.maximumDuration = state.filter.duration
    },
    clearLaboratorySynthesisActionError(state) {
      state.action.error = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(loadLaboratorySyntheses.pending, (state, action) => {
        Object.assign(state.catalog, idle(), { status: 'loading', requestId: action.meta.requestId })
      })
      .addCase(loadLaboratorySyntheses.fulfilled, (state, action) => {
        if (state.catalog.requestId !== action.meta.requestId) return
        Object.assign(state.catalog, action.payload, { status: 'success' })
      })
      .addCase(loadLaboratorySyntheses.rejected, (state, action) => {
        if (state.catalog.requestId !== action.meta.requestId) return
        state.catalog.status = 'error'
        state.catalog.error = String(action.payload ?? 'Не удалось загрузить каталог.')
      })
      .addCase(loadLaboratorySynthesisFeed.pending, (state, action) => {
        Object.assign(state.feed, idle(), { status: 'loading', requestId: action.meta.requestId })
      })
      .addCase(loadLaboratorySynthesisFeed.fulfilled, (state, action) => {
        if (state.feed.requestId !== action.meta.requestId) return
        Object.assign(state.feed, action.payload, { status: 'success' })
      })
      .addCase(loadLaboratorySynthesisFeed.rejected, (state, action) => {
        if (state.feed.requestId !== action.meta.requestId) return
        state.feed.status = 'error'
        state.feed.error = String(action.payload ?? 'Не удалось загрузить ленту.')
      })
      .addCase(loadLaboratorySynthesisDraft.pending, (state, action) => {
        Object.assign(state.draft, idle(), { status: 'loading', requestId: action.meta.requestId })
      })
      .addCase(loadLaboratorySynthesisDraft.fulfilled, (state, action) => {
        if (state.draft.requestId !== action.meta.requestId) return
        state.draft.item = action.payload
        state.draft.status = 'success'
      })
      .addCase(loadLaboratorySynthesisDraft.rejected, (state, action) => {
        if (state.draft.requestId !== action.meta.requestId) return
        state.draft.status = 'error'
        state.draft.error = String(action.payload ?? 'Не удалось загрузить черновик.')
      })
      .addCase(saveLaboratorySynthesisDraft.fulfilled, (state, action) => {
        state.draft.item = action.payload
        state.draft.status = 'success'
      })
      .addCase(publishLaboratorySynthesis.fulfilled, (state) => {
        state.draft.item = null
      })
      .addCase(removeLaboratorySynthesis.fulfilled, (state, action) => {
        state.catalog.items = state.catalog.items.filter((item) => item.id !== action.payload)
      })
      .addCase(setLaboratorySynthesisLike.fulfilled, (state, action) => {
        if (state.feed.item?.id === action.payload.id) state.feed.item = action.payload
      })
      .addMatcher(isAnyOf(
        saveLaboratorySynthesisDraft.pending, publishLaboratorySynthesis.pending,
        removeLaboratorySynthesis.pending, setLaboratorySynthesisLike.pending,
      ), (state) => { Object.assign(state.action, idle(), { status: 'loading' }) })
      .addMatcher(isAnyOf(
        saveLaboratorySynthesisDraft.fulfilled, publishLaboratorySynthesis.fulfilled,
        removeLaboratorySynthesis.fulfilled, setLaboratorySynthesisLike.fulfilled,
      ), (state) => { state.action.status = 'success' })
      .addMatcher(isAnyOf(
        saveLaboratorySynthesisDraft.rejected, publishLaboratorySynthesis.rejected,
        removeLaboratorySynthesis.rejected, setLaboratorySynthesisLike.rejected,
      ), (state, action) => {
        state.action.status = 'error'
        state.action.error = String(action.payload ?? 'Не удалось завершить операцию.')
      })
  },
})

export const {
  setLaboratorySynthesisUser, clearLaboratorySynthesisUser, setLaboratorySynthesisDuration,
  applyLaboratorySynthesisDuration, clearLaboratorySynthesisActionError,
} = slice.actions
export const laboratorySynthesesReducer = slice.reducer
