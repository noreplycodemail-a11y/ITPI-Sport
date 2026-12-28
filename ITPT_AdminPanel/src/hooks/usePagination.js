import { useState, useEffect, useMemo } from 'react';

export default function usePagination(items = [], resetDeps = [], initialPageSize = 10) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  useEffect(() => {
    setPage(1);
  }, resetDeps);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;

  const paginatedItems = useMemo(
    () => items.slice(startIndex, startIndex + pageSize),
    [items, startIndex, pageSize]
  );

  const handlePageSizeChange = (size) => {
    setPageSize(size);
    setPage(1);
  };

  return {
    page: currentPage,
    pageSize,
    totalItems: items.length,
    startIndex,
    paginatedItems,
    setPage,
    setPageSize: handlePageSizeChange,
  };
}
