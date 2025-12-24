import { useCallback, useEffect, useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import _, { get } from 'lodash';

import usePaginationHandler from '@hooks/usePagination';

import * as API from './api';

export type filterTypes = 'language_tag' | 'search_keyword' | 'sort_by';

export type SortType = 'low-to-high' | 'high-to-low' | 'recent';

export type AppliedFilters = {
  skills: {
    id: string;
    title: string;
  }[];
  sortBy: SortType;
};

interface UseHomeProps {
  disablePagination?: boolean;
  queryKey: string;
  queryFn: (
    appliedSkills: AppliedFilters['skills'],
    page: number,
    keyword: string,
    sort: SortType
  ) => unknown;
}

function useProjectSuggestion({ queryFn, disablePagination, queryKey }: UseHomeProps) {
  const [error] = useState<null | string>(null);

  const [lastUpdated, setLastUpdated] = useState<number | null>(null);

  const [filters, setFilters] = useState<AppliedFilters>({
    skills: [],
    sortBy: 'recent',
  });
  const [total, setTotal] = useState(0);
  const [pageSize, setPageSize] = useState<number>(0);
  const [appliedFilters, setAppliedFilters] = useState<AppliedFilters>({
    skills: [],
    sortBy: 'recent',
  });
  const [keyword, setKeyword] = useState<null | string>('');

  const { actualCurrentPageValue, currentPage, hasMorePages, totalPages, onPageChange } =
    usePaginationHandler({
      totalCount: total,
      pageSize,
      onAfterPageChange: () => {
        window.scrollTo(0, 0);
      },
    });

  const jobsQuery = useQuery(
    [
      queryKey,
      {
        skills: appliedFilters.skills,
        page: actualCurrentPageValue,
        keyword,
        sort: appliedFilters.sortBy,
      },
    ],
    () =>
      queryFn(
        appliedFilters.skills,
        actualCurrentPageValue,
        keyword as string,
        appliedFilters.sortBy
      ),

    {
      staleTime: 120000,
    }
  );

  const onFilterItem = (type: filterTypes, item: Tag) => {
    if (type === 'language_tag') {
      const updatedSkills = appliedFilters.skills;
      updatedSkills.push(item);
      setAppliedFilters((val) => ({
        ...val,
        skills: _.uniqBy(updatedSkills, 'id'),
      }));
    }
    if (type === 'sort_by') {
      setAppliedFilters((prev) => ({ ...prev, sortBy: item.id as SortType }));
    }
    onPageChange(1);
  };

  const onRemoveFilter = (type: filterTypes, item: Tag) => {
    if (type === 'language_tag') {
      const updatedSkills = appliedFilters.skills.filter((sItem) => sItem.id !== item.id);
      setAppliedFilters((val) => ({
        ...val,
        skills: _.uniqBy(updatedSkills, 'id'),
      }));
    }
    onPageChange(1);
  };

  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(e.target.value);
    onPageChange(1);
  };

  const validateFiltersAndPage = useCallback(() => {
    setLastUpdated(jobsQuery.dataUpdatedAt);

    if (get(jobsQuery, 'data.package')) {
      const data = get(jobsQuery, 'data.package') as any as API.IMyJobsResponse;
      setFilters((prev) => ({
        ...prev,
        skills: get(data, 'filters.skills', []),
      }));
      // If pagination is disabled we don't want to load paination data
      if (disablePagination) {
        return;
      }

      setTotal(data.count);
      setPageSize(data.size);
    } else {
      setTotal(0);
      setFilters((prev) => ({ ...prev, skills: [] }));
      setPageSize(0);
    }
  }, [disablePagination, jobsQuery]);

  useEffect(() => {
    if (jobsQuery.data && jobsQuery.isSuccess && jobsQuery.dataUpdatedAt !== lastUpdated) {
      validateFiltersAndPage();
    }
  }, [jobsQuery, lastUpdated, validateFiltersAndPage]);

  return {
    handleKeywordChange,
    onFilterItem,
    onRemoveFilter,
    jobs: get(jobsQuery, 'data.package.projects', []) as any as API.IMyJobsResponse['projects'],
    error,
    filters,
    total: totalPages,
    hasMorePages,
    appliedFilters,
    setPage: onPageChange,
    page: currentPage,
    jobsQuery,
    keyword,
  };
}

export default useProjectSuggestion;
