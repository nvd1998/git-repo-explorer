import { FaSpinner } from 'react-icons/fa'
import '../../assets/css/Loading.css'

interface LoadingProps {
  show: boolean
  message?: string
}

export default function Loading({
  show,
  message = 'Loading...'
}: LoadingProps) {
  return (
    <div
      className={show ? 'loading-overlay' : 'hidden-overlay'}
      data-testid="loading-layer"
    >
      <div className="loading-content">
        <FaSpinner className="loading-spinner" />
        <p>{message}</p>
      </div>
    </div>
  )
}
