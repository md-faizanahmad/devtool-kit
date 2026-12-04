interface ToolPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  ariaLabel?: string;
}

export function ToolPagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  ariaLabel = 'Pagination',
}: ToolPaginationProps) {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="mt-6 border-t border-border pt-5">
      <nav
        aria-label={ariaLabel}
        className="flex w-full items-center justify-center gap-1"
      >
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="rounded-md px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-surface hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (page) => (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-label={`Go to page ${page}`}
              aria-current={currentPage === page ? 'page' : undefined}
              className={`size-9 rounded-md text-sm font-medium transition-colors ${
                currentPage === page
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:bg-surface hover:text-foreground'
              }`}
            >
              {page}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="rounded-md px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-surface hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
        >
          Next
        </button>
      </nav>

      <p className="mt-3 text-center text-xs text-text-secondary">
        Showing {startItem}–{endItem} of {totalItems} items
      </p>
    </div>
  );
}
