type Props = {
  page: number
  total: number
  perPage: number
  onPageChange: (newPage: number) => void
}

export default function Pagination({ page, total, perPage, onPageChange }: Props) {
  const totalPages = Math.ceil(total / perPage)

  return (
    <div className="flex justify-center mt-4 gap-2 items-center text-sm">
      <button
        onClick={() => onPageChange(Math.max(page - 1, 1))}
        disabled={page === 1}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Anterior
      </button>
      <span>Página {page} de {totalPages}</span>
      <button
        onClick={() => onPageChange(page < totalPages ? page + 1 : page)}
        disabled={page >= totalPages}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Siguiente
      </button>
    </div>
  )
}
