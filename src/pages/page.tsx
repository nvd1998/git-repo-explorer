import { useState } from 'react'
import { FaGithub, FaSearch, FaSpinner } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store'
import { searchGithubUser, updateUsername } from '../store/github/githubSlice'

export default function Home() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [inputValidationError, setInputValidationError] = useState('')
  const { loading, error } = useAppSelector((state) => state.github)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    dispatch(updateUsername(username))

    if (username.trim() !== '') {
      const result = await dispatch(searchGithubUser(username))
      if (result) {
        navigate('/repos')
      }
    } else {
      setInputValidationError('GitHub username is required')
    }
  }

  return (
    <div className="home-card" data-testid="home-page">
      <div className="icon-wrapper">
        <FaGithub className="github-logo" size="40" />
      </div>

      <h1>GitHub Repo Explorer</h1>
      <p className="subtitle">
        Discover repositories by entering a GitHub username below.
      </p>

      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-bar">
          <div className="input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Enter GitHub username..."
              value={username}
              onChange={(e) => {
                setUsername(e.target.value)
                setInputValidationError('')
              }}
              disabled={loading}
              data-testid="search-input"
            />
          </div>
          <button
            type="submit"
            className="btn"
            disabled={loading}
            data-testid="search-button"
          >
            {loading ? (
              <>
                <FaSpinner className="spinner" />
              </>
            ) : (
              'Continue'
            )}
          </button>
        </div>

        {inputValidationError && (
          <div className="error-message">{inputValidationError}</div>
        )}

        {error && <div className="error-message">{error}</div>}
      </form>
    </div>
  )
}
