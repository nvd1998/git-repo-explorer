import { useEffect, useRef, useState } from 'react'
import { FaSearch } from 'react-icons/fa'

type SearchBarProps = {
  onSearch: (keyword: string) => void
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [searchValue, setSearchValue] = useState('')
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (timeout.current) {
      clearTimeout(timeout.current)
    }
    timeout.current = setTimeout(() => {
      onSearch(searchValue)
    }, 500)
  }, [searchValue])

  return (
    <div className="search-bar">
      <div className="input-wrapper">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Enter GitHub username..."
          value={searchValue}
          onInput={(e) => {
            setSearchValue(e.currentTarget.value)
          }}
        />
      </div>
    </div>
  )
}
