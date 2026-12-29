import { useState } from 'react';

export default function usePagination(initialPageSize = 10) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [totalItems, setTotalItems] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);

  const resetPage = () => setPage(1);

  const handlePageSizeChange = (size) => {
    setPageSize(size);
    setPage(1);
  };

  const refreshAfterDelete = (currentPageCount) => {
    if (currentPageCount <= 1 && page > 1) {
      setPage((p) => p - 1);
    } else {
      setRefreshKey((k) => k + 1);
    }
  };

  return {
    page,
    pageSize,
    totalItems,
    startIndex: (page - 1) * pageSize,
    refreshKey,
    setPage,
    setPageSize: handlePageSizeChange,
    setTotalItems,
    resetPage,
    refreshAfterDelete,
  };
}
