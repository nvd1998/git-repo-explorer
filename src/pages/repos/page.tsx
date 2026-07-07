import { useAppDispatch, useAppSelector } from '../../store'
import { useNavigate } from 'react-router-dom'
import '../../assets/css/Repos.css'
import RepoCard from '../../components/repo/RepoCard'
import usePagination from '../../hooks/usePagination'
import Pagination from '../../components/common/Pagination'
import { useEffect, useMemo, useRef, useState } from 'react'
import { fetchRepos } from '../../store/github/githubSlice'
import { FaArrowLeft } from 'react-icons/fa'
import SearchBar from '../../components/repo/SearchBar'
import Loading from '../../components/common/Loading'

export default function ReposPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { repositories, username, total, loading } = useAppSelector(
    (state) => state.github
  )
  const pagination = usePagination(total)
  const isFirstLoad = useRef(true)
  const [searchValue, setSearchValue] = useState('')

  const goBack = () => {
    dispatch({ type: 'github/reset' })
    navigate('/')
  }

  const filteredRepos = useMemo(() => {
    return repositories.filter((repo) =>
      repo.name.toLowerCase().includes(searchValue.toLowerCase())
    )
  }, [repositories, searchValue])

  useEffect(() => {
    if (!username) {
      return
    }

    if (isFirstLoad.current) {
      isFirstLoad.current = false
      return
    }

    dispatch(
      fetchRepos({
        username,
        per_page: pagination.perPage,
        page: pagination.currentPage
      })
    )
  }, [dispatch, username, pagination.currentPage, pagination.perPage])

  if (!username) {
    return (
      <div className="empty-state">
        <p>No user data found.</p>
        <button onClick={goBack} className="btn">
          Go to Search
        </button>
      </div>
    )
  }

  return (
    <div className="repos-page">
      <div onClick={goBack} className="back-btn">
        <FaArrowLeft /> Back
      </div>
      <h1>{username}'s Public Repositories</h1>
      {repositories.length === 0 ? (
        <p data-testid="error-message">
          No repositories found for user: {username}
        </p>
      ) : (
        <>
          <SearchBar onSearch={(value) => setSearchValue(value)} />
          {filteredRepos.length > 0 ? (
            <div className="repo-grid">
              {filteredRepos.map((repo) => (
                <RepoCard key={repo.id} repo={repo} />
              ))}
            </div>
          ) : (
            <p className="no-results">No repositories match your search.</p>
          )}
        </>
      )}

      {repositories.length > 0 && <Pagination {...pagination} />}
      <Loading show={loading} />
    </div>
  )
}
