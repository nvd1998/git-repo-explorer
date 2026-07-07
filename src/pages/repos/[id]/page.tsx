import { useParams, useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaExternalLinkAlt } from 'react-icons/fa'
import '../../../assets/css/RepoDetails.css'
import { useAppSelector } from '../../../store'

export default function RepoDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const repo = useAppSelector((state) =>
    state.github.repositories.find((r) => r.id === Number(id))
  )

  const username = useAppSelector((state) => state.github.username)

  if (!repo) {
    return <p>Repository not found.</p>
  }

  return (
    <div className="repo-details">
      <div onClick={() => navigate('/repos')} className="back-btn">
        <FaArrowLeft /> Back
      </div>
      <div>
        <span className="owner-badge">@{username}</span>
        <h1>{repo.name}</h1>
      </div>

      <a href={repo.html_url} target="_blank" rel="noreferrer">
        Open on GitHub <FaExternalLinkAlt />
      </a>
      <p>
        <span className="label">Description:</span> {repo.description}
      </p>
      <p>
        <span className="label">Repository Engagement</span>:{' '}
        {repo.stargazers_count} Stars - {repo.forks_count} Forks -{' '}
        {repo.watchers_count} Watchers - {repo.open_issues_count} Open Issues
      </p>
      <div>
        <p className="label">Technical Details & Metadata</p>
        <p>
          <span className="label">Primary Language:</span>{' '}
          {repo.language || 'Not specified'}
        </p>
        <p>
          <span className="label">Repository Size:</span> {repo.size} KB
        </p>
        <p>
          <span className="label">Open Source License:</span>{' '}
          {repo.license?.name || repo.license?.spdx_id || 'No License'}
        </p>
        <p>
          <span className="label">Created At:</span>{' '}
          {new Date(repo.created_at).toLocaleDateString()}
        </p>
        <p>
          <span className="label">Last Updated:</span>{' '}
          {new Date(repo.updated_at).toLocaleDateString()}
        </p>
      </div>
    </div>
  )
}
