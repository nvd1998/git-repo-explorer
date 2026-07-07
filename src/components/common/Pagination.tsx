import '../../assets/css/Pagination.css'

type PaginationProps = {
  perPage: number
  currentPage: number
  totalPages: number
  setPerPage: (perPage: number) => void
  setCurrentPage: (page: number) => void
  nextPage: () => void
  prevPage: () => void
}

export default function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
  nextPage,
  prevPage
}: PaginationProps) {
  const paginationOptions = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="pagination-wrapper">
      <div className="pagination">
        <button
          onClick={prevPage}
          disabled={currentPage === 1}
          className="prev-btn"
          data-testid="prev-btn"
        >
          Previous
        </button>
        <div className="page-numbers">
          {paginationOptions.map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              disabled={currentPage === page}
              className="step-btn"
              data-testid={`page-link-${page}`}
            >
              {page}
            </button>
          ))}
        </div>
        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
          className="next-btn"
          data-testid="next-btn"
        >
          Next
        </button>
      </div>
    </div>
  )
}
