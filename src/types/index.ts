export interface Repository {
  id: number
  name: string
  html_url: string
  description: string | null
  stargazers_count: number
  language: string | null
  size: number
  forks_count: number
  watchers_count: number
  open_issues_count: number
  license: {
    name: string | null
    spdx_id: string | null
  } | null
  created_at: string
  updated_at: string
}

export interface GithubState {
  username: string
  repositories: Repository[]
  total: number
  loading: boolean
  error: string | null
}

export interface GitHubUser {
  login: string
  id: string
  avatar_url: string
  public_repos: number
}

export interface FetchReposArgs {
  username: string
  page?: number
  per_page?: number
}
