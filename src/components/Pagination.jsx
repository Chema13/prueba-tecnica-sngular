function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = new Set([
    1,
    2,
    currentPage - 1,
    currentPage,
    currentPage + 1,
    totalPages - 1,
    totalPages,
  ]);

  const sorted = [...pages]
    .filter((p) => p >= 1 && p <= totalPages)
    .sort((a, b) => a - b);

  const result = [];
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
      result.push("...");
    }
    result.push(sorted[i]);
  }
  return result;
}

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <nav
      aria-label="Paginación de personajes"
      className="flex items-center justify-center gap-1.5 pt-6"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Página anterior"
        className="w-8 h-8 rounded border border-stroke bg-white text-sm text-black flex items-center justify-center cursor-pointer disabled:opacity-40 hover:bg-background-2 transition"
      >
        &lt;
      </button>

      {pageNumbers.map((item, idx) =>
        item === "..." ? (
          <span
            key={`ellipsis-${idx}`}
            className="w-8 h-8 flex items-center justify-center text-sm text-sub-black select-none"
          >
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-current={item === currentPage ? "page" : undefined}
            className={`w-8 h-8 rounded border text-sm flex items-center justify-center cursor-pointer transition ${
              item === currentPage
                ? "border-black bg-white font-bold text-black"
                : "border-stroke bg-white text-sub-black hover:bg-background-2"
            }`}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="Página siguiente"
        className="w-8 h-8 rounded border border-stroke bg-white text-sm text-black flex items-center justify-center cursor-pointer disabled:opacity-40 hover:bg-background-2 transition"
      >
        &gt;
      </button>
    </nav>
  );
};

export default Pagination;
