import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type {
  GithubState,
  GitHubUser,
  Repository,
  FetchReposArgs
} from '../../types'

const initialState: GithubState = {
  username: '',
  repositories: [],
  total: 0,
  loading: false,
  error: null
}

const BASE_URL = 'https://api.github.com'

export const fetchUser = createAsyncThunk(
  'github/fetchUser',
  async (username: string) => {
    const response = await fetch(`${BASE_URL}/users/${username}`)
    if (!response.ok) {
      throw new Error('Failed to fetch user')
    }
    const data: GitHubUser = await response.json()
    return data
  }
)

export const fetchRepos = createAsyncThunk(
  'github/fetchRepos',
  async ({ username, per_page = 10, page = 1 }: FetchReposArgs) => {
    const response = await fetch(
      `${BASE_URL}/users/${username}/repos?per_page=${per_page}&page=${page}&q=arctica`
    )
    if (!response.ok) {
      throw new Error('Failed to fetch repositories')
    }
    const data: Repository[] = await response.json()
    return data
  }
)

export const searchGithubUser = createAsyncThunk(
  'github/searchUser',
  async (username: string, { dispatch, rejectWithValue }) => {
    try {
      await dispatch(fetchUser(username)).unwrap()

      return username
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

export const githubSlice = createSlice({
  name: 'github',
  initialState,
  reducers: {
    updateUsername: (state, action) => {
      state.username = action.payload
    },
    reset: (state) => {
      state.username = ''
      state.repositories = []
      state.loading = false
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUser.pending, (state) => {
      state.loading = true
      state.error = null
    })

    builder.addCase(fetchUser.fulfilled, (state, action) => {
      state.loading = false
      state.total =
        action.payload.public_repos > 50 ? 50 : action.payload.public_repos
    })

    builder.addCase(fetchUser.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message || 'Failed to fetch user'
    })

    builder.addCase(fetchRepos.pending, (state) => {
      state.loading = true
      state.error = null
    })

    builder.addCase(fetchRepos.fulfilled, (state, action) => {
      state.loading = false
      state.repositories = action.payload.slice(0, 50)
    })

    builder.addCase(fetchRepos.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message || 'Failed to fetch repositories'
    })
  }
})

export const { updateUsername, reset } = githubSlice.actions
export default githubSlice.reducer
