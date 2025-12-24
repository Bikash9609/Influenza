import { useCallback, useEffect, useMemo, useState } from 'react';

import { isEqual } from 'lodash';

interface PaginationHandlerProps {
  totalCount: number;
  pageSize: number;
  startIndex?: number;
  onAfterPageChange?: (pageNumber: number) => void;
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (pageNumber: number) => void;
  hasMorePages: boolean;
  actualCurrentPageValue: number;
}

function usePaginationHandler({
  totalCount,
  pageSize,
  startIndex = 0,
  onAfterPageChange = () => {
    // on After change called
  },
}: PaginationHandlerProps): PaginationProps {
  const [currentPage, setCurrentPage] = useState<number>(startIndex);
  const [hasMorePages, setHasMorePages] = useState<boolean>(true);
  const [prevProps, setPrevProps] = useState<Record<string, any> | null>(null);

  const handlePageChange = useCallback(
    (pageNumber: number) => {
      const adjustedPageNumber = pageNumber - (startIndex === 0 ? 1 : 0);
      setCurrentPage(adjustedPageNumber);
    },
    [startIndex]
  );

  useEffect(() => {
    const totalPages = Math.ceil(totalCount / pageSize);
    const lastPage = startIndex + totalPages - 1;
    setHasMorePages(currentPage < lastPage);
  }, [totalCount, pageSize, startIndex, currentPage]);

  const paginationProps: PaginationProps = useMemo(
    () => ({
      actualCurrentPageValue: currentPage,
      currentPage: currentPage + 1,
      totalPages: Math.ceil(totalCount / pageSize) - (startIndex !== 0 ? 1 : 0),
      onPageChange: handlePageChange,
      hasMorePages,
    }),
    [currentPage, handlePageChange, hasMorePages, pageSize, startIndex, totalCount]
  );

  useEffect(() => {
    const currentProps = { currentPage, startIndex, totalCount, pageSize };
    if (!isEqual(prevProps, currentProps)) {
      onAfterPageChange(currentPage);
      setPrevProps(currentProps);
    }
  }, [
    currentPage,
    onAfterPageChange,
    pageSize,
    paginationProps,
    prevProps,
    startIndex,
    totalCount,
  ]);

  return paginationProps;
}

export default usePaginationHandler;
