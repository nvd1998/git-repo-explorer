import { useState } from 'react'

export default function usePagination(total: number) {
  const [perPage, setPerPage] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = Math.ceil(total / perPage)

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  return {
    perPage,
    currentPage,
    totalPages,
    setCurrentPage,
    setPerPage,
    nextPage,
    prevPage
  }
}
