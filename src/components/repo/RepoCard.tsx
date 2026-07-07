import { FaCode, FaExternalLinkAlt, FaStar } from 'react-icons/fa'
import type { Repository } from '../../types'
import { useNavigate } from 'react-router-dom'

export default function RepoCard({ repo }: { repo: Repository }) {
  const navigate = useNavigate()
  return (
    <div
      className="repo-card"
      data-testid="repo-card"
      onClick={() => navigate(`/repos/${repo.id}`)}
    >
      <div className="card-header">
        <h3>{repo.name}</h3>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="github-link"
        >
          <FaExternalLinkAlt />
        </a>
      </div>

      <p className="repo-desc">
        {repo.description || (
          <span className="no-desc">
            No description available for this project.
          </span>
        )}
      </p>

      <div className="card-footer">
        {repo.language && (
          <span className="repo-lang">
            <FaCode className="icon-lang" /> {repo.language}
          </span>
        )}
        <span className="repo-stars">
          <FaStar className="icon-star" /> <span>{repo.stargazers_count}</span>
        </span>
      </div>
    </div>
  )
}
